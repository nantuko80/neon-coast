// Sincronização do progresso entre aparelhos via Supabase (login por link no email).

const cfg = window.NC_CONFIG || {};
const chips = () => document.querySelectorAll('[data-sync]');
const mark = (txt, on) => chips().forEach(c => { c.textContent = txt; c.classList.toggle('on', !!on); });
const waitNC = () => new Promise(r => { const t = () => window.NC ? r(window.NC) : setTimeout(t, 50); t(); });

// diálogo de conta
const dlg = document.createElement('dialog');
dlg.className = 'syncdlg';
dlg.innerHTML = `<form method="dialog" class="sd">
  <h3 class="d">Sincronizar</h3>
  <div id="sdBody"></div>
  <button class="btn b2" value="close">Fechar</button></form>`;
const css = document.createElement('style');
css.textContent = `.syncdlg{border:1px solid var(--line2);border-radius:20px;background:var(--s1,#140d24);color:var(--ink);padding:0;width:min(360px,calc(100% - 32px))}
.syncdlg::backdrop{background:rgba(5,3,10,.7);backdrop-filter:blur(6px)}
.sd{display:flex;flex-direction:column;gap:12px;padding:20px}.sd h3{font-size:26px;margin:0}
.sd p{margin:0;color:var(--mut);font-size:14px;line-height:1.45}
.sd input{height:46px;border-radius:12px;border:1px solid var(--line2);background:var(--s2);color:var(--ink);padding:0 14px;font:500 16px inherit}`;
document.head.append(css); document.body.append(dlg);
const body = () => dlg.querySelector('#sdBody');
document.addEventListener('click', e => { if (e.target.closest('[data-sync]')) { renderDlg(); dlg.showModal(); } });

let sb = null, session = null;
function renderDlg() {
  if (!sb) { body().innerHTML = `<p>A sincronização não está configurada. Preenche <b>config.js</b> com o URL e a chave anon do Supabase. Até lá, o progresso fica guardado neste aparelho.</p>`; return; }
  if (session) {
    body().innerHTML = `<p>Sessão iniciada como <b>${session.user.email}</b>. O progresso sincroniza sozinho em todos os aparelhos onde entrares com este email.</p><button type="button" class="btn b2" id="sdOut">Terminar sessão</button>`;
    body().querySelector('#sdOut').onclick = async () => { await sb.auth.signOut(); dlg.close(); };
    return;
  }
  body().innerHTML = `<p>Escreve o teu email. Recebes um link para entrar; abre-o em cada aparelho que quiseres sincronizar.</p>
    <input type="email" id="sdEmail" placeholder="email@exemplo.pt" autocomplete="email" required>
    <button type="button" class="btn b1" id="sdSend">Enviar link</button><p id="sdMsg"></p>`;
  body().querySelector('#sdSend').onclick = async () => {
    const email = body().querySelector('#sdEmail').value.trim(), msg = body().querySelector('#sdMsg');
    if (!email) return;
    msg.textContent = 'A enviar…';
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
    msg.textContent = error ? 'Não foi possível enviar: ' + error.message : 'Link enviado. Vê o teu email.';
  };
}

(async () => {
  const NC = await waitNC();
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return;
  let createClient;
  try { ({ createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm')); }
  catch (e) { mark('Sem ligação', false); return; }
  sb = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { flowType: 'pkce', persistSession: true, detectSessionInUrl: true } });
  let channel = null, timer = null, uid = null;

  const push = async () => {
    if (!uid) return;
    const st = JSON.parse(JSON.stringify(NC.st));
    const { error } = await sb.from('progresso').upsert({ user_id: uid, data: st, t: st.t || 0, updated_at: new Date().toISOString() });
    mark(error ? 'Erro a sincronizar' : 'Sincronizado', !error);
  };

  async function start(s) {
    session = s; uid = s.user.id;
    mark('A sincronizar…', false);
    const { data: row, error } = await sb.from('progresso').select('data,t').eq('user_id', uid).maybeSingle();
    if (error) { mark('Erro a sincronizar', false); return; }
    if (row && (row.t || 0) > (NC.st.t || 0)) { NC.adopt(row.data); mark('Sincronizado', true); }
    else await push();
    NC.onPush(() => { clearTimeout(timer); timer = setTimeout(push, 1200); });
    channel = sb.channel('progresso-' + uid)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'progresso', filter: 'user_id=eq.' + uid },
        p => { const n = p.new; if (n && (n.t || 0) > (NC.st.t || 0)) NC.adopt(n.data); })
      .subscribe();
  }
  function stop() {
    session = null; uid = null; NC.onPush(() => {});
    if (channel) { sb.removeChannel(channel); channel = null; }
    mark('Só neste aparelho', false);
  }

  sb.auth.onAuthStateChange((ev, s) => {
    if (s && s.user.id !== uid) start(s);
    else if (!s && uid) stop();
  });
  if (location.search.includes('code=')) setTimeout(() => history.replaceState(null, '', location.pathname + location.hash), 1500);
})();
