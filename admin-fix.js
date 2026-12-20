/* Bingsu Lover Admin Fix — Logo + optional tab login.
   Compatible with the admin-logo.html POS version (Dec 16).
   Load near the end of admin.html, AFTER api.js, finance.js and existing scripts.
   No credentials embedded. No writes to the backend except existing POS actions.
*/
(() => {
  'use strict';
  const fallbackLogo = 'data:image/png;base64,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';
  const primaryLogo = new URL('assets/logo.png', document.baseURI).href;
  const SESSION_KEY = 'bingsu.admin.tab.v1:' + location.pathname;
  const SESSION_MS = 8 * 60 * 60 * 1000;
  const get = id => document.getElementById(id);
  function forget() { try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {} }
  function restore() {
    try {
      const v = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      if (v && typeof v.key === 'string' && v.key && Number.isFinite(v.until) && v.until > Date.now()) return v;
    } catch (_) {}
    forget(); return null;
  }
  function save(key, until) {
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({key, until})); return true; }
    catch (_) { return false; }
  }
  function fallbackImage(img) {
    if (img.dataset.blLogoBound) return;
    img.dataset.blLogoBound = '1';
    const onError = () => { if (img.src !== fallbackLogo) img.src = fallbackLogo; };
    img.addEventListener('error', onError, {once:true});
    if (!img.getAttribute('src') || (img.complete && !img.naturalWidth)) onError();
  }
  function installLogos() {
    const logos = document.querySelectorAll('main>header .shop-header-logo, #login .shop-login-logo, .shop-brandmark img, main>header img[alt="Bingsu Lover"], main>header img[src*="logo"], #login img[src*="logo"]');
    logos.forEach(fallbackImage);
    if (!document.querySelector('main>header .shop-header-logo, main>header img[src*="logo"], main>header img[alt="Bingsu Lover"]')) {
      const header = document.querySelector('main>header');
      if (header) { const image = document.createElement('img'); image.className = 'shop-header-logo'; image.alt = 'Bingsu Lover'; image.src = primaryLogo; fallbackImage(image); header.prepend(image); }
    }
    const style = document.createElement('style');
    style.textContent = 'html:root body:has(#app) main>header img.shop-header-logo{display:block!important;width:64px!important;height:64px!important;max-width:64px!important;max-height:64px!important;object-fit:contain!important;object-position:center!important;opacity:1!important;visibility:visible!important;background:#fff!important;border-radius:14px!important;padding:4px!important;position:relative!important;z-index:2!important;flex-shrink:0!important;box-sizing:border-box!important}#login img.shop-login-logo{display:block!important;width:96px!important;height:96px!important;object-fit:contain!important;margin:0 auto 14px!important;background:#fff!important;border-radius:16px!important;opacity:1!important;visibility:visible!important}.shop-brandmark img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important;opacity:1!important;visibility:visible!important}';
    document.head.append(style);
    // Use the exact same local/embedded logo on printed receipts.
    if (typeof loadReceiptLogo === 'function') loadReceiptLogo = async function() {
      for (const src of [primaryLogo, fallbackLogo]) {
        const img = new Image();
        const ok = await new Promise(resolve => {
          const timer = setTimeout(() => resolve(false), 1800);
          const done = v => { clearTimeout(timer); resolve(v); };
          img.onload = () => done(!!img.naturalWidth); img.onerror = () => done(false); img.src = src;
        });
        if (ok) return img;
      }
      return null;
    };
    if (typeof appendPrintLogo === 'function') appendPrintLogo = function(d) {
      const img = d.createElement('img');
      const good = Array.from(document.querySelectorAll('.shop-header-logo,.shop-login-logo,.shop-brandmark img')).find(x => x.complete && x.naturalWidth > 0);
      img.src = good ? good.currentSrc || good.src : fallbackLogo;
      img.alt = 'Bingsu Lover'; img.style.cssText = 'display:block;width:90px;height:90px;object-fit:contain;margin:0 auto 12px';
      d.body.appendChild(img); return img;
    };
  }
  function installSession() {
    const login = get('login'), form = get('loginForm'), input = get('key'), app = get('app'), msg = get('msg');
    if (!login || !form || !input || !app || !msg || typeof load !== 'function' || typeof token === 'undefined' ||
        typeof pendingStatus === 'undefined' || typeof loadEpoch === 'undefined' || typeof loading === 'undefined' || typeof guardActive === 'undefined' ||
        typeof data === 'undefined' || typeof formOpen === 'undefined' || typeof known === 'undefined' ||
        typeof refreshSilent !== 'function' || typeof show !== 'function') {
      console.warn('Bingsu: incompatible admin login version. Logo patch still installed.'); return;
    }
    input.autocomplete = 'current-password';
    const label = document.createElement('label');
    label.style.cssText = 'display:flex;align-items:center;gap:8px;line-height:1.5;margin:10px 0;font-size:13px';
    const check = document.createElement('input'); check.type = 'checkbox'; check.id = 'blRememberTab';
    check.style.cssText = 'width:auto!important;flex:none;margin:0';
    label.append(check, document.createTextNode('จำการเข้าสู่ระบบในแท็บนี้ (สูงสุด 8 ชั่วโมง)'));
    const hint = document.createElement('small');
    hint.textContent = 'ใช้เฉพาะเครื่องประจำร้าน รหัส Admin จะถูกเก็บในแท็บชั่วคราวและลบเมื่อออกจากระบบ ไม่ควรเปิดบนเครื่องสาธารณะ';
    hint.style.cssText = 'display:block;margin:4px 0 12px;line-height:1.6';
    const submit = form.querySelector('button');
    submit.before(label, hint);
    let saved = restore(), deadline = saved?.until || 0;
    check.checked = !!saved;
    check.addEventListener('change', () => { if (!check.checked) { forget(); deadline = 0; } });
    function resetAuth() {
      forget(); saved = null; deadline = 0; token = ''; data = null; known = null;
      formOpen = false; login.hidden = false; app.hidden = true; input.value = ''; check.checked = false;
      const view = get('view'); if (view) view.replaceChildren();
    }
    // Keep the existing function binding: the original 15-second timer and the
    // other POS actions still call load(). Separate API auth failures from UI errors.
    load = async function(auto = false) {
      if (guardActive || loading || pendingStatus.size || busy ||
          auto && (formOpen || document.activeElement?.matches('#view input,#view select,#view textarea'))) return;
      if (deadline && deadline <= Date.now()) { resetAuth(); msg.textContent = 'หมดเวลาจดจำการเข้าสู่ระบบ กรุณาเข้าสู่ระบบอีกครั้ง'; return; }
      const key = token || input.value;
      if (!key) return;
      loading = true;
      const epoch = loadEpoch;
      let next;
      try {
        next = await rpc('adminData', key);
      } catch (e) {
        if (epoch === loadEpoch) {
          const m = String(e?.message || e);
          if (/unauthorized|^HTTP\s+(401|403)\b/i.test(m)) {
            resetAuth(); msg.textContent = 'รหัส Admin ไม่ถูกต้องหรือหมดสิทธิ์ กรุณาเข้าสู่ระบบใหม่';
          } else {
            msg.textContent = 'เชื่อมต่อไม่สำเร็จ ระบบจะลองใหม่อัตโนมัติ: ' + m;
            // Retain a previously verified token on temporary network failure;
            // never authenticate a new password until the API has accepted it.
            if (!token) msg.textContent = 'เชื่อมต่อไม่สำเร็จ กรุณาลองอีกครั้ง: ' + m;
          }
        }
        loading = false; return;
      }
      try {
        if (epoch !== loadEpoch || pendingStatus.size) return;
        if (!next || !Array.isArray(next.orders) || !Array.isArray(next.menu)) throw Error('ข้อมูล API ไม่ครบ');
        token = key;
        if (check.checked) {
          if (!deadline) deadline = Date.now() + SESSION_MS;
          if (!save(key, deadline)) {
            check.checked = false; deadline = 0;
            msg.textContent = 'เบราว์เซอร์ไม่อนุญาตให้จดจำการเข้าสู่ระบบ';
          }
        } else { forget(); deadline = 0; }
        const ids = new Set(next.orders.map(r => r[0]));
        if (known && next.orders.some(r => r[6] === 'NEW' && !known.has(r[0]))) beep();
        known = ids;
        const wasReady = !!data, changed = !data || JSON.stringify(data) !== JSON.stringify(next);
        data = next; login.hidden = true; app.hidden = false; input.value = '';
        msg.textContent = '';
        const updated = get('updated'); if (updated) updated.textContent = 'อัปเดต ' + new Date().toLocaleTimeString('th-TH');
        if (!formOpen) {
          if (auto && wasReady) refreshSilent(changed); else show(tab);
        }
      } catch (e) { msg.textContent = 'แสดงข้อมูลไม่สำเร็จ: ' + String(e?.message || e); }
      finally { loading = false; }
    };
    form.onsubmit = e => {
      e.preventDefault();
      if (typeof rpc !== 'function') { msg.textContent = 'ไม่พบ api.js หรือฟังก์ชัน rpc'; return; }
      // Manual submission must use the user-entered value, not a stale saved key.
      if (!input.value) return;
      if (loading) return;
      forget(); deadline = 0; token = ''; load();
    };
    // Override only the real logout button, not other reload/return buttons.
    const logout = Array.from(app.querySelectorAll('button')).find(b => b.textContent.trim() === 'ออกจากระบบ');
    if (logout) {
      logout.removeAttribute('onclick');
      logout.addEventListener('click', () => {
        if (guardActive || busy || pendingStatus.size) { msg.textContent = 'กรุณารอการบันทึกให้เสร็จก่อนออกจากระบบ'; return; }
        loadEpoch++; resetAuth(); location.reload();
      });
    }
    if (saved) { token = saved.key; msg.textContent = 'กำลังตรวจสอบการเข้าสู่ระบบเดิม…'; load(); }
  }
  function init() { installLogos(); installSession(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
