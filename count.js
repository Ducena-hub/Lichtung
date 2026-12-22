(() => {
  const {host,page} = document.currentScript.dataset;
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
