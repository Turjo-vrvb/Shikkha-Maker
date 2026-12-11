/* সব মেকারের ডাউনলোড: PDF / JPG / JPEG সরাসরি, টিপে ধরে সেভের ছবি, আর আসল লেখার PDF (প্রিন্ট) */
(function(){
const me=document.currentScript,CFG={pages:me.dataset.pages||'.sheet',name:me.dataset.name||'file',print:me.dataset.print||''};
const SCALE=4,PX2MM=25.4/96;
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
async function libs(){
  if(!window.htmlToImage)await load('https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js');
  if(!window.jspdf)await load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');}
const st=document.createElement('style');st.textContent=`
.xk-btn{position:fixed;left:104px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;background:#a9772f;color:#fff;border:0;padding:9px 14px;border-radius:24px;font:600 15px 'Hind Siliguri',sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer}
.xk-menu{position:fixed;left:12px;bottom:calc(60px + env(safe-area-inset-bottom,0px));z-index:99999;background:#fff;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:8px;display:flex;flex-direction:column;gap:6px;min-width:230px}
.xk-menu button{border:1px solid #d9d3c4;background:#fff;color:#1b3a4b;border-radius:8px;padding:10px;font:600 15px 'Hind Siliguri',sans-serif;text-align:left;cursor:pointer}
.xk-ov{position:fixed;inset:0;z-index:100000;background:rgba(15,20,25,.93);overflow:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 14px 40px;color:#fff;font-family:'Hind Siliguri',sans-serif}
.xk-ov img{display:block;width:100%;max-width:800px;margin:12px auto;background:#fff;-webkit-touch-callout:default}
.xk-top{display:flex;justify-content:space-between;gap:10px;align-items:center;max-width:800px;margin:auto}
.xk-top button{background:#fff;color:#1b3a4b;border:0;border-radius:8px;padding:8px 14px;font:600 15px 'Hind Siliguri',sans-serif}
.xk-busy{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.55);color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font:600 18px 'Hind Siliguri',sans-serif;line-height:1.6}
.xk-cap .preview-page-content,.xk-cap .preview-page-scalebox,.xk-cap .a4-paper{transform:none!important}
@media print{.xk-btn,.xk-menu,.xk-ov,.xk-busy,.hm-btn{display:none!important}}`;document.head.append(st);
const pages=()=>{for(const sel of CFG.pages.split('||')){const p=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null||e.getClientRects().length);if(p.length)return p}return[]};
const busy=t=>{const b=document.createElement('div');b.className='xk-busy';b.textContent=t;document.body.append(b);return b};
const save=(blob,n)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8000)};
const stamp=()=>new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');
async function shot(el){
  document.documentElement.classList.add('xk-cap');const prev=el.style.transform;el.style.transform='none';
  try{await document.fonts.ready;const w=el.scrollWidth,h=el.scrollHeight;
    const c=await htmlToImage.toCanvas(el,{pixelRatio:SCALE,width:w,height:h,backgroundColor:'#ffffff',cacheBust:true,
      filter:n=>!(n.classList&&(n.classList.contains('no-print')||n.classList.contains('ed')||n.classList.contains('page-fit-warning')))});
    return{c,w,h}}
  finally{el.style.transform=prev;document.documentElement.classList.remove('xk-cap')}}
async function run(type){
  if(type=='print'){try{await document.fonts.ready}catch(e){}for(const s of CFG.print.split('||').filter(Boolean)){const el=document.querySelector(s);if(el&&el.getClientRects().length)return el.click()}return window.print()}
  const P=pages();if(!P.length)return alert('ডাউনলোড করার মতো কোনো পৃষ্ঠা পাওয়া যায়নি।');
  const b=busy('তৈরি হচ্ছে…');
  try{await libs();const name=CFG.name+'-'+stamp();let doc,ov;
    if(type=='lp'){ov=document.createElement('div');ov.className='xk-ov';ov.innerHTML='<div class="xk-top"><span>ছবিতে আঙুল টিপে ধরে রাখুন, তারপর “Download image” চাপুন।</span><button>বন্ধ</button></div>';ov.querySelector('button').onclick=()=>ov.remove()}
    for(let i=0;i<P.length;i++){
      b.textContent=`তৈরি হচ্ছে… পৃষ্ঠা ${i+1}/${P.length}`;const{c,w,h}=await shot(P[i]);
      if(type=='pdf'){const W=w*PX2MM,H=h*PX2MM,o=W>H?'l':'p';
        if(!doc)doc=new jspdf.jsPDF({unit:'mm',format:[W,H],orientation:o,compress:true});else doc.addPage([W,H],o);
        doc.addImage(c.toDataURL('image/jpeg',0.95),'JPEG',0,0,W,H,undefined,'FAST')}
      else if(type=='lp'){const im=new Image();im.src=c.toDataURL('image/jpeg',0.95);im.alt='পৃষ্ঠা '+(i+1);ov.append(im)}
      else{const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',0.95));save(bl,name+(P.length>1?'-'+(i+1):'')+'.'+type);await new Promise(r=>setTimeout(r,400))}
      c.width=c.height=0}
    if(doc)save(doc.output('blob'),name+'.pdf');if(ov)document.body.append(ov);
  }catch(e){console.error(e);alert('তৈরি করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।')}finally{b.remove()}}
window.ExportKit={run};
if(me.dataset.button!=='off'){
  const btn=document.createElement('button');btn.className='xk-btn';btn.textContent='⬇ ডাউনলোড';let menu=null;
  btn.onclick=()=>{if(menu){menu.remove();menu=null;return}menu=document.createElement('div');menu.className='xk-menu';
    menu.innerHTML='<button data-t="pdf">📄 PDF</button><button data-t="jpg">🖼️ JPG</button><button data-t="jpeg">🖼️ JPEG</button><button data-t="lp">👆 টিপে ধরে সেভের ছবি</button><button data-t="print">🖨️ আসল লেখার PDF (প্রিন্ট)</button>';
    menu.onclick=e=>{const t=e.target.dataset.t;if(!t)return;menu.remove();menu=null;run(t)};document.body.append(menu)};
  (document.body?Promise.resolve():new Promise(r=>addEventListener('DOMContentLoaded',r))).then(()=>document.body.append(btn));}
})();
