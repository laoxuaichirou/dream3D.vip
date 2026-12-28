// The eight pictograms are local illustrations of features, not vendor trademarks.
// Reuse the same light source, dark cut edges and warm highlights across the set.
(() => {
  const shapes = {
    clip: '<path class="rear" d="M8 17 7 14q-.7-3 3-4l22-5q3-.7 4 2l2 8"/>'+
      '<path class="spark" d="m12 11 3.7 4 6-1.3-4-4.1zm13-3 4 4.2 6-1.3L31 7z"/>'+
      '<rect class="plane" x="4" y="14" width="39" height="28" rx="6"/>'+
      '<path class="shine" d="M5 31 30 15H11q-6 0-6 6z"/>'+
      '<path class="cut" d="M20 21q-1-.6-1 1v12q0 1.5 1 1l11-6q1.6-1 0-2z"/>',
    kit: '<path class="stroke" d="M17 14V9q0-3 3-3h8q3 0 3 3v5"/>'+
      '<rect class="rear" x="4" y="13" width="40" height="28" rx="6"/>'+
      '<path class="plane" d="M3 19q0-6 6-6h30q6 0 6 6v4q-21 9-42 0z"/>'+
      '<path class="shine" d="M4 22v-3q0-5 5-5h17L14 26z"/>'+
      '<rect class="cut" x="18.5" y="22" width="11" height="11" rx="3"/>'+
      '<rect class="spark" x="21" y="24" width="6" height="6.5" rx="1.6"/>',
    pack: '<path class="rear" d="m5 15 19-9 19 9v19L24 44 5 34z"/>'+
      '<path class="plane" d="M5 14 24 4l19 10-19 10z"/>'+
      '<path class="mid" d="m5 15 19 10v19L5 34z"/>'+
      '<path class="cut" d="m17.5 7.3 18.8 10.1V25l-4.7 2.5v-7.8L13 9.8z"/>'+
      '<path class="spark" d="m17.5 7.3 18.8 10.1-4.7 2.3L13 9.8z"/>'+
      '<path class="hair" d="m10 30 6 3"/>',
    models: '<path class="rear" d="M3 31 24 20 45 31 24 43z"/>'+
      '<path class="mid" d="M3 23 24 12 45 23 24 35z"/>'+
      '<path class="plane" d="M3 15 24 4 45 15 24 27z"/>'+
      '<path class="shine" d="M5 15 24 5l-4 18z"/>'+
      '<path class="cut" d="m17 15 7-4 7 4-7 4z"/>',
    prompts: '<g transform="rotate(7 26 25)"><rect class="rear" x="12" y="7" width="29" height="35" rx="4"/></g>'+
      '<path class="plane" d="M11 5h17l8 8v25q0 4-4 4H11q-4 0-4-4V9q0-4 4-4z"/>'+
      '<path class="cut" d="M27 5v6q0 3 3 3h6z"/>'+
      '<path class="cut" d="M14 29v-4q0-6 6-7v3q-3 .6-3 3h3v5zm10 0v-4q0-6 6-7v3q-3 .6-3 3h3v5z"/>'+
      '<path class="shine" d="M8 16v-6q0-4 4-4h13z"/>',
    agent: '<path class="stroke" d="M24 14V8M4 23v8m40-8v8"/>'+
      '<circle class="spark" cx="24" cy="6" r="3.4"/>'+
      '<rect class="plane" x="7" y="13" width="34" height="28" rx="10"/>'+
      '<rect class="cut" x="11" y="19" width="26" height="15" rx="7"/>'+
      '<path class="hair" d="M18.5 25v3m11-3v3"/>'+
      '<path class="shine" d="M9 21q2-7 9-7h11l-6 4h-5q-6 0-9 3"/>',
    rh: '<path class="stroke" d="M14 25h6q5 0 5-6v-4q0-5 5-5h4M19 25q6 0 6 6v2q0 5 5 5h4"/>'+
      '<rect class="plane" x="30.5" y="3.5" width="14" height="14" rx="4"/>'+
      '<rect class="rear" x="30.5" y="30.5" width="14" height="14" rx="4"/>'+
      '<rect class="plane" x="1.7" y="14.5" width="19.5" height="20" rx="6"/>'+
      '<circle class="cut" cx="11.3" cy="24.5" r="4.4"/><circle class="spark" cx="11.3" cy="24.5" r="2.2"/>'+
      '<path class="shine" d="M3 24v-4q0-4 6-4h5z"/>'+
      '<path class="hair" d="M35 37.5h5"/>',
    api: '<path class="rear" d="m2 23 12-13 5 4-9 10 9 10-5 4L2 25z"/>'+
      '<path class="mid" d="m46 23-12-13-5 4 9 10-9 10 5 4 12-13z"/>'+
      '<path class="plane" d="M24 6C26 17 27 20 36 24 27 28 26 31 24 42 22 31 21 28 12 24 21 20 22 17 24 6Z"/>'+
      '<path class="shine" d="M24 13Q22 21 14 24h10z"/>'+
      '<circle class="spark" cx="35" cy="6" r="2.6"/>'
  };
  let serial=0;
  window.studioMark = key => {
    const id='fold'+(++serial);
    // A file launch sets <base> to the shared site's asset location.
    const root=window.LOCAL_PREVIEW ? location.href.split('#')[0].replace(/"/g,'%22').replace(/&/g,'&amp;') : '';
    return '<svg aria-hidden="true" class="fold" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke-linejoin="round" stroke-linecap="round" style="--plane:url(&quot;'+root+'#'+id+'&quot;)">'+
    '<defs><linearGradient id="'+id+'" x1="15%" x2="80%" y1="0%" y2="100%">'+
    '<stop stop-color="var(--ice)"/><stop offset=".5" stop-color="var(--aqua)"/><stop offset="1" stop-color="var(--sea)"/></linearGradient></defs>'+
    shapes[key]+'</svg>';
  };
})();