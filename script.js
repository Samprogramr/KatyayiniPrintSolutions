const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('navMenu');

toggle.onclick=()=>nav.style.display=nav.style.display==='flex'?'none':'flex';

document.querySelectorAll('.lightbox').forEach(img=>{
 img.onclick=()=>{
  const overlay=document.createElement('div');
  overlay.style.position='fixed';
  overlay.style.top=0;
  overlay.style.left=0;
  overlay.style.width='100%';
  overlay.style.height='100%';
  overlay.style.background='rgba(0,0,0,0.8)';
  overlay.innerHTML=`<img src="${img.src}" style="max-width:90%;display:block;margin:5% auto;">`;
  overlay.onclick=()=>overlay.remove();
  document.body.appendChild(overlay);
 };
});

