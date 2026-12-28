// Preview-only treatment for the mobile home directory. The same links and the
// same copy buttons stay in the document, including when the language changes.
(() => {
  const choice = new URLSearchParams(location.search).get('design') || 'new';
  const mode = ['a','b','c','new'].includes(choice) ? choice : 'old';
  if(mode !== 'new')document.documentElement.dataset.design = mode;
  const mobile = matchMedia('(max-width:560px)');

  // All glyphs use a 24 unit grid. A uses solid two-tone cutouts.
  const shapes = {
    clip: '<rect x="1.6" y="4" width="20.8" height="16" rx="4"/><path class="hole" d="M10 8.6q0-.75.7-.35l5 3.3q.64.45 0 .9l-5 3.3q-.7.4-.7-.35Z"/>',
    kit: '<path opacity=".58" d="M2 10h20v8.5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5Z"/><path fill-rule="evenodd" d="M7 7V5a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 1 17 5v2h3q2.5 0 2.5 2.5v3H1.5v-3Q1.5 7 4 7ZM9 7h6V5.3q0-.8-.8-.8H9.8q-.8 0-.8.8Z"/><path class="hole" d="M1.6 12h20.8v1.25H1.6zM5 11h3v4H5zm11 0h3v4h-3z"/>',
    pack: '<path d="m12 1.5 9.2 5.1-9.2 5-9.2-5z"/><path opacity=".54" d="m2 8 9.2 5v10L2 17.8Z"/><path opacity=".83" d="m22 8-9.2 5v10l9.2-5.2Z"/><path class="hole" d="m6.6 4.5 9.2 5.2 2.3-1.3-9.3-5.1zM16 11.25v4l2.2-1.2v-4z"/>',
    models: '<path opacity=".36" d="m12 10.5 10.7 6.1L12 22.7 1.3 16.6z"/><path opacity=".67" d="M12 6 22.7 12 12 18.1 1.3 12Z"/><path d="M11 1.9q1-.57 2 0l9.2 5.2q.7.4 0 .8L13 13.1q-1 .56-2 0L1.8 7.9q-.7-.4 0-.8Z"/>',
    prompts: '<path opacity=".5" d="M4 7.5v9Q4 20 7.5 20H17q0 2-2 2H5a3 3 0 0 1-3-3v-9q0-1.9 2-2.5Z"/><rect x="5.5" y="2" width="16.5" height="16.5" rx="3.5"/><path class="hole" d="M8.5 10.8q0-4 4-4.5v1.65q-1.65.35-1.75 2H12.5v3.5h-4zm6.25 0q0-4 4-4.5v1.65q-1.65.35-1.75 2h1.75v3.5h-4z"/>',
    agent: '<circle cx="12" cy="3.1" r="1.8"/><path d="M11.15 3h1.7v5h-1.7z"/><rect x="1" y="7" width="22" height="14" rx="6.5"/><rect class="hole" x="3.5" y="9.7" width="17" height="8.6" rx="4.2"/><rect x="8" y="12" width="2.1" height="4" rx="1"/><rect x="14" y="12" width="2.1" height="4" rx="1"/>'
  };
  // C is entirely stroke based. The container, nodes, layer stack and bot
  // differ in silhouette even if the colour is removed.
  const paths = {
    clip: 'M6 4.25h12q3.5 0 3.5 3.5v8.5q0 3.5-3.5 3.5H6q-3.5 0-3.5-3.5v-8.5q0-3.5 3.5-3.5ZM10.1 8.6l5.45 3.4-5.45 3.4Z',
    kit: 'M8 7V5.25q0-2 2-2h4q2 0 2 2V7M5.25 7h13.5q2.75 0 2.75 2.75V18q0 2.5-2.75 2.5H5.25Q2.5 20.5 2.5 18V9.75Q2.5 7 5.25 7ZM2.5 12.5h19M7.5 11.15v3.15m9-3.15v3.15',
    pack: 'M11 2.6q1-.55 2 0l7.15 3.9q.95.52.95 1.6v7.8q0 1.08-.95 1.6L13 21.4q-1 .55-2 0l-7.15-3.9q-.95-.52-.95-1.6V8.1q0-1.08.95-1.6ZM3.25 7.25l8.75 4.8 8.75-4.8M12 12v9.5M7.5 4.6l9 4.9v3.3',
    models: 'M2 7.6 12 2.5l10 5.1-10 5.1ZM2 12l10 5.1L22 12M2 16.4l10 5.1 10-5.1',
    prompts: 'M5.75 3.25h12.5q3 0 3 3V15q0 3-3 3h-8.5l-5.25 3v-3.25q-1.75-.5-1.75-2.75V6.25q0-3 3-3ZM7.6 9l2.45 2L7.6 13m5.4 0h3.5',
    agent: 'M12 3v3.5M9.75 2.75h4.5M8 6.5h8q5 0 5 5v4.25q0 5-5 5H8q-5 0-5-5V11.5q0-5 5-5ZM1.25 12v3m21.5-3v3M9 12.25V15m6-2.75V15'
  };
  function picture(k) {
    if (mode === 'b') return '<span class="print"></span>';
    const fill = mode === 'a';
    return '<svg viewBox="0 0 24 24" focusable="false" class="glyph" ' +
      (fill ? 'fill="currentColor">' + shapes[k] :
        'fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.75"><path d="' + paths[k] + '"/>') + '</svg>';
  }
  window.arrangeDriveIcons = () => {
    if (mode === 'old') return;
    document.querySelectorAll('#drives .drive').forEach(row => {
      const k = Object.keys(shapes).find(id => row.classList.contains(id));
      const box = row.querySelector('.openDrive i');
      if (!box || !k) return;
      box.innerHTML = mobile.matches && (mode !== 'new' || window.mobileEdition?.active()) ? picture(k) : window.studioMark(k);
    });
  };
  mobile.addEventListener('change', window.arrangeDriveIcons);
})();