// O Homeostase foi escrito para o cliente do Supabase. Este adaptador oferece a mesma
// interface, mas usa a conta do Arcade (apelido + código secreto) e as funções do banco do Arcade.
(() => {
  const JOGO = 'homeostase', A = window.Arcade;
  if (!A) return;
  const usuario = () => { const j = A.jogador(); return j ? { id: 'arcade:' + j.apelido, email: '', user_metadata: { apelido: j.apelido } } : null; };
  const tentar = async f => { try { return { data: await f(), error: null }; } catch (e) { return { data: null, error: e }; } };
  const codigo = () => A.jogador()?.codigo || '';
  const tabelas = {
    saves: () => ({
      upsert: l => tentar(() => A.rpc('salvar_progresso', { p_codigo: codigo(), p_jogo: JOGO, p_dados: l.dados })),
      select: () => ({ eq: () => ({ maybeSingle: () => tentar(async () => { const d = await A.rpc('ler_progresso', { p_codigo: codigo(), p_jogo: JOGO }); return d ? { dados: d } : null; }) }) }),
      delete: () => ({ eq: () => tentar(() => A.rpc('salvar_progresso', { p_codigo: codigo(), p_jogo: JOGO, p_dados: null })) }),
    }),
    plantao_resultados: () => ({
      insert: l => tentar(async () => {
        const r = await A.rpc('enviar_diario', { p_codigo: codigo(), p_jogo: JOGO, p_dia: l.dia, p_valor: Math.round(l.pontuacao), p_nota: l.nota, p_turnos: l.turnos, p_sinais: l.sinais_vitais, p_acertos: l.acertos });
        if (!r?.novo) throw Object.assign(new Error('já enviado'), { code: '23505' });
        return r;
      }),
      delete: () => ({ eq: async () => ({ data: null, error: null }) }), // os resultados do dia são apagados junto com o apelido, no Arcade
    }),
    ranking_plantao: () => { let dia = null; const q = { select: () => q, eq: (_, d) => (dia = d, q), order: () => q,
      limit: n => tentar(async () => (await A.rpc('ranking_diario', { p_jogo: JOGO, p_dia: dia, p_limite: n })).map(l => ({ dia, user_id: 'arcade:' + l.apelido, apelido: l.apelido, pontuacao: l.valor, nota: l.nota, turnos: l.turnos, sinais_vitais: l.sinais, acertos: l.acertos }))) }; return q; },
  };
  window.supabase = { createClient: () => ({
    auth: {
      onAuthStateChange(f) { setTimeout(() => { const u = usuario(); f('INITIAL_SESSION', u ? { user: u } : null); }, 0); return { data: { subscription: { unsubscribe() {} } } }; },
      signOut: async () => ({ error: null }),
    },
    from: t => tabelas[t](),
  }) };
  A.partida(JOGO);
})();
