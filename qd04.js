/* Xem bảng quy định TQM.QĐ04-00 (15 trang ảnh scan) */
(function(){
const N=15,PAGES=Array.from({length:N},(_,i)=>`qd04/qd04-${String(i+1).padStart(2,'0')}.webp`);
const JUMP=[['Đầu',1],['A. Thép',4],['B. Đồng',6],['C. Nhôm',11]];
const ZOOM=[100,150,200,300];
let z=0,built=false,open=false;
const ov=document.createElement('div');ov.className='qv';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Bảng quy định QĐ04');
ov.innerHTML=`<div class="qv-bar"><div class="qv-t"><b>TQM.QĐ04-00</b><span>Tiêu chuẩn dung sai kích thước vật liệu đầu vào</span></div>
<div class="qv-z"><button type="button" data-z="-1" aria-label="Thu nhỏ">−</button><span id="qvZ">100%</span><button type="button" data-z="1" aria-label="Phóng to">+</button></div>
<button type="button" class="qv-x" aria-label="Đóng">✕</button></div>
<div class="qv-j">${JUMP.map(([t,p])=>`<button type="button" data-p="${p}">${t} <small>tr.${p}</small></button>`).join('')}</div>
<div class="qv-s" tabindex="-1"><div class="qv-pages"></div></div>`;
document.body.appendChild(ov);
const sc=ov.querySelector('.qv-s'),pg=ov.querySelector('.qv-pages'),zl=ov.querySelector('#qvZ');
function build(){if(built)return;built=true;
 pg.innerHTML=PAGES.map((s,i)=>`<figure id="qvp${i+1}"><img src="${s}" alt="QĐ04 trang ${i+1}/${N}" width="1654" height="2340" loading="${i<2?'eager':'lazy'}" decoding="async"><figcaption>Trang ${i+1}/${N}</figcaption></figure>`).join('')}
function setZ(v){const cur=sc.scrollTop/Math.max(1,sc.scrollHeight);z=Math.max(0,Math.min(ZOOM.length-1,v));pg.style.width=ZOOM[z]+'%';pg.style.maxWidth=z?'none':'';zl.textContent=ZOOM[z]+'%';sc.scrollTop=cur*sc.scrollHeight}
function show(push){build();ov.hidden=false;open=true;document.documentElement.classList.add('qv-on');sc.focus({preventScroll:true});if(push!==false)try{history.pushState({qv:1},'')}catch(e){}}
function hide(fromPop){if(!open)return;ov.hidden=true;open=false;document.documentElement.classList.remove('qv-on');if(!fromPop&&history.state&&history.state.qv)try{history.back()}catch(e){}}
ov.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('qv-x'))return hide();
 if(b.dataset.z)return setZ(z+ +b.dataset.z);
 if(b.dataset.p){const f=ov.querySelector('#qvp'+b.dataset.p);if(f)sc.scrollTo({top:f.offsetTop-6,behavior:'smooth'})}});
document.addEventListener('keydown',e=>{if(open&&e.key==='Escape')hide()});
addEventListener('popstate',()=>{if(open)hide(true)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.qd04-btn');if(b){e.preventDefault();show()}});
window.openQD04=show;
})();
