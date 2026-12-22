const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  $('#links').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => toggleMenu(!$('#links').classList.contains('open'));
document.addEventListener('keydown', e => { if(e.key==='Escape') toggleMenu(false) });
document.querySelectorAll('a').forEach(a => a.onclick = () => toggleMenu(false));
const tr = (de,en) => document.documentElement.lang === 'en' ? en : de;
const presets = document.querySelectorAll('.presets button');
let duration=1500, remaining=duration, end=0, interval;
function render(){
  $('time').textContent=[Math.floor(remaining/60),remaining%60].map(n=>String(n).padStart(2,'0')).join(':');
  $('#progress').style.strokeDashoffset=100*(1-remaining/duration);
  $('#state').textContent=end?tr('Demo · ohne Sperren','Demo · no blocking'):!remaining?tr('Geschafft!','Done!'):remaining===duration?tr('Bereit zum Start','Ready to start'):tr('Pausiert','Paused');
  $('#go').innerHTML=end?'<span>Ⅱ</span>Pause':'<span>▶</span>'+(remaining===duration?tr('Fokus starten','Start focus'):remaining?tr('Fortsetzen','Resume'):tr('Neu starten','Restart'));
  $('#reset').hidden=!end && remaining===duration;
}
function stop(){
  clearInterval(interval);
  end=0;
}
function tick(){
  remaining=Math.max(0,Math.ceil((end-Date.now())/1000));
  if(!remaining) stop();
  render();
}
$('#go').onclick=()=>{
  if(end){ tick(); stop(); }
  else {
    if(!remaining) remaining=duration;
    end=Date.now()+remaining*1000;
    interval=setInterval(tick,1000);
  }
  render();
};
$('#reset').onclick=()=>{stop();remaining=duration;render()};
presets.forEach(button=>button.onclick=()=>{
  presets.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  duration=parseInt(button.textContent)*60;
  $('#reset').click();
});
