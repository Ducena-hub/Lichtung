// Fixed seed keeps the ridgelines and trees in place when resizing.
function drawForest(canvas){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const scale=Math.min(2,window.devicePixelRatio,3000/w);
  canvas.width=w*scale; canvas.height=h*scale;
  const g=canvas.getContext('2d');
  g.scale(scale,scale);
  let seed=73;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const mobile=w<=820;
  function gradient(top,bottom,a,b){
    const fill=g.createLinearGradient(0,top,0,bottom);
    fill.addColorStop(0,a);fill.addColorStop(1,b);
    return fill;
  }
  g.fillStyle=gradient(0,h*.84,'#ebf2ed','#fff5d8');
  g.fillRect(0,0,w,h);
  const x=w*(mobile?.18:.596),y=h*(mobile?.51:.43),radius=Math.min(81,w*.06);
  const glow=g.createRadialGradient(x,y,0,x,y,w*.4);
  glow.addColorStop(0,'#ffecb6');glow.addColorStop(1,'#fff7dd00');
  g.fillStyle=glow;g.fillRect(0,0,w,h);
  g.fillStyle='#fffae4';g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fill();
  function pine(x,y,height){
    const width=height*(.09+rand()*.1);
    g.moveTo(x,y-height);
    for(const side of [1,-1]){
      g.moveTo(x,y-height);
      for(let j=1;j<=16;j++){
        const d=j/16,branch=width*d*(.55+rand()*.6)*side;
        g.lineTo(x+branch,y-height*(1-d));
        g.lineTo(x+branch*.34,y-height*(1-d+.045));
      }
      g.lineTo(x,y);g.closePath();
    }
  }
  function ridge(points,a,b,tree,rough){
    const noise=Array.from({length:2048},rand);
    function elevation(px){
      const t=Math.max(0,Math.min(.99999,px/w))*(points.length-1);
      const n=Math.floor(t);
      let level=points[n]+(points[n+1]-points[n])*(t-n);
      for(let i=0;i<8;i++){
        const f=(px/w+1)*8*2**i, k=Math.floor(f);
        level+=rough*(noise[k%2048]*(1-f+k)+noise[(k+1)%2048]*(f-k)-.5)*.57**i;
      }
      return h*(mobile?.29+level*.71:level);
    }
    g.fillStyle=gradient(Math.min(...points)*h,h,a,b);
    g.beginPath();g.moveTo(0,h);
    for(let i=0;i<=w;i++)g.lineTo(i,elevation(i));
    g.lineTo(w,h);g.closePath();g.fill();
    if(!tree)return;
    g.beginPath();
    for(let i=-5;i<w+8;i+=.8+rand()*tree*.095){
      const size=tree*(.22+rand()**2*.95)*(mobile?.65:1);
      pine(i,elevation(i)+size*.14,size);
    }
    g.fill();
  }
  ridge([.64,.71,.75,.70,.65,.59,.53,.44,.47,.32,.38,.28,.34],'#bfcfc1','#f8efd3',0,.085);
  ridge([.67,.75,.79,.76,.72,.68,.59,.53,.59,.58,.51,.49,.38],'#9fb9ad','#fcf3dc',0,.062);
  ridge([.73,.78,.85,.82,.76,.71,.68,.64,.59,.65,.57,.51,.44],'#7fa293','#ebedd1',12,.044);
  ridge([.77,.85,.87,.88,.83,.76,.72,.70,.76,.72,.67,.59,.56],'#628b7b','#d3debc',28,.047);
  ridge([.84,.87,.92,.93,.9,.86,.81,.76,.8,.82,.76,.71,.6],'#456f63','#adc3a5',46,.04);
  ridge([.88,.94,.98,1,.95,.94,.9,.86,.85,.8,.76,.72,.7],'#2d5a50','#779788',72,.034);
  ridge([.92,.99,1.04,1.1,1.1,1.05,1.02,.97,.94,.94,.92,.87,.8],'#1b493e','#3d6555',100,.03);
  g.fillStyle='#163f36';g.beginPath();
  for(let i=0;i<35;i++){
    const d=rand()**2;
    pine(w-d*w*.21,h+9,(.1+.31*(1-d))*h*(.38+rand()*.62));
    pine(d*w*.13,h+10,(.07+.15*(1-d))*h*(.35+rand()*.65));
  }
  g.fill();
  const mist=g.createRadialGradient(w*.21,h*.45,0,w*.21,h*.45,w*.41);
  mist.addColorStop(0,'#fffcf2ee');mist.addColorStop(.55,'#fffcf2aa');mist.addColorStop(1,'#fffcf200');
  g.fillStyle=mist;g.fillRect(0,0,w,h);
  if(!mobile){
    g.fillStyle='#3d5a4d';
    for(const [u,v,size,angle] of [[.506,.34,13,.18],[.547,.28,10,-.3],[.568,.34,7,-.1],[.48,.29,6,.25]]){
      g.save();g.translate(w*u,h*v);g.rotate(angle);g.scale(size,size);
      g.beginPath();g.moveTo(-1,-.38);g.quadraticCurveTo(-.5,-.4,0,0);
      g.quadraticCurveTo(.4,-.54,1,-.5);g.quadraticCurveTo(.4,-.32,0,.24);
      g.quadraticCurveTo(-.48,-.22,-1,-.38);g.fill();g.restore();
    }
  }
  const grain=g.createImageData(160,160);
  for(let i=0;i<grain.data.length;i+=4)grain.data[i+3]=rand()*10;
  const tile=document.createElement('canvas');tile.width=tile.height=160;
  tile.getContext('2d').putImageData(grain,0,0);
  g.resetTransform();g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,canvas.width,canvas.height);
}
const forest=document.querySelector('canvas');
new ResizeObserver(()=>drawForest(forest)).observe(forest);
