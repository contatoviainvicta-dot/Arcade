-- Estrutura completa do banco do Arcade
create table public.jogos (
  id text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  titulo text not null,
  descricao text not null default '',
  placar text not null check (placar in ('pontos','tempo')),
  valor_min integer not null,
  valor_max integer not null,
  ordem integer not null default 0,
  publicado boolean not null default true,
  partidas bigint not null default 0,
  criado_em timestamptz not null default now(),
  check (valor_min < valor_max)
);
create table public.jogadores (
  id uuid primary key default gen_random_uuid(),
  apelido text not null check (char_length(apelido) between 2 and 16),
  codigo_hash bytea not null unique,
  oculto boolean not null default false,
  criado_em timestamptz not null default now()
);
create unique index jogadores_apelido_unico on public.jogadores (lower(apelido));
create index jogadores_criado_em on public.jogadores (criado_em);
create table public.placares (
  jogo text not null references public.jogos(id) on delete cascade,
  jogador uuid not null references public.jogadores(id) on delete cascade,
  valor integer not null,
  envios integer not null default 1,
  ultimo_envio timestamptz not null default now(),
  recorde_em timestamptz not null default now(),
  primary key (jogo, jogador)
);
create index placares_ranking on public.placares (jogo, valor);
create index placares_jogador on public.placares (jogador);
create table public.progressos (
  jogo text not null references public.jogos(id) on delete cascade,
  jogador uuid not null references public.jogadores(id) on delete cascade,
  dados jsonb not null check (pg_column_size(dados) < 16384),
  atualizado_em timestamptz not null default now(),
  primary key (jogo, jogador)
);
create index progressos_jogador on public.progressos (jogador);

comment on table public.jogadores is 'Sem e-mail nem dado pessoal. O codigo secreto do jogador fica guardado apenas como hash.';

alter table public.jogos enable row level security;
alter table public.jogadores enable row level security;
alter table public.placares enable row level security;
alter table public.progressos enable row level security;

revoke all on public.jogos, public.jogadores, public.placares, public.progressos from anon, authenticated;
grant select on public.jogos to anon, authenticated;
create policy "Jogos publicados sao visiveis" on public.jogos for select to anon, authenticated using (publicado);

-- Funcoes internas ficam fora do schema exposto pela API
create schema if not exists interno;
revoke all on schema interno from public, anon, authenticated;

create function interno.quem(p_codigo text) returns uuid
language sql stable security definer set search_path = '' as $$
  select id from public.jogadores
  where codigo_hash = sha256(convert_to(upper(regexp_replace(coalesce(p_codigo,''), '[^0-9A-Za-z]', '', 'g')), 'UTF8'));
$$;
revoke all on function interno.quem(text) from public, anon, authenticated;

create function public.criar_jogador(p_apelido text) returns json
language plpgsql security definer set search_path = '' as $$
declare v_apelido text := btrim(regexp_replace(coalesce(p_apelido,''), '\s+', ' ', 'g')); v_codigo text;
begin
  if v_apelido !~ '^[[:alnum:]][[:alnum:] _.-]{0,14}[[:alnum:]]$' then
    raise exception 'Use de 2 a 16 letras ou números no apelido.' using errcode = 'P0001';
  end if;
  if (select count(*) from public.jogadores where criado_em > now() - interval '1 minute') >= 40 then
    raise exception 'Muitos cadastros agora. Tente de novo em um minuto.' using errcode = 'P0001';
  end if;
  v_codigo := upper(substr(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 1, 12) || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  begin
    insert into public.jogadores (apelido, codigo_hash) values (v_apelido, sha256(convert_to(v_codigo, 'UTF8')));
  exception when unique_violation then
    raise exception 'Esse apelido já existe. Escolha outro.' using errcode = 'P0001';
  end;
  return json_build_object('apelido', v_apelido, 'codigo', regexp_replace(v_codigo, '(.{5})(?=.)', '\1-', 'g'));
end $$;

create function public.entrar(p_codigo text) returns json
language sql stable security definer set search_path = '' as $$
  select json_build_object('apelido', apelido) from public.jogadores where id = interno.quem(p_codigo);
$$;

create function public.apagar_jogador(p_codigo text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.jogadores where id = interno.quem(p_codigo);
  return found;
end $$;

create function public.registrar_partida(p_jogo text) returns void
language sql security definer set search_path = '' as $$
  update public.jogos set partidas = partidas + 1 where id = p_jogo and publicado;
$$;

create function public.enviar_placar(p_codigo text, p_jogo text, p_valor integer) returns json
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := interno.quem(p_codigo); j public.jogos; a public.placares; v_novo boolean := false; v_melhor integer;
begin
  if v_id is null then raise exception 'Jogador não encontrado.' using errcode = 'P0001'; end if;
  select * into j from public.jogos where id = p_jogo and publicado;
  if j.id is null then raise exception 'Jogo não encontrado.' using errcode = 'P0001'; end if;
  if p_valor is null or p_valor < j.valor_min or p_valor > j.valor_max then raise exception 'Resultado fora do possível.' using errcode = 'P0001'; end if;
  select * into a from public.placares where jogo = p_jogo and jogador = v_id for update;
  if a.jogo is null then
    insert into public.placares (jogo, jogador, valor) values (p_jogo, v_id, p_valor)
    on conflict (jogo, jogador) do nothing;
    v_novo := true; v_melhor := p_valor;
  else
    if a.ultimo_envio > now() - interval '15 seconds' then raise exception 'Espere alguns segundos para enviar de novo.' using errcode = 'P0001'; end if;
    v_novo := case when j.placar = 'tempo' then p_valor < a.valor else p_valor > a.valor end;
    v_melhor := case when v_novo then p_valor else a.valor end;
    update public.placares set valor = v_melhor, envios = envios + 1, ultimo_envio = now(), recorde_em = case when v_novo then now() else recorde_em end where jogo = p_jogo and jogador = v_id;
  end if;
  return json_build_object('recorde', v_novo, 'melhor', v_melhor, 'posicao', (select count(*) + 1 from public.placares p join public.jogadores g on g.id = p.jogador where p.jogo = p_jogo and not g.oculto and p.jogador <> v_id and case when j.placar = 'tempo' then p.valor < v_melhor else p.valor > v_melhor end));
end $$;

create function public.ranking(p_jogo text, p_limite integer default 10) returns table (posicao bigint, apelido text, valor integer, recorde_em timestamptz)
language sql stable security definer set search_path = '' as $$
  select row_number() over (order by case when j.placar = 'tempo' then p.valor else -p.valor end, p.recorde_em), g.apelido, p.valor, p.recorde_em
  from public.placares p join public.jogadores g on g.id = p.jogador join public.jogos j on j.id = p.jogo
  where p.jogo = p_jogo and j.publicado and not g.oculto
  order by 1 limit least(greatest(coalesce(p_limite, 10), 1), 50);
$$;

create function public.salvar_progresso(p_codigo text, p_jogo text, p_dados jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := interno.quem(p_codigo);
begin
  if v_id is null then raise exception 'Jogador não encontrado.' using errcode = 'P0001'; end if;
  if p_dados is null or p_dados = 'null'::jsonb then
    delete from public.progressos where jogo = p_jogo and jogador = v_id;
  else
    insert into public.progressos (jogo, jogador, dados) values (p_jogo, v_id, p_dados)
    on conflict (jogo, jogador) do update set dados = excluded.dados, atualizado_em = now();
  end if;
end $$;

create function public.ler_progresso(p_codigo text, p_jogo text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select dados from public.progressos where jogo = p_jogo and jogador = interno.quem(p_codigo);
$$;

revoke all on function public.criar_jogador(text), public.entrar(text), public.apagar_jogador(text), public.registrar_partida(text), public.enviar_placar(text,text,integer), public.ranking(text,integer), public.salvar_progresso(text,text,jsonb), public.ler_progresso(text,text) from public;
grant execute on function public.criar_jogador(text), public.entrar(text), public.apagar_jogador(text), public.registrar_partida(text), public.enviar_placar(text,text,integer), public.ranking(text,integer), public.salvar_progresso(text,text,jsonb), public.ler_progresso(text,text) to anon, authenticated;

insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('requiem-de-vesper', 'Réquiem de Vésper', 'Explore uma catedral-nave perdida, com chicote, relíquias e dois finais.', 'tempo', 180, 359999, 1),
 ('dragao-sobre-a-guerra', 'Dragão sobre a guerra', 'Pilote um dragão e defenda o castelo em três ondas de cerco.', 'pontos', 1, 36000, 2);

-- 2026-12-26: duelo final do Dragão sobre a guerra (pontuação máxima maior)
update public.jogos set valor_max = 43000, descricao = 'Pilote um dragão, defenda o castelo em três ondas de cerco e enfrente Morvath em um duelo no céu.' where id = 'dragao-sobre-a-guerra';

-- 2026-12-26: Homeostase, com ranking do dia e progresso maior
alter table public.jogos drop constraint jogos_placar_check;
alter table public.jogos add constraint jogos_placar_check check (placar in ('pontos','tempo','diario'));
alter table public.progressos drop constraint progressos_dados_check;
alter table public.progressos add constraint progressos_dados_check check (pg_column_size(dados) < 163840);

create table public.placares_diarios (
  jogo text not null references public.jogos(id) on delete cascade,
  dia date not null,
  jogador uuid not null references public.jogadores(id) on delete cascade,
  valor integer not null,
  nota text not null check (nota in ('A+','A','B','C','D')),
  turnos smallint not null check (turnos between 0 and 999),
  sinais smallint not null check (sinais between 0 and 999),
  acertos smallint not null check (acertos between 0 and 999),
  criado_em timestamptz not null default now(),
  primary key (jogo, dia, jogador)
);
create index placares_diarios_ranking on public.placares_diarios (jogo, dia, valor desc);
create index placares_diarios_jogador on public.placares_diarios (jogador);
alter table public.placares_diarios enable row level security;
revoke all on public.placares_diarios from anon, authenticated;

insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('homeostase', 'Homeostase', 'Comande um esquadrão de médicos dentro do corpo do paciente, em batalhas táticas por turnos.', 'diario', -5000, 5000, 3);

-- Uma tentativa por jogador por dia, só no próprio dia (horário de Brasília)
create function public.enviar_diario(p_codigo text, p_jogo text, p_dia date, p_valor integer, p_nota text, p_turnos integer, p_sinais integer, p_acertos integer) returns json
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := interno.quem(p_codigo); j public.jogos;
begin
  if v_id is null then raise exception 'Jogador não encontrado.' using errcode = 'P0001'; end if;
  select * into j from public.jogos where id = p_jogo and publicado and placar = 'diario';
  if j.id is null then raise exception 'Jogo não encontrado.' using errcode = 'P0001'; end if;
  if p_dia is distinct from (now() at time zone 'America/Sao_Paulo')::date then raise exception 'O desafio desse dia já terminou.' using errcode = 'P0001'; end if;
  if p_valor is null or p_valor < j.valor_min or p_valor > j.valor_max or p_nota is null or p_nota not in ('A+','A','B','C','D')
     or p_turnos is null or p_turnos not between 0 and 999 or p_sinais is null or p_sinais not between 0 and 999 or p_acertos is null or p_acertos not between 0 and 999 then
    raise exception 'Resultado fora do possível.' using errcode = 'P0001';
  end if;
  insert into public.placares_diarios (jogo, dia, jogador, valor, nota, turnos, sinais, acertos)
  values (p_jogo, p_dia, v_id, p_valor, p_nota, p_turnos, p_sinais, p_acertos) on conflict do nothing;
  return json_build_object('novo', found);
end $$;

create function public.ranking_diario(p_jogo text, p_dia date default null, p_limite integer default 50)
returns table (posicao bigint, apelido text, valor integer, nota text, turnos smallint, sinais smallint, acertos smallint)
language sql stable security definer set search_path = '' as $$
  select row_number() over (order by d.valor desc, d.criado_em), g.apelido, d.valor, d.nota, d.turnos, d.sinais, d.acertos
  from public.placares_diarios d join public.jogadores g on g.id = d.jogador join public.jogos j on j.id = d.jogo
  where d.jogo = p_jogo and j.publicado and not g.oculto and d.dia = coalesce(p_dia, (now() at time zone 'America/Sao_Paulo')::date)
  order by 1 limit least(greatest(coalesce(p_limite, 50), 1), 50);
$$;
revoke all on function public.enviar_diario(text,text,date,integer,text,integer,integer,integer), public.ranking_diario(text,date,integer) from public;
grant execute on function public.enviar_diario(text,text,date,integer,text,integer,integer,integer), public.ranking_diario(text,date,integer) to anon, authenticated;

-- Jogos de placar diario so aceitam enviar_diario
create function interno.recusa_diario() returns trigger language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from public.jogos where id = new.jogo and placar = 'diario') then
    raise exception 'Este jogo usa o ranking do dia.' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger placares_recusa_diario before insert on public.placares for each row execute function interno.recusa_diario();

insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('o-ultimo-vento', 'O Último Vento', 'Escale um gigante vivo coberto de musgo e desate os nós que prendem o vento do mundo.', 'tempo', 75, 35999, 0) on conflict (id) do nothing;

insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-noite', 'Dragão sobre a guerra: a noite do eclipse', 'Segunda fase: fuja dos holofotes, acorde três gigantes de pedra e derrube o Titã do Eclipse.', 'pontos', 1, 60000, 1) on conflict (id) do nothing;

-- 2026-12-27: descrições do Dragão após a física de voo e o novo Titã
update public.jogos set descricao = 'Pilote um dragão com voo de peso e embalo, acorde sete gigantes de pedra, defenda o castelo em três ondas de cerco e enfrente Morvath em um duelo no céu.' where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = 'Segunda fase: fuja dos holofotes, acorde três gigantes de pedra e derrube o Titã do Eclipse, que agora tem oito golpes.' where id = 'dragao-noite';

-- 2026-12-27: descrição do Dragão com o castelo vivo (colisão, setores, destruição e pouso)
update public.jogos set descricao = 'Pilote um dragão com peso e embalo, pouse nas torres, acorde sete gigantes de pedra e defenda um castelo que se rompe a cada golpe. No fim, enfrente Morvath em um duelo no céu.' where id = 'dragao-sobre-a-guerra';

-- combate em terra: pouso em todo o vale, garras e rabada
update public.jogos set descricao = 'Pilote um dragão com peso e embalo, pouse no vale para lutar com garras e cauda, acorde sete gigantes de pedra e defenda um castelo que se rompe a cada golpe. No fim, enfrente Morvath em um duelo no céu.' where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = 'Segunda fase: fuja dos holofotes, acorde três gigantes de pedra e derrube o Titã do Eclipse com fogo, garras e cauda.' where id = 'dragao-noite';

-- exército vivo: as cinco classes novas somam até 3.540 pontos na fase 1 e 4.855 na fase 2
update public.jogos set valor_max = 48000, descricao = 'Pilote um dragão com peso e embalo contra um exército que pensa: goblins cercam, orcs avançam em linha e magos se protegem atrás da tropa. Lute no ar ou no chão, defenda o castelo e enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';
update public.jogos set valor_max = 66000, descricao = 'Segunda fase: fuja dos holofotes, enfrente trolls e magos negros, acorde três gigantes de pedra e derrube o Titã do Eclipse com fogo, garras e cauda.' where id = 'dragao-noite';

-- horda esculpida: goblins no lugar do exército azul (limites de pontos não mudam)
update public.jogos set descricao = 'Pilote um dragão com peso e embalo contra uma horda que pensa: goblins cercam em massa, orcs investem de escudo, magos se teletransportam e trolls arremessam pedras. Lute no ar ou no chão, defenda o castelo e enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = 'Segunda fase: fuja dos holofotes, enfrente a horda de goblins, orcs, trolls e magos negros, acorde três gigantes de pedra e derrube o Titã do Eclipse com fogo, garras e cauda.' where id = 'dragao-noite';

-- fortaleza estratégica: cinco estruturas, orcs gigantes e trolls colossais
update public.jogos set descricao = 'Pilote um dragão e proteja o coração de cristal da fortaleza: segure o portão, as muralhas e a torre arcana contra goblins, magos, orcs gigantes e trolls colossais. Lute no ar ou no chão e enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = 'Segunda fase: fuja dos holofotes, defenda o coração da fortaleza contra orcs gigantes e trolls colossais, acorde três gigantes de pedra e derrube o Titã do Eclipse com fogo, garras e cauda.' where id = 'dragao-noite';

-- dragão reformulado
update public.jogos set descricao = 'Pilote um dragão ancestral de escamas de carvão e proteja o coração de cristal da fortaleza: segure o portão, as muralhas e a torre arcana contra goblins, magos, orcs gigantes e trolls colossais. Lute no ar ou no chão e enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';

-- ciclo de dia e noite: criaturas da noite somam até 3.500 pontos e o Arauto do Eclipse, 1.200
update public.jogos set valor_max = 53000, descricao = 'Pilote um dragão ancestral e proteja o coração de cristal da fortaleza enquanto o dia vira noite: tropas atacam sob o sol, cavaleiros alados chegam no crepúsculo e os mortos se levantam no escuro. Em partidas raras, um eclipse muda tudo. No fim, enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = 'Segunda fase: fuja dos holofotes, defenda o coração da fortaleza contra esqueletos, orcs gigantes e trolls colossais, acorde três gigantes de pedra e derrube o Titã do Eclipse com fogo, garras e cauda.' where id = 'dragao-noite';

-- bestiário reformulado (só aparência e movimento; pontuação igual)
update public.jogos set descricao = 'Pilote um dragão ancestral e proteja o coração de cristal da fortaleza ao lado dos cavaleiros do castelo. Goblins, orcs, magos e trolls atacam sob o sol, cavaleiros alados chegam no crepúsculo e os mortos se levantam no escuro. Em partidas raras, um eclipse muda tudo. No fim, enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';

-- Primeiro Selo (visual e narrativa; pontuação igual)
update public.jogos set descricao = 'Pilote um dragão ancestral e proteja o coração da fortaleza, o Primeiro Selo que mantém presa a Entidade Primordial. Goblins, orcs, magos e trolls atacam sob o sol, cavaleiros alados chegam no crepúsculo e os mortos se levantam no escuro. Se o selo enfraquecer, algo desperta. No fim, enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';

-- Comando invasor (inteligência coletiva; pontuação igual)
update public.jogos set descricao = 'Pilote um dragão ancestral e proteja o coração da fortaleza, o Primeiro Selo que mantém presa a Entidade Primordial. Um exército com comando próprio procura o ponto fraco do castelo, escolta suas torres de cerco e muda de plano conforme você age. A noite traz os mortos. Se o selo enfraquecer, algo desperta. No fim, enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';

-- Legado dos Sete Corações (poder permanente guardado no aparelho; pontuação igual)
update public.jogos set descricao = 'Pilote um dragão ancestral e proteja o coração da fortaleza, o Primeiro Selo que mantém presa a Entidade Primordial. Vença com ele inteiro e desperte a Chama Ancestral, um poder que fica com você para sempre. Um exército com comando próprio procura o ponto fraco do castelo e muda de plano conforme você age. A noite traz os mortos. No fim, enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';


-- Fortaleza I em região vulcânica, três guardiões por fase e mapa de Ossara (pontuação igual)
update public.jogos set descricao = 'Pilote um dragão ancestral ao pé de um vulcão ativo e proteja o coração da fortaleza, o Primeiro Selo que mantém presa a Entidade Primordial. Vença com ele inteiro e desperte a Chama Ancestral, um poder que fica com você para sempre. Três guardiões de pedra lutam ao seu lado em cada fase contra um exército que muda de plano conforme você age. No fim, enfrente Morvath no céu.' where id = 'dragao-sobre-a-guerra';


-- Fortaleza II: Bastião da Tempestade (ranking próprio)
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-bastiao', 'Dragão sobre a guerra: Bastião da Tempestade', 'A segunda fortaleza de Ossara. Defenda um castelo acima das nuvens, no meio da tempestade: suba nas correntes de ar, exploda os balões de cerco, deixe os anéis guiarem o relâmpago e enfrente Serra-Céu, a ave que rouba os raios. Vença com o Coração inteiro e desperte as Asas da Tempestade.', 'pontos', 1, 57000, 1) on conflict (id) do nothing;


-- Fortaleza III: Cidadela da Rocha Eterna (ranking próprio)
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-cidadela', 'Dragão sobre a guerra: Cidadela da Rocha Eterna', 'A terceira fortaleza de Ossara. Defenda uma cidade escavada na parede de um cânion: queime os mineiros que cavam sob a areia, acorde o rinoceronte e o gorila de pedra e derrube o Britador, uma máquina viva que come a muralha. Vença com o Coração inteiro e desperte as Escamas do Colosso.', 'pontos', 1, 57000, 1) on conflict (id) do nothing;
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-veu', 'Dragão sobre a guerra: Cidadela do Véu', 'A quarta fortaleza de Ossara. Defenda um castelo em ruínas no meio de um lago que não mente: o que não tem reflexo é ilusão. Acorde a raposa, a garça e a salamandra de pedra e encontre o Sem-Reflexo, um inimigo que só a água revela. Vença com o Coração inteiro e desperte a Visão do Véu.', 'pontos', 1, 57000, 1) on conflict (id) do nothing;
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-vida', 'Dragão sobre a guerra: Cidadela da Vida', 'A quinta fortaleza de Ossara. Defenda uma árvore do tamanho de uma montanha, com o castelo crescendo entre as raízes. Quatro fontes de seiva curam você e consertam a muralha. Acorde a preguiça gigante, o sapo e o louva-a-deus de pedra e derrube a Podridão Coroada, que seca tudo o que toca. Vença com o Coração inteiro e desperte a Essência Vital.', 'pontos', 1, 57000, 1) on conflict (id) do nothing;
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-tempo', 'Dragão sobre a guerra: Cidadela do Tempo', 'A sexta fortaleza de Ossara. Defenda um relógio maior que qualquer torre, no meio de um dia de inverno que nunca acabou. O ponteiro de luz congela o cerco e a hora marcada ergue lanças de gelo. Acorde o caramujo, a morsa e a lebre de pedra e enfrente o Relojoeiro, que desfaz o último golpe que recebeu. Vença com o Coração inteiro e desperte o Instante Fraturado.', 'pontos', 1, 57000, 1) on conflict (id) do nothing;
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem) values
 ('dragao-vazio', 'Dragão sobre a guerra: Cidadela do Vazio', 'A sétima e última fortaleza de Ossara. Defenda torres negras em volta de um buraco no mundo. Inverta a gravidade para derrubar o cerco, trave as lajes que trocam de lugar e acorde a baleia, o polvo e a arraia de pedra. No fim, enfrente a Entidade Primordial, que aparece em partes. Vença com o Coração inteiro, desperte a Ruptura Primordial e descubra quem o dragão é.', 'pontos', 1, 57000, 1) on conflict (id) do nothing;
update public.jogos set descricao = 'Pilote um dragão ancestral ao pé de um vulcão ativo e proteja o coração da fortaleza, o Primeiro Selo que mantém presa a Entidade Primordial. Vença com ele inteiro e desperte a Chama Ancestral, um poder que fica com você para sempre. Três guardiões de pedra lutam ao seu lado em cada fase contra um exército que muda de plano conforme você age. No fim, enfrente Morvath no céu, em um duelo de quatro fases.' where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = 'Segunda fase: fuja dos holofotes, defenda o coração da fortaleza contra esqueletos, orcs gigantes e trolls colossais, acorde três gigantes de pedra e derrube o Titã do Eclipse, um colosso que caminha pelo vale e luta em quatro fases.' where id = 'dragao-noite';
update public.jogos set descricao = replace(descricao, 'enfrente Serra-Céu, a ave que rouba os raios.', 'enfrente Serra-Céu, a ave que rouba os raios, em um duelo de quatro fases.') where id = 'dragao-bastiao';
update public.jogos set descricao = replace(descricao, 'derrube o Britador, uma máquina viva que come a muralha.', 'derrube Kharza, um escorpião gigante que caça sob a areia, em um duelo de quatro fases.') where id = 'dragao-cidadela';
update public.jogos set descricao = replace(descricao, 'encontre o Sem-Reflexo, um inimigo que só a água revela.', 'encontre o Sem-Reflexo, um inimigo que só a água revela, em um duelo de quatro fases.') where id = 'dragao-veu';
update public.jogos set descricao = replace(descricao, 'derrube a Podridão Coroada, que seca tudo o que toca.', 'derrube a Podridão Coroada, que seca tudo o que toca, em um duelo de quatro fases.') where id = 'dragao-vida';
update public.jogos set descricao = replace(descricao, 'enfrente o Relojoeiro, que desfaz o último golpe que recebeu.', 'enfrente o Relojoeiro, que desfaz o último golpe que recebeu, em um duelo de quatro fases.') where id = 'dragao-tempo';
update public.jogos set descricao = replace(descricao, 'enfrente a Entidade Primordial, que aparece em partes.', 'enfrente a Entidade Primordial, que aparece em partes, em um duelo de quatro fases.') where id = 'dragao-vazio';
update public.jogos set descricao = replace(descricao, 'descubra quem o dragão é.', 'descubra quem o dragão é. Reúna os sete Corações para ver a cena final.') where id = 'dragao-vazio' and descricao not like '%Reúna os sete Corações para ver a cena final.%';
update public.jogos set descricao = replace(descricao, 'em um duelo de quatro fases.', 'em um duelo de quatro fases. Cada vitória abre a próxima fase da campanha.') where id = 'dragao-sobre-a-guerra' and descricao not like '%Cada vitória abre a próxima fase da campanha.%';
update public.jogos set descricao = replace(descricao, 'Cada vitória abre a próxima fase da campanha.', 'Cada vitória abre a próxima fase da campanha. Cada fase e cada chefe têm música própria.') where id = 'dragao-sobre-a-guerra' and descricao not like '%têm música própria.%';
update public.jogos set descricao = replace(descricao, 'contra um exército que muda de plano conforme você age.', 'contra um exército que muda de plano conforme você age e traz máquinas de cerco movidas por cristais.') where id = 'dragao-sobre-a-guerra' and descricao not like '%máquinas de cerco movidas por cristais%';
update public.jogos set descricao = replace(descricao, 'traz máquinas de cerco movidas por cristais.', 'traz máquinas de cerco que quebram peça por peça e lutam de um jeito diferente em cada região.') where id = 'dragao-sobre-a-guerra';
update public.jogos set descricao = replace(descricao, 'lutam de um jeito diferente em cada região.', 'lutam de um jeito diferente em cada região. Nas fortalezas, encare cúpulas de escudo, arpões de corrente, oficinas que consertam o cerco e sentinelas de ferro.') where id = 'dragao-sobre-a-guerra' and descricao not like '%sentinelas de ferro%';

-- 2027-01-02: Rebrota guarda o progresso aqui. Fica fora da lista de jogos até ser lançado (publicado = false).
insert into public.jogos (id, titulo, descricao, placar, valor_min, valor_max, ordem, publicado) values
 ('rebrota', 'Rebrota', 'Explore uma floresta que cresce de cabeça para baixo e decida o que queimar para que ela rebrote.', 'tempo', 180, 359999, 4, false)
on conflict (id) do nothing;

-- 2027-01-02: onde as partidas terminam. Só somas por dia: nenhuma linha por pessoa, sem apelido, código, endereço ou aparelho.
-- Fica no esquema interno, que a API pública não lê. Consulte pelo editor SQL: select * from interno.entrada; e select * from interno.funil;
create table interno.contagens (
  jogo text not null references public.jogos(id) on delete cascade,
  dia date not null,
  evento text not null check (evento in ('abriu','sem_3d','nao_abriu','chegou','venceu','dragao_caiu','fortaleza_caiu','recomecou','licoes_feitas','licoes_puladas')),
  onda smallint not null default 0 check (onda between 0 and 4),
  volta boolean not null default false,
  toque boolean not null default false,
  n bigint not null default 0,
  segundos bigint not null default 0,
  primary key (jogo, dia, evento, onda, volta, toque)
);
alter table interno.contagens enable row level security;
revoke all on interno.contagens from public, anon, authenticated;

create function public.contar(p_jogo text, p_evento text, p_onda integer default 0, p_volta boolean default false, p_toque boolean default false, p_segundos integer default 0) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_evento is null or p_evento not in ('abriu','sem_3d','nao_abriu','chegou','venceu','dragao_caiu','fortaleza_caiu','recomecou','licoes_feitas','licoes_puladas')
     or coalesce(p_onda, 0) not between 0 and 4
     or not exists (select 1 from public.jogos j where j.id = p_jogo and j.publicado) then return; end if;
  insert into interno.contagens as c (jogo, dia, evento, onda, volta, toque, n, segundos)
  values (p_jogo, (now() at time zone 'America/Sao_Paulo')::date, p_evento, coalesce(p_onda, 0), coalesce(p_volta, false), coalesce(p_toque, false), 1, least(greatest(coalesce(p_segundos, 0), 0), 7200))
  on conflict (jogo, dia, evento, onda, volta, toque) do update set n = c.n + 1, segundos = c.segundos + excluded.segundos;
end $$;
revoke all on function public.contar(text,text,integer,boolean,boolean,integer) from public;
grant execute on function public.contar(text,text,integer,boolean,boolean,integer) to anon, authenticated;

-- uma linha por fase e onda: quantas partidas chegaram e como acabaram.
-- "sairam" é quem chegou à onda e não venceu, não perdeu, não recomeçou nem passou dela (inclui quem ainda está jogando).
create view interno.funil with (security_invoker = true) as
with s as (
  select jogo, toque, evento, onda, volta, sum(n) n, sum(segundos) seg from interno.contagens group by 1, 2, 3, 4, 5
), o as (
  select jogo, toque, onda,
    sum(n) filter (where evento = 'chegou') chegaram,
    sum(n) filter (where evento = 'chegou' and volta) voltaram,
    sum(n) filter (where evento = 'dragao_caiu') dragao_caiu,
    sum(n) filter (where evento = 'fortaleza_caiu') fortaleza_caiu,
    sum(n) filter (where evento = 'recomecou') recomecaram,
    sum(n) filter (where evento = 'venceu') venceram,
    round(sum(seg) filter (where evento in ('dragao_caiu','fortaleza_caiu','recomecou','venceu')) / nullif(sum(n) filter (where evento in ('dragao_caiu','fortaleza_caiu','recomecou','venceu')), 0) / 60.0, 1) minutos
  from s where onda > 0 group by 1, 2, 3
)
select o.jogo, case when o.toque then 'toque' else 'teclado' end aparelho, o.onda,
  coalesce(chegaram, 0) chegaram, coalesce(voltaram, 0) voltaram_ao_chefe, coalesce(dragao_caiu, 0) dragao_caiu, coalesce(fortaleza_caiu, 0) fortaleza_caiu,
  coalesce(recomecaram, 0) recomecaram, coalesce(venceram, 0) venceram,
  greatest(0, coalesce(chegaram, 0) - coalesce(dragao_caiu, 0) - coalesce(fortaleza_caiu, 0) - coalesce(recomecaram, 0) - coalesce(venceram, 0)
    - coalesce((select sum(n) from s where s.jogo = o.jogo and s.toque = o.toque and s.evento = 'chegou' and s.onda = o.onda + 1 and not s.volta), 0)) sairam,
  minutos
from o order by o.jogo, 2, o.onda;
revoke all on interno.funil from public, anon, authenticated;

-- antes da primeira onda: quantas vezes o jogo abriu, quantas partidas começaram, falhas ao abrir e lições.
create view interno.entrada with (security_invoker = true) as
select jogo, case when toque then 'toque' else 'teclado' end aparelho,
  coalesce(sum(n) filter (where evento = 'abriu'), 0) abriram,
  coalesce(sum(n) filter (where evento = 'chegou' and onda = 1), 0) comecaram,
  coalesce(sum(n) filter (where evento = 'sem_3d'), 0) sem_3d,
  coalesce(sum(n) filter (where evento = 'nao_abriu'), 0) nao_abriu,
  coalesce(sum(n) filter (where evento = 'licoes_feitas'), 0) licoes_feitas,
  coalesce(sum(n) filter (where evento = 'licoes_puladas'), 0) licoes_puladas
from interno.contagens group by jogo, toque order by 1, 2;
revoke all on interno.entrada from public, anon, authenticated;
