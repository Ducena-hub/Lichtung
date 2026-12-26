(() => {
  const {host,page} = document.currentScript.dataset;
  // Test links are deliberately inert, including middle-click and "open in new tab".
  if (location.protocol === 'file:' || new URLSearchParams(location.search).has('lichtung-test')) {
    const english = document.documentElement.lang === 'en';
    const note = document.createElement('aside');
    note.setAttribute('role','status');
    note.style.cssText='position:sticky;top:0;z-index:9999;background:#fff2ba;color:#20342c;text-align:center;padding:12px';
    document.body.prepend(note);
    let mac=0, chrome=0;
    function show(){
      note.textContent=(english?'Test · simulated clicks only':'Test · nur simulierte Klicks')+' · Mac '+mac+' · Chrome '+chrome;
    }
    show();
    for(const a of document.querySelectorAll('a[href]')){
      const url = new URL(a.href);
      if (url.protocol==='file:' || (url.origin===location.origin && url.pathname.startsWith('/Lichtung/'))) {
        if (url.pathname !== location.pathname) url.searchParams.set('lichtung-test','1');
        a.href=url.href;
      } else {
        a.removeAttribute('href');
        if(!url.pathname.endsWith('.zip')) continue;
        a.setAttribute('role','button');
        a.tabIndex=0;
        a.style.cursor='pointer';
        const simulate=()=>{ if(url.pathname.includes('Lichtung-Chrome-')) chrome++; else mac++; show(); };
        a.addEventListener('click',simulate);
        a.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();simulate();}});
      }
    }
    return;
  }
  if (location.origin !== 'https://ducena-hub.github.io' || navigator.doNotTrack === '1' || navigator.globalPrivacyControl || navigator.webdriver) return;
  function count(path,event=false) {
    const query = new URLSearchParams({p:path});
    if (event) query.set('e','true');
    fetch('https://' + host + '/count?' + query, {
      mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true
    }).catch(()=>{});
  }
  count(page);
  document.querySelectorAll('a[href$=".zip"]').forEach(link => {
    const name = link.href.includes('Lichtung-Chrome-') ? 'download-chrome' : 'download-mac';
    link.addEventListener('click', () => count(name,true), {once:true});
  });
})();
