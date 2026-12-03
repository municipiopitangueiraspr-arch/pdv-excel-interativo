-- Gestão do curso PDV: docentes, cursos, turmas, matrículas e alunos.
-- Autorização administrativa por token opaco, guardado apenas como SHA-256 no banco.

create table if not exists public.cursos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  titulo text not null,
  descricao text not null default '',
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

alter table public.turmas add column if not exists ativa boolean not null default true;
alter table public.alunos add column if not exists ativo boolean not null default true;

create table if not exists public.turma_cursos (
  turma_id uuid not null references public.turmas(id) on delete cascade,
  curso_id uuid not null references public.cursos(id) on delete restrict,
  criado_em timestamptz not null default now(),
  primary key (turma_id, curso_id)
);

create table if not exists public.professores (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  nome text not null,
  senha_hash text not null,
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
create unique index if not exists professores_email_lower_uidx on public.professores (lower(email));

create table if not exists public.professor_sessoes (
  token_hash text primary key,
  professor_id uuid not null references public.professores(id) on delete cascade,
  criada_em timestamptz not null default now(),
  expira_em timestamptz not null
);
create index if not exists professor_sessoes_expira_idx on public.professor_sessoes (expira_em);

create unique index if not exists alunos_turma_nome_lower_uidx on public.alunos (turma_id, lower(trim(nome)));

alter table public.cursos enable row level security;
alter table public.turma_cursos enable row level security;
alter table public.professores enable row level security;
alter table public.professor_sessoes enable row level security;
revoke all on public.cursos, public.turma_cursos, public.professores, public.professor_sessoes from anon, authenticated;
revoke all on public.turmas, public.alunos from anon, authenticated;

insert into public.cursos (slug, titulo, descricao)
values ('pdv-excel', 'Desenvolvimento de um Sistema PDV no Excel', 'Curso interativo de Excel e VBA em cinco módulos, com atividades, planilhas e diagnósticos.')
on conflict (slug) do update set titulo = excluded.titulo, descricao = excluded.descricao, ativo = true;

insert into public.turma_cursos (turma_id, curso_id)
select t.id, c.id from public.turmas t cross join public.cursos c
where upper(t.codigo) = 'PDV2026' and c.slug = 'pdv-excel'
on conflict do nothing;

-- A conta docente inicial foi provisionada diretamente no banco. Não incluir
-- senha inicial nem hash reutilizável em migrações versionadas.

delete from public.config where chave = 'senha_professor';

-- O contrato antigo validava senha compartilhada; removê-lo antes da nova assinatura.
drop function if exists public.fn_painel_alunos(text,text);
drop function if exists public.fn_painel_travas(text,text);

create or replace function public.fn_verificar_sessao_professor(p_token text)
returns uuid
language plpgsql
security definer
set search_path = public, extensions
as $$
declare v_id uuid;
begin
  if p_token is null or length(p_token) < 32 then raise exception 'SESSAO_INVALIDA'; end if;
  select s.professor_id into v_id from public.professor_sessoes s
  join public.professores p on p.id = s.professor_id and p.ativo
  where s.token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex') and s.expira_em > now();
  if v_id is null then raise exception 'SESSAO_EXPIRADA'; end if;
  return v_id;
end;
$$;

create or replace function public.fn_professor_login(p_email text, p_senha text)
returns table(token text, nome text, email text)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare v_prof public.professores%rowtype; v_token text;
begin
  select p.* into v_prof from public.professores p
   where lower(p.email) = lower(trim(p_email)) and p.ativo;
  if not found or extensions.crypt(coalesce(p_senha, ''), v_prof.senha_hash) <> v_prof.senha_hash then
    raise exception 'CREDENCIAIS_INVALIDAS';
  end if;
  v_token := encode(extensions.gen_random_bytes(32), 'hex');
  insert into public.professor_sessoes(token_hash, professor_id, expira_em)
  values (encode(extensions.digest(v_token, 'sha256'), 'hex'), v_prof.id, now() + interval '8 hours');
  token := v_token; nome := v_prof.nome; email := v_prof.email; return next;
end;
$$;

create or replace function public.fn_professor_logout(p_token text)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  delete from public.professor_sessoes where token_hash = encode(extensions.digest(coalesce(p_token,''), 'sha256'), 'hex');
end;
$$;

create or replace function public.fn_professor_cursos(p_token text)
returns table(curso_id uuid, slug text, titulo text, descricao text, ativo boolean)
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.fn_verificar_sessao_professor(p_token);
  return query select c.id, c.slug, c.titulo, c.descricao, c.ativo from public.cursos c order by c.titulo;
end;
$$;

create or replace function public.fn_professor_turmas(p_token text)
returns table(turma_id uuid, turma_nome text, codigo text, ativa boolean, alunos bigint, cursos text)
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.fn_verificar_sessao_professor(p_token);
  return query
    select t.id, t.nome, t.codigo, t.ativa,
           count(distinct a.id) filter (where a.ativo) as alunos,
           coalesce(string_agg(distinct c.titulo, ', ' order by c.titulo), '') as cursos
      from public.turmas t
      left join public.alunos a on a.turma_id = t.id
      left join public.turma_cursos tc on tc.turma_id = t.id
      left join public.cursos c on c.id = tc.curso_id and c.ativo
     group by t.id, t.nome, t.codigo, t.ativa
     order by t.criada_em desc;
end;
$$;

create or replace function public.fn_professor_salvar_turma(p_token text, p_turma_id uuid, p_nome text, p_ativa boolean, p_curso_ids uuid[])
returns table(turma_id uuid, turma_nome text, codigo text, ativa boolean)
language plpgsql
security definer
set search_path = public
as $$
declare v_turma public.turmas%rowtype; v_codigo text; v_curso uuid;
begin
  perform public.fn_verificar_sessao_professor(p_token);
  if length(trim(coalesce(p_nome,''))) < 2 then raise exception 'NOME_TURMA_INVALIDO'; end if;
  if p_turma_id is null then
    loop
      v_codigo := upper(substr(encode(extensions.gen_random_bytes(8), 'hex'), 1, 8));
      exit when not exists (select 1 from public.turmas t where upper(t.codigo) = v_codigo);
    end loop;
    insert into public.turmas(nome, codigo, ativa) values (trim(p_nome), v_codigo, coalesce(p_ativa,true)) returning * into v_turma;
  else
    update public.turmas t set nome = trim(p_nome), ativa = coalesce(p_ativa,false)
      where t.id = p_turma_id returning * into v_turma;
    if not found then raise exception 'TURMA_NAO_ENCONTRADA'; end if;
    delete from public.turma_cursos tc where tc.turma_id = v_turma.id;
  end if;
  foreach v_curso in array coalesce(p_curso_ids, array[]::uuid[]) loop
    if not exists (select 1 from public.cursos c where c.id = v_curso and c.ativo) then raise exception 'CURSO_INVALIDO'; end if;
    insert into public.turma_cursos(turma_id, curso_id) values (v_turma.id, v_curso) on conflict do nothing;
  end loop;
  return query select v_turma.id, v_turma.nome, v_turma.codigo, v_turma.ativa;
end;
$$;

create or replace function public.fn_professor_alunos(p_token text, p_turma_id uuid)
returns table(aluno_id uuid, aluno_nome text, ativo boolean, criado_em timestamptz, ok_total bigint, travou_total bigint, erro_total bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.fn_verificar_sessao_professor(p_token);
  if not exists (select 1 from public.turmas t where t.id = p_turma_id) then raise exception 'TURMA_NAO_ENCONTRADA'; end if;
  return query
    select a.id, a.nome, a.ativo, a.criado_em,
      count(p.id) filter (where p.status='ok') as ok_total,
      count(p.id) filter (where p.status='travou') as travou_total,
      count(p.id) filter (where p.status='erro') as erro_total
    from public.alunos a left join public.progresso p on p.aluno_id=a.id
    where a.turma_id=p_turma_id group by a.id, a.nome, a.ativo, a.criado_em order by a.nome;
end;
$$;

create or replace function public.fn_professor_salvar_aluno(p_token text, p_aluno_id uuid, p_turma_id uuid, p_nome text, p_ativo boolean)
returns table(aluno_id uuid, aluno_nome text, turma_id uuid, ativo boolean)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare v_aluno public.alunos%rowtype;
begin
  perform public.fn_verificar_sessao_professor(p_token);
  if length(trim(coalesce(p_nome,''))) < 2 then raise exception 'NOME_ALUNO_INVALIDO'; end if;
  if not exists (select 1 from public.turmas t where t.id=p_turma_id and t.ativa) then raise exception 'TURMA_INATIVA'; end if;
  if p_aluno_id is null then
    insert into public.alunos(turma_id,nome,ativo) values(p_turma_id,initcap(trim(p_nome)),coalesce(p_ativo,true)) returning * into v_aluno;
  else
    update public.alunos a set turma_id=p_turma_id, nome=initcap(trim(p_nome)), ativo=coalesce(p_ativo,false)
      where a.id=p_aluno_id returning * into v_aluno;
    if not found then raise exception 'ALUNO_NAO_ENCONTRADO'; end if;
  end if;
  return query select v_aluno.id, v_aluno.nome, v_aluno.turma_id, v_aluno.ativo;
end;
$$;

create or replace function public.fn_aluno_cursos(p_token text)
returns table(slug text, titulo text)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query select c.slug,c.titulo from public.alunos a
    join public.turma_cursos tc on tc.turma_id=a.turma_id
    join public.cursos c on c.id=tc.curso_id and c.ativo
    where a.token=p_token and a.ativo order by c.titulo;
end;
$$;

create or replace function public.fn_entrar(p_codigo text, p_nome text)
returns table(token text, aluno_id uuid, nome text, turma text)
language plpgsql
security definer
set search_path = public
as $$
declare v_turma public.turmas%rowtype; v_aluno public.alunos%rowtype;
begin
  select t.* into v_turma from public.turmas t where upper(t.codigo)=upper(trim(p_codigo)) and t.ativa;
  if not found then raise exception 'TURMA_INVALIDA'; end if;
  if length(trim(coalesce(p_nome,''))) < 2 then raise exception 'NOME_INVALIDO'; end if;
  select a.* into v_aluno from public.alunos a where a.turma_id=v_turma.id and lower(trim(a.nome))=lower(trim(p_nome)) and a.ativo;
  if not found then raise exception 'ALUNO_NAO_CADASTRADO'; end if;
  if not exists (select 1 from public.turma_cursos tc join public.cursos c on c.id=tc.curso_id where tc.turma_id=v_turma.id and c.slug='pdv-excel' and c.ativo) then raise exception 'CURSO_NAO_VINCULADO'; end if;
  update public.alunos a set visto_em=now() where a.id=v_aluno.id;
  token:=v_aluno.token; aluno_id:=v_aluno.id; nome:=v_aluno.nome; turma:=v_turma.nome; return next;
end;
$$;

create or replace function public.fn_painel_alunos(p_token text, p_codigo text)
returns table(nome text, ok_total bigint, travou_total bigint, erro_total bigint, ultimo_acesso timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare v_turma uuid;
begin
  perform public.fn_verificar_sessao_professor(p_token);
  select t.id into v_turma from public.turmas t where upper(t.codigo)=upper(trim(p_codigo));
  if v_turma is null then raise exception 'TURMA_INVALIDA'; end if;
  return query select a.nome, count(*) filter(where p.status='ok'), count(*) filter(where p.status='travou'), count(*) filter(where p.status='erro'), a.visto_em
    from public.alunos a left join public.progresso p on p.aluno_id=a.id
    where a.turma_id=v_turma and a.ativo group by a.id,a.nome,a.visto_em order by a.nome;
end;
$$;

create or replace function public.fn_painel_travas(p_token text, p_codigo text)
returns table(item text, travou bigint, erro bigint, alunos bigint)
language plpgsql
security definer
set search_path = public
as $$
declare v_turma uuid;
begin
  perform public.fn_verificar_sessao_professor(p_token);
  select t.id into v_turma from public.turmas t where upper(t.codigo)=upper(trim(p_codigo));
  if v_turma is null then raise exception 'TURMA_INVALIDA'; end if;
  return query select p.item, count(*) filter(where p.status='travou'), count(*) filter(where p.status='erro'), count(distinct p.aluno_id)
    from public.progresso p join public.alunos a on a.id=p.aluno_id
    where a.turma_id=v_turma and a.ativo and p.status<>'ok'
    group by p.item order by (count(*) filter(where p.status='travou')+count(*) filter(where p.status='erro')) desc limit 40;
end;
$$;

-- Garante execução pública somente das RPCs explícitas; as tabelas continuam inacessíveis diretamente.
revoke all on all tables in schema public from anon, authenticated;
revoke all on function public.fn_verificar_sessao_professor(text) from public, anon, authenticated;
grant execute on function public.fn_professor_login(text,text) to anon, authenticated;
grant execute on function public.fn_professor_logout(text) to anon, authenticated;
grant execute on function public.fn_professor_cursos(text) to anon, authenticated;
grant execute on function public.fn_professor_turmas(text) to anon, authenticated;
grant execute on function public.fn_professor_salvar_turma(text,uuid,text,boolean,uuid[]) to anon, authenticated;
grant execute on function public.fn_professor_alunos(text,uuid) to anon, authenticated;
grant execute on function public.fn_professor_salvar_aluno(text,uuid,uuid,text,boolean) to anon, authenticated;
grant execute on function public.fn_aluno_cursos(text) to anon, authenticated;
grant execute on function public.fn_entrar(text,text) to anon, authenticated;
grant execute on function public.fn_painel_alunos(text,text) to anon, authenticated;
grant execute on function public.fn_painel_travas(text,text) to anon, authenticated;
