/* Guardião de tela dos jogos: impede zoom acidental, desfaz o que escapar e mede a tela sem depender do zoom. */
(()=>{
const D=document,H=D.documentElement,V=window.visualViewport,no={passive:false,capture:true};
const s=D.createElement('div');s.setAttribute('aria-hidden','true');s.style.cssText='position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1';H.appendChild(s);
let w=0,h=0;const mede=()=>{w=s.offsetWidth||H.clientWidth;h=s.offsetHeight||H.clientHeight};mede();
for(const[k,f]of[['innerWidth',()=>w||H.clientWidth],['innerHeight',()=>h||H.clientHeight]])try{Object.defineProperty(window,k,{configurable:true,get:f,set(){}})}catch(e){}
const muda=()=>{const a=w,b=h;mede();if(a!=w||b!=h)dispatchEvent(new Event('resize'))};
addEventListener('resize',mede,true);window.ResizeObserver&&new ResizeObserver(muda).observe(s);addEventListener('orientationchange',()=>{for(const t of[80,350,900])setTimeout(muda,t)});
/* avisa os jogos quais dedos seguem na tela: solta direcional e botões que ficariam presos */
const avisa=e=>dispatchEvent(new CustomEvent('dedos',{detail:[...e.touches].map(t=>t.target)}));for(const n of['touchstart','touchend','touchcancel'])addEventListener(n,avisa,{passive:true});
const zoom=()=>V?V.scale:1;let dedos=0,ult=0,ux=0,uy=0,esp=0;
const para=e=>{if(e.cancelable)e.preventDefault()};
for(const g of['gesturestart','gesturechange','gestureend'])D.addEventListener(g,e=>{if(zoom()<1.02)para(e)},no);
D.addEventListener('touchstart',e=>{dedos=e.touches.length;if(dedos>1&&zoom()<1.02)para(e)},no);
D.addEventListener('touchmove',e=>{if(e.touches.length>1&&zoom()<1.02)para(e)},no);
D.addEventListener('dblclick',para,no);
D.addEventListener('touchend',e=>{dedos=e.touches.length;const t=e.changedTouches[0],n=performance.now();if(t&&n-ult<350&&Math.hypot(t.clientX-ux,t.clientY-uy)<45&&!(e.target.closest&&e.target.closest('input,textarea,select'))){para(e);const b=e.target.closest&&e.target.closest('button,a,[role=button]');if(b&&!b.disabled&&dedos==0)b.click()}ult=n;if(t){ux=t.clientX;uy=t.clientY}if(!dedos)volta()},no);
D.addEventListener('touchcancel',e=>{dedos=e.touches.length;if(!dedos)volta()},no);
/* se o zoom escapar, volta ao normal assim que os dedos saem da tela */
const m=()=>D.querySelector('meta[name=viewport]'),q=m(),FIT=q&&/viewport-fit=cover/.test(q.content)?',viewport-fit=cover':'',BASE='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no'+FIT;
const volta=()=>{clearTimeout(esp);esp=setTimeout(()=>{const a=D.activeElement;if(zoom()<1.02||dedos||a&&/^(INPUT|TEXTAREA)$/.test(a.tagName))return;if(!q)return;q.content='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1.01'+FIT;setTimeout(()=>{q.content=BASE;scrollTo(0,0)},300)},220)};
if(q)q.content=BASE;V&&V.addEventListener('resize',volta);
})();
