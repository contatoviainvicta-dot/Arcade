# Arcade

Vitrine de jogos para navegador, com ranking e progresso na nuvem.

- `index.html`: a vitrine.
- `arcade.js`: ligação com o Supabase (apelido, ranking, progresso).
- `jogos/<id>/`: um jogo por pasta, com seu `index.html`.
- `capas/`: imagens da vitrine.
- `supabase/schema.sql`: tabelas, funções e regras do banco.

## Publicar

Em **Settings > Pages**, escolha **Deploy from a branch**, ramo `main`, pasta `/ (root)`.

## Testar no computador

```
python3 -m http.server 8000
```

Abra `http://localhost:8000`.

## Adicionar um jogo

1. Crie `jogos/<id>/` e carregue `../../arcade.js` antes do código do jogo.
2. No fim da partida, chame `Arcade.placar('<id>', valor, 'pontos')` ou `'tempo'` (em segundos).
3. Cadastre o jogo na tabela `jogos`, com o menor e o maior valor possíveis.
4. Copie um `<article>` em `index.html` e inclua o tipo de placar no objeto `tipo`.

Para um desafio diário, cadastre o jogo com placar `diario` e use as funções `enviar_diario` e `ranking_diario`: vale uma tentativa por jogador por dia, no horário de Brasília.

## Homeostase

O jogo foi escrito para uma conta com e-mail. `jogos/homeostase/nuvem.js` adapta essa parte para o apelido do Arcade. O conteúdo é educativo e não substitui orientação médica.

## Moderação

No editor SQL do Supabase, esconda um apelido do ranking:

```sql
update public.jogadores set oculto = true where lower(apelido) = lower('apelido');
```

## Limites conhecidos

A pontuação é calculada no navegador, então dá para fraudar. O banco recusa valores impossíveis e envios seguidos, mas não garante que a partida aconteceu.

A chave em `arcade.js` é a chave pública do Supabase. Nunca coloque aqui a chave `service_role` nem uma `sb_secret_`.

## Créditos

Movimentos de *Réquiem de Vésper* e de *O Último Vento* feitos sobre dados de mocap.cs.cmu.edu (Carnegie Mellon University). O dragão, o Homeostase e *O Último Vento* usam three.js, carregado de cdn.jsdelivr.net. Fonte de pixel: Press Start 2P (SIL Open Font License).
