// Aviso "Instalar app": Android/Chrome instala com um toque; iPhone mostra os passos.
(() => {
  const KEY = 'nc-install-dismissed';
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) return;
  const ua = navigator.userAgent;
  const ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let dismissed = 0;
  try { dismissed = +localStorage.getItem(KEY) || 0; } catch (e) {}
  if (Date.now() - dismissed < 7 * 864e5) return; // volta a aparecer ao fim de 7 dias

  const css = document.createElement('style');
  css.textContent = `.inst{position:fixed;left:50%;transform:translate(-50%,20px);opacity:0;transition:.35s cubic-bezier(.2,.8,.2,1);z-index:60;
bottom:calc(env(safe-area-inset-bottom,0px) + 100px);width:min(400px,calc(100% - 28px));display:grid;grid-template-columns:48px 1fr auto;gap:12px;align-items:center;
padding:12px 12px 12px 14px;border-radius:20px;border:1px solid rgba(255,255,255,.14);background:rgba(20,13,36,.72);
-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);box-shadow:0 12px 40px rgba(0,0,0,.45)}
.inst.on{transform:translate(-50%,0);opacity:1}
.inst img{width:48px;height:48px;border-radius:12px}
.inst b{display:block;font-size:15px}.inst span{display:block;font-size:13px;color:var(--mut);line-height:1.35;margin-top:2px}
.inst .ib{height:38px;padding:0 14px;border-radius:12px;border:0;background:var(--pink);color:var(--on);font:800 13px inherit;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
.inst .ix{position:absolute;top:-8px;right:-8px;width:26px;height:26px;border-radius:13px;border:1px solid rgba(255,255,255,.18);background:#1d1430;color:var(--ink);font-size:14px;line-height:1;cursor:pointer}
.inst svg{vertical-align:-3px}`;
  document.head.append(css);

  const share = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-label="Partilhar"><path d="M12 15V3M7 8l5-5 5 5M5 12v8h14v-8"/></svg>';
  const box = document.createElement('div');
  box.className = 'inst'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Instalar Neon Coast');

  const show = (html) => {
    box.innerHTML = `<img src="icons/icon-192.png" alt="">${html}<button class="ix" type="button" aria-label="Fechar">✕</button>`;
    document.body.append(box);
    requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('on')));
    box.querySelector('.ix').onclick = () => { hide(); try { localStorage.setItem(KEY, Date.now()); } catch (e) {} };
  };
  const hide = () => { box.classList.remove('on'); setTimeout(() => box.remove(), 400); };

  if (ios) {
    const safari = !/CriOS|FxiOS|EdgiOS/.test(ua);
    setTimeout(() => show(`<div><b>Instalar a Neon Coast</b><span>${safari ? `Toca em ${share} Partilhar e depois em <b style="display:inline;font-size:13px">Adicionar ao ecrã principal</b>.` : `Toca em ${share} e escolhe <b style="display:inline;font-size:13px">Adicionar ao ecrã principal</b>.`}</span></div><span></span>`), 1500);
    return;
  }

  let deferred = null;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferred = e;
    show(`<div><b>Instalar a Neon Coast</b><span>Abre como app, com ícone no ecrã e sem barra do browser.</span></div><button class="ib" type="button">Instalar</button>`);
    box.querySelector('.ib').onclick = async () => {
      hide(); deferred.prompt();
      const r = await deferred.userChoice; deferred = null;
      if (r.outcome !== 'accepted') try { localStorage.setItem(KEY, Date.now()); } catch (e) {}
    };
  });
  addEventListener('appinstalled', hide);
})();
