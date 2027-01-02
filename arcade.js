// Ligação dos jogos com o Supabase. A chave abaixo é pública por natureza:
// quem protege os dados são as regras do banco (supabase/schema.sql).
(() => {
  const URL_ = 'https://wnbxlacocanjhzdwidsh.supabase.co';
  const CHAVE = 'sb_publishable_Nlyb3Ch1-_ZfDhDzdZfwAA_wGRLFA45';
  const EN = document.documentElement.lang === 'en', L = (pt, en) => EN ? en : pt;
  const ler = (k, d) => { try { return JSON.parse(localStorage[k] || 'null') ?? d; } catch { return d; } };
  const gravar = (k, v) => { try { v == null ? localStorage.removeItem(k) : (localStorage[k] = JSON.stringify(v)); } catch {} };
  const pedir = async (caminho, dados) => {
    const corpo = dados ? JSON.stringify(dados) : undefined;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    let r;
    try {
      r = await fetch(URL_ + '/rest/v1/' + caminho, { method: corpo ? 'POST' : 'GET', signal: c.signal, keepalive: !!corpo && corpo.length < 60000,
        headers: { apikey: CHAVE, 'Content-Type': 'application/json' }, body: corpo });
    } catch { const e = new Error(L('Sem conexão com o servidor agora.', 'No connection to the server right now.')); e.rede = true; throw e; } finally { clearTimeout(t); }
    const x = await r.text(); let d = null; try { d = x ? JSON.parse(x) : null; } catch {}
    if (!r.ok) { const e = new Error(d && d.code === 'P0001' ? d.message : L('O servidor não respondeu como esperado.', 'The server did not answer as expected.')); e.rede = !(d && d.code === 'P0001'); throw e; }
    return d;
  };
  const rpc = (nome, args = {}) => pedir('rpc/' + nome, args);
  const jogador = () => ler('arcade-jogador', null);
  const aviso = (texto, link) => {
    document.getElementById('arcade-aviso')?.remove();
    const d = document.createElement('div'); d.id = 'arcade-aviso'; d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99;max-width:min(92vw,420px);padding:12px 18px;border-radius:8px;background:#fff;color:#1d1036;font:700 15px/1.35 system-ui,sans-serif;box-shadow:0 4px 0 #1d1036;text-align:center';
    d.textContent = texto;
    if (link) { const a = document.createElement('a'); a.href = link[1]; a.textContent = link[0]; a.style.cssText = 'display:block;margin-top:4px;color:#b3122f'; d.append(a); }
    document.body.append(d); setTimeout(() => d.remove(), link ? 12000 : 5000);
  };
  const pendurar = (jogo, valor, tipo) => { const p = ler('arcade-pendentes', {}), a = p[jogo]; if (!a || (tipo === 'tempo' ? valor < a.valor : valor > a.valor)) p[jogo] = { valor, tipo }; gravar('arcade-pendentes', p); };
  const A = {
    jogador, aviso, rpc,
    jogos: () => pedir('jogos?select=id,titulo,descricao,placar,partidas&order=ordem'),
    rankingDiario: (jogo, n = 5) => rpc('ranking_diario', { p_jogo: jogo, p_limite: n }),
    ranking: (jogo, n = 5) => rpc('ranking', { p_jogo: jogo, p_limite: n }),
    async criar(apelido) { const j = await rpc('criar_jogador', { p_apelido: apelido }); gravar('arcade-jogador', j); await A.enviarPendentes(); return j; },
    async entrar(codigo) { const j = await rpc('entrar', { p_codigo: codigo }); if (!j) throw new Error('Código não encontrado. Confira e tente de novo.'); const v = { apelido: j.apelido, codigo: codigo.trim().toUpperCase() }; gravar('arcade-jogador', v); await A.enviarPendentes(); return v; },
    sair() { gravar('arcade-jogador', null); },
    async apagar() { const j = jogador(); if (j) await rpc('apagar_jogador', { p_codigo: j.codigo }); A.sair(); },
    // contagens: somas por dia, sem apelido nem código. Quem marca "não contar" no Arcade fica fora das duas.
    conta: () => !ler('arcade-nao-contar', 0),
    contaAqui(sim) { gravar('arcade-nao-contar', sim ? null : 1); },
    partida: jogo => A.conta() ? rpc('registrar_partida', { p_jogo: jogo }).catch(() => {}) : Promise.resolve(),
    contar(jogo, evento, { onda = 0, volta = false, toque = false, segundos = 0 } = {}) { if (A.conta()) rpc('contar', { p_jogo: jogo, p_evento: evento, p_onda: onda, p_volta: volta, p_toque: toque, p_segundos: segundos }).catch(() => {}); },
    async enviarPendentes() { const j = jogador(), p = ler('arcade-pendentes', {}); if (!j) return; for (const k of Object.keys(p)) { try { await rpc('enviar_placar', { p_codigo: j.codigo, p_jogo: k, p_valor: p[k].valor }); delete p[k]; } catch (e) { if (!e.rede && !/segundos/.test(e.message)) delete p[k]; } } gravar('arcade-pendentes', p); },
    async placar(jogo, valor, tipo) {
      const j = jogador(); if (!j) { pendurar(jogo, valor, tipo); return aviso(L('Resultado guardado neste aparelho.', 'Score saved on this device.'), [L('Criar apelido e entrar no ranking', 'Pick a nickname and join the ranking'), '../../#jogador']); }
      try { const r = await rpc('enviar_placar', { p_codigo: j.codigo, p_jogo: jogo, p_valor: valor }); aviso(r.recorde ? L(`Novo recorde, ${j.apelido}! ${r.posicao}º lugar no ranking.`, `New record, ${j.apelido}! You are #${r.posicao} in the ranking.`) : L(`Seu recorde continua valendo: ${r.posicao}º lugar.`, `Your best still stands: #${r.posicao}.`)); }
      catch (e) { if (e.rede || /segundos/.test(e.message)) { pendurar(jogo, valor, tipo); aviso(L('Sem ranking agora. Seu resultado ficou guardado.', 'The ranking is down. Your score was saved.')); } else aviso(L(e.message, 'The ranking did not accept this score.')); }
    },
    salvar(jogo, dados) { const j = jogador(); if (!j) return; clearTimeout(A._t); const c = dados ? JSON.parse(JSON.stringify(dados)) : null; A._t = setTimeout(() => rpc('salvar_progresso', { p_codigo: j.codigo, p_jogo: jogo, p_dados: c }).catch(() => {}), dados ? 600 : 0); },
    progresso: jogo => { const j = jogador(); return j ? rpc('ler_progresso', { p_codigo: j.codigo, p_jogo: jogo }).catch(() => null) : Promise.resolve(null); }
  };
  window.Arcade = A;
})();
