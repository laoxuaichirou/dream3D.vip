// Invite codes are independent of the adjacent signup and URL-sharing controls.
(() => {
  'use strict';
  const strings = JSON.parse(document.querySelector('#rh-words').textContent);
  const root = document.documentElement;
  const say = key => strings[key][lang];
  let lang = 0;
  function localize() {
    let pref = root.lang;
    if (document.getElementById('rh-words').hasAttribute('data-standalone')) {
      try { pref = localStorage.getItem('gary-lang') || pref; } catch {}
    }
    lang = Math.max(0, ['zh','en','ja','ko','ru'].indexOf(pref.split('-')[0]));
    for (const n of document.querySelectorAll('[data-rh-t]')) {
      const text = say(n.dataset.rhT);
      if (text !== n.textContent) n.textContent = text;
    }
    for (const b of document.querySelectorAll('button[data-rh-code]')) {
      b.title = say('copy') + ' · ' + say(b.dataset.rhSite) + ' ' + b.dataset.rhCode;
      b.setAttribute('aria-label', b.title);
    }
    for (const b of document.querySelectorAll('button[data-rh-url]')) {
      b.setAttribute('aria-label', say('copyLink') + ' · RunningHub ' + say(b.dataset.rhSite));
    }
  }
  localize();
  window.addEventListener('pageshow', localize);
  window.addEventListener('storage', e => { if (e.key === 'gary-lang') localize(); });
  new MutationObserver(localize).observe(root, {attributes:true, attributeFilter:['lang']});
  const grid = document.querySelector('.partnerGrid');
  if (grid) new MutationObserver(localize).observe(grid, {childList:true});

  const status = document.createElement('div');
  status.className = 'rh-notice';
  status.translate = false;
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  document.body.append(status);
  let timer, active, request = 0;
  function manual(code, message) {
    const dialog = document.createElement('dialog');
    dialog.className = 'rh-manual';
    dialog.translate = false;
    const label = document.createElement('label');
    label.textContent = say(message);
    const link = message === 'manualLink';
    const field = document.createElement(link ? 'textarea' : 'input');
    if (link) { field.rows = 3; field.spellcheck = false; }
    field.dir = 'ltr';
    field.readOnly = true;
    field.value = code;
    field.addEventListener('click', () => field.select());
    label.append(field);
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = say('close');
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove(), {once:true});
    dialog.append(label, close);
    dialog.setAttribute('aria-label', say(message));
    document.body.append(dialog);
    if (typeof dialog.showModal !== 'function') {
      dialog.remove();
      window.prompt(say(message), code);
      return;
    }
    dialog.showModal();
    field.focus();
    field.select();
  }
  async function copy(code) {
    try {
      await navigator.clipboard.writeText(code);
      return true;
    } catch {
      const temp = document.createElement('textarea');
      temp.value = code;
      temp.readOnly = true;
      temp.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px';
      const previous = document.activeElement;
      document.body.append(temp);
      try {
        temp.focus({preventScroll:true});
        temp.select();
        temp.setSelectionRange(0, code.length);
        if (document.activeElement !== temp || temp.selectionStart !== 0 || temp.selectionEnd !== code.length) return false;
        return document.execCommand('copy') === true;
      } catch { return false; }
      finally { temp.remove(); previous?.focus({preventScroll:true}); }
    }
  }
  document.addEventListener('click', async e => {
    const button = e.target.closest('button[data-rh-code],button[data-rh-url]');
    if (!button) return;
    const link = button.hasAttribute('data-rh-url'), site = button.dataset.rhSite;
    const code = link ? (button.dataset.rhUrl || button.parentElement.querySelector('code').textContent) : button.dataset.rhCode;
    const ticket = ++request;
    clearTimeout(timer);
    if (active) delete active.dataset.result;
    active = button;
    status.textContent = '';
    const ok = await copy(code);
    if (request !== ticket || !button.isConnected) return;
    button.dataset.result = ok ? 'ok' : 'manual';
    if (!ok) { manual(code, link ? 'manualLink' : 'manual'); return; }
    status.textContent = say(site) + ' · ' + (link ? say('linkDone') : say('ok') + '  ' + code);
    timer = setTimeout(() => {
      status.textContent = '';
      delete button.dataset.result;
    }, 2400);
  });
})();
