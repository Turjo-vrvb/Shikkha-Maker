const P=s=>[s+' ১ম পত্র',s+' ২য় পত্র'],BE=[...P('বাংলা'),...P('ইংরেজি')];
const pre=['বাংলা','ইংরেজি','গণিত','অঙ্কন','সাধারণ জ্ঞান'],c12=['বাংলা','ইংরেজি','গণিত'],
c35=['বাংলা','ইংরেজি','গণিত','বাংলাদেশ ও বিশ্বপরিচয়','প্রাথমিক বিজ্ঞান','ধর্ম ও নৈতিক শিক্ষা'],
c68=[...BE,'গণিত','বিজ্ঞান','বাংলাদেশ ও বিশ্বপরিচয়','ধর্ম ও নৈতিক শিক্ষা','তথ্য ও যোগাযোগ প্রযুক্তি','কৃষিশিক্ষা','শারীরিক শিক্ষা ও স্বাস্থ্য'],
c9={b:[...BE,'গণিত','ধর্ম ও নৈতিক শিক্ষা','তথ্য ও যোগাযোগ প্রযুক্তি'],'বিজ্ঞান':['পদার্থবিজ্ঞান','রসায়ন','জীববিজ্ঞান','উচ্চতর গণিত','বাংলাদেশ ও বিশ্বপরিচয়'],'মানবিক':['বিজ্ঞান','ইতিহাস ও বিশ্বসভ্যতা','ভূগোল ও পরিবেশ','পৌরনীতি ও নাগরিকতা','অর্থনীতি'],'ব্যবসায় শিক্ষা':['বিজ্ঞান','বাংলাদেশ ও বিশ্বপরিচয়','হিসাববিজ্ঞান','ব্যবসায় উদ্যোগ','ফিন্যান্স ও ব্যাংকিং']},
c11={b:[...BE,'তথ্য ও যোগাযোগ প্রযুক্তি'],'বিজ্ঞান':[...P('পদার্থবিজ্ঞান'),...P('রসায়ন'),...P('জীববিজ্ঞান'),...P('উচ্চতর গণিত')],'মানবিক':[...P('ইতিহাস'),...P('পৌরনীতি ও সুশাসন'),...P('অর্থনীতি'),...P('যুক্তিবিদ্যা')],'ব্যবসায় শিক্ষা':[...P('হিসাববিজ্ঞান'),...P('ব্যবসায় সংগঠন ও ব্যবস্থাপনা'),...P('ফিন্যান্স, ব্যাংকিং ও বিমা'),...P('উৎপাদন ব্যবস্থাপনা ও বিপণন')]};
const C={'প্লে':pre,'নার্সারি':pre,'কেজি':pre,'১ম শ্রেণি':c12,'২য় শ্রেণি':c12,'৩য় শ্রেণি':c35,'৪র্থ শ্রেণি':c35,'৫ম শ্রেণি':c35,'৬ষ্ঠ শ্রেণি':c68,'৭ম শ্রেণি':c68,'৮ম শ্রেণি':c68,'৯ম শ্রেণি':c9,'১০ম শ্রেণি':c9,'একাদশ শ্রেণি':c11,'দ্বাদশ শ্রেণি':c11};
const FONTS=[['হিন্দ শিলিগুড়ি','Hind Siliguri',400],['হিন্দ শিলিগুড়ি (মোটা)','Hind Siliguri',600],['নোটো সেরিফ বাংলা','Noto Serif Bengali',400],['নোটো সেরিফ বাংলা (মোটা)','Noto Serif Bengali',600],['নোটো সান্স বাংলা','Noto Sans Bengali',400],['নোটো সান্স বাংলা (মোটা)','Noto Sans Bengali',700],['তিরো বাংলা','Tiro Bangla',400],['অনেক বাংলা','Anek Bangla',400],['অনেক বাংলা (মোটা)','Anek Bangla',700],['বালু দা','Baloo Da 2',400],['আত্মা','Atma',400],['মিনা','Mina',400],['গালাদা (নকশাদার)','Galada',400]];
const $=id=>document.getElementById(id),bn=n=>String(n).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const GOV=[['02-21','শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস'],['03-26','স্বাধীনতা ও জাতীয় দিবস'],['04-14','বাংলা নববর্ষ'],['05-01','মে দিবস'],['12-16','বিজয় দিবস'],['12-25','বড়দিন']];
const def=()=>({font:0,sig:{c:{on:true,img:''},h:{on:true,img:''}},cls:'৬ষ্ঠ শ্রেণি',sel:[],data:{},hols:[],sat:false,logo:'',sn:'',sa:'',en:'বার্ষিক পরীক্ষা ২০২৬',t1:'সকাল ১০:০০ – দুপুর ১:০০',t2:'দুপুর ২:০০ – বিকাল ৫:০০',rules:'পরীক্ষা শুরুর ১৫ মিনিট আগে পরীক্ষার হলে উপস্থিত থাকতে হবে।\nপ্রবেশপত্র ছাড়া পরীক্ষায় অংশ নেওয়া যাবে না।\nমোবাইল ফোন নিয়ে পরীক্ষার হলে প্রবেশ নিষেধ।'});
let S=def();try{Object.assign(S,JSON.parse(localStorage.getItem('rm2')||'{}'))}catch(e){}
const store=()=>{try{localStorage.setItem('rm2',JSON.stringify(S))}catch(e){}};
const mk=(c,g)=>{const v=C[c];return(Array.isArray(v)?v:[...v.b,...v[g]]).map(n=>({n,d:'',on:true,s:'1',m:'',t:''}))};
const get=c=>S.data[c]||(S.data[c]={grp:'বিজ্ঞান',subs:mk(c,'বিজ্ঞান')}),cur=()=>get(S.cls);
const gl=c=>Array.isArray(C[c])?c:c+' ('+get(c).grp+')',SH=s=>s==2?'বিকাল':'সকাল';
const fd=d=>{const x=new Date(d+'T00:00');return[x.toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}),x.toLocaleDateString('bn-BD',{weekday:'long'})]};
$('fnt').innerHTML=FONTS.map((f,i)=>`<option value="${i}" style="font-family:'${f[1]}';font-weight:${f[2]}">${f[0]}</option>`).join('');
$('cls').innerHTML=Object.keys(C).map(k=>`<option>${k}</option>`).join('');
const SV=()=>{try{return JSON.parse(localStorage.getItem('rm-saves')||'{}')}catch(e){return{}}};
let drag=-1;
function ed(){
 $('cls').value=S.cls;$('grp').value=cur().grp;$('gw').hidden=Array.isArray(C[S.cls]);$('fnt').value=S.font;$('sat').checked=S.sat;$('rl').value=S.rules;
 $('soc').checked=S.sig.c.on;$('soh').checked=S.sig.h.on;['sn','sa','en','t1','t2'].forEach(k=>$(k).value=S[k]);
 $('sel').innerHTML=Object.keys(C).map(k=>`<label><input type="checkbox" value="${k}" ${S.sel.includes(k)?'checked':''}>${k}</label>`).join('');
 $('subs').innerHTML=cur().subs.map((s,i)=>`<div class="sr${i==drag?' dg':''}" data-r="${i}"><div class="row"><b class="hd2" data-h="${i}">☰</b><input type="checkbox" data-k="on" data-i="${i}" ${s.on?'checked':''}><span>${esc(s.n)}</span><input type="date" data-k="d" data-i="${i}" value="${s.d}"></div>
 <div class="row sm"><select data-k="s" data-i="${i}"><option value="1">সকাল</option><option value="2" ${s.s==2?'selected':''}>বিকাল</option></select><input data-k="m" data-i="${i}" placeholder="পূর্ণমান" value="${esc(s.m)}"><input data-k="t" data-i="${i}" placeholder="সময় (৩ ঘণ্টা)" value="${esc(s.t)}"></div></div>`).join('');
 S.hols.sort((a,b)=>a.d.localeCompare(b.d));
 $('hols').innerHTML=S.hols.map((h,i)=>`<div class="row"><span>${fd(h.d)[0]} — ${esc(h.r)}${h.g?' (সরকারি)':''}</span><button class="lt" data-x="${i}">মুছুন</button></div>`).join('');
 $('svl').innerHTML=Object.keys(SV()).map(k=>`<option>${esc(k)}</option>`).join('')||'<option value="">কিছু সেভ করা নেই</option>';
 sheet()}
function sheet(){
 const F=FONTS[S.font]||FONTS[0];$('sheet').style.cssText=`--sf:'${F[1]}';font-family:'${F[1]}',sans-serif;font-weight:${F[2]}`;
 let cl=Object.keys(C).filter(k=>S.sel.includes(k));if(!cl.length)cl=[S.cls];
 const all=cl.flatMap(c=>get(c).subs.filter(s=>s.on&&s.d).map(s=>({...s,c}))),ds=all.map(x=>x.d).sort(),lo=ds[0],hi=ds[ds.length-1];
 const hol=S.hols.filter(h=>!h.g||(lo&&h.d>=lo&&h.d<=hi)),two=all.some(x=>x.s==2),hM=all.some(x=>x.m),hT=all.some(x=>x.t);
 let tb;
 if(cl.length==1){let k=0;const n=1+two+hM+hT,R=[...all.map(x=>({d:x.d,x})),...hol.map(h=>({d:h.d,h}))].sort((a,b)=>a.d.localeCompare(b.d)||((a.x?a.x.s:0)-(b.x?b.x.s:0)));
  tb=`<tr><th>ক্রম</th><th>তারিখ</th><th>বার</th>${two?'<th>শিফট</th>':''}<th>বিষয়</th>${hM?'<th>পূর্ণমান</th>':''}${hT?'<th>সময়</th>':''}</tr>`+R.map(r=>{const[a,b]=fd(r.d),x=r.x;return r.h?`<tr class="h"><td>—</td><td>${a}</td><td>${b}</td><td colspan="${n}">ছুটি — ${esc(r.h.r)}</td></tr>`:`<tr><td>${bn(++k)}</td><td>${a}</td><td>${b}</td>${two?`<td>${SH(x.s)}</td>`:''}<td>${esc(x.n)}</td>${hM?`<td>${esc(x.m)}</td>`:''}${hT?`<td>${esc(x.t)}</td>`:''}</tr>`}).join('')}
 else{const D=[...new Set([...all.map(x=>x.d),...hol.map(h=>h.d)])].sort();
  tb=`<tr><th>তারিখ</th><th>বার</th>${cl.map(c=>`<th>${gl(c)}</th>`).join('')}</tr>`+D.map(d=>{const[a,b]=fd(d),h=hol.find(h=>h.d==d);return h?`<tr class="h"><td>${a}</td><td>${b}</td><td colspan="${cl.length}">ছুটি — ${esc(h.r)}</td></tr>`:`<tr><td>${a}</td><td>${b}</td>${cl.map(c=>`<td>${all.filter(x=>x.c==c&&x.d==d).sort((p,q)=>p.s-q.s).map(x=>esc(x.n)+(two?` <small>(${SH(x.s)})</small>`:'')+(x.m?` <small>[${esc(x.m)}]</small>`:'')).join('<br>')||'—'}</td>`).join('')}</tr>`}).join('')}
 const miss=cur().subs.filter(s=>s.on&&!s.d).length,rl=S.rules.split('\n').map(x=>x.trim()).filter(Boolean);
 $('sheet').innerHTML=`<div class="hd">${S.logo?`<img src="${S.logo}" alt="">`:''}<b>${esc(S.sn||'প্রতিষ্ঠানের নাম')}</b><div>${esc(S.sa||'ঠিকানা')}</div><div class="ex">${esc(S.en)} — পরীক্ষার রুটিন</div><div style="margin-top:6px">${cl.length==1?'শ্রেণি: '+gl(cl[0])+' | ':''}সময়: ${two?'সকাল '+esc(S.t1)+' | বিকাল '+esc(S.t2):esc(S.t1)}</div></div>
 <table>${all.length||hol.length?tb:'<tr><td>বাম পাশে বিষয়ের তারিখ দিন</td></tr>'}</table>${miss?`<p class="warn ed">${S.cls}: ${bn(miss)}টি বিষয়ের তারিখ এখনো দেওয়া হয়নি।</p>`:''}
 ${rl.length?`<div class="rl"><b>নির্দেশাবলী:</b><ol>${rl.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`:''}
 <div class="ft">${[['c','শ্রেণি শিক্ষক'],['h','প্রধান শিক্ষক']].filter(([k])=>S.sig[k].on).map(([k,t])=>`<span>${S.sig[k].img?`<img src="${S.sig[k].img}" alt="">`:''}<i>${t}</i></span>`).join('')}</div>`;store()}
$('cls').onchange=e=>{S.cls=e.target.value;ed()};$('grp').onchange=e=>{const g=cur();g.grp=e.target.value;g.subs=mk(S.cls,g.grp);ed()};
$('sel').onchange=e=>{S.sel=[...$('sel').querySelectorAll('input:checked')].map(i=>i.value);sheet()};
['sn','sa','en','t1','t2'].forEach(k=>$(k).oninput=e=>{S[k]=e.target.value;sheet()});$('rl').oninput=e=>{S.rules=e.target.value;sheet()};
$('fnt').onchange=e=>{S.font=+e.target.value;sheet()};$('sat').onchange=e=>{S.sat=e.target.checked;sheet()};
const img=(inp,fn)=>inp.onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{fn(r.result);sheet()};r.readAsDataURL(f)};
img($('lg'),v=>S.logo=v);['c','h'].forEach(k=>{$('so'+k).onchange=e=>{S.sig[k].on=e.target.checked;sheet()};img($('si'+k),v=>{S.sig[k].img=v;S.sig[k].on=true;$('so'+k).checked=true})});
$('subs').oninput=e=>{const t=e.target,k=t.dataset.k;if(!k)return;cur().subs[t.dataset.i][k]=k=='on'?t.checked:t.value;sheet()};
$('subs').addEventListener('pointerdown',e=>{const h=e.target.dataset.h;if(h!==undefined){drag=+h;e.preventDefault();ed()}});
addEventListener('pointermove',e=>{if(drag<0)return;const r=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-r]');if(!r)return;const j=+r.dataset.r;if(j==drag)return;const L=cur().subs,ds=L.map(s=>s.d);L.splice(j,0,L.splice(drag,1)[0]);L.forEach((s,k)=>s.d=ds[k]);drag=j;ed()});
addEventListener('pointerup',()=>{if(drag>=0){drag=-1;ed()}});
$('adds').onclick=()=>{const v=$('ns').value.trim();if(v){cur().subs.push({n:v,d:'',on:true,s:'1',m:'',t:''});$('ns').value='';ed()}};
$('addh').onclick=()=>{if($('hd').value){S.hols.push({d:$('hd').value,r:$('hr').value.trim()||'ছুটি'});$('hd').value=$('hr').value='';ed()}};
$('hols').onclick=e=>{const x=e.target.dataset.x;if(x!==undefined){S.hols.splice(x,1);ed()}};
$('gov').onclick=()=>{const y=($('st').value||cur().subs.find(s=>s.d)?.d||new Date().toISOString()).slice(0,4);GOV.forEach(([md,r])=>{const d=y+'-'+md;if(!S.hols.some(h=>h.d==d))S.hols.push({d,r,g:1})});ed()};
$('auto').onclick=()=>{if(!$('st').value)return $('st').focus();const off=new Set(S.hols.map(h=>h.d));let d=new Date($('st').value+'T00:00');const iso=()=>d.toLocaleDateString('en-CA');
 cur().subs.filter(s=>s.on).forEach(s=>{while(d.getDay()==5||(S.sat&&d.getDay()==6)||off.has(iso()))d.setDate(d.getDate()+1);s.d=iso();d.setDate(d.getDate()+1)});ed()};
$('svb').onclick=()=>{const n=$('svn').value.trim()||S.en,o=SV();o[n]=S;$('svn').value='';try{localStorage.setItem('rm-saves',JSON.stringify(o));msg2('“'+n+'” সেভ হয়েছে।')}catch(e){msg2('সেভ হয়নি, জায়গা কম থাকতে পারে।')}ed()};
$('svo').onclick=()=>{const o=SV()[$('svl').value];if(o){S=Object.assign(def(),JSON.parse(JSON.stringify(o)));$('svn').value=$('svl').value;ed()}};
$('svd').onclick=()=>{const o=SV();delete o[$('svl').value];try{localStorage.setItem('rm-saves',JSON.stringify(o))}catch(e){}ed()};
const msg2=t=>$('svn').placeholder=t;
const DL=(window.claude&&window.claude.use?window.claude.use('downloads'):Promise.resolve(null)).catch(()=>null),msg=t=>$('msg').textContent=t;
const CO={pixelRatio:4,backgroundColor:'#fff',filter:n=>!(n.classList&&n.classList.contains('ed'))},cap=()=>htmlToImage.toCanvas($('sheet'),CO).catch(()=>htmlToImage.toCanvas($('sheet'),{...CO,skipFonts:true}));
async function longImg(){msg('ছবি তৈরি হচ্ছে…');const c=await cap();$('out').innerHTML='';const i=new Image();i.src=c.toDataURL('image/jpeg',.95);i.alt='পরীক্ষার রুটিন';$('out').append(i);msg('ছবির ওপর আঙুল টিপে ধরে রাখুন, তারপর \u201cDownload image\u201d চাপুন।');i.scrollIntoView({block:'nearest'})}
document.querySelector('.dl').onclick=async e=>{const f=e.target.dataset.f;if(!f)return;return ExportKit.run(f);try{msg('ফাইল তৈরি হচ্ছে…');const c=await cap();let b;
 if(f=='pdf'){const p=new jspdf.jsPDF({unit:'mm',format:'a4'});p.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,210,Math.min(297,c.height*210/c.width));b=p.output('blob')}else b=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));
 const d=await DL;if(!d){const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download='routine-'+Date.now()+'.'+f;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg('ডাউনলোড হয়েছে।');return}
 await d.save({filename:'routine-'+Date.now()+'.'+f,data:b});msg('ডাউনলোড হয়েছে।')}catch(err){msg(err&&err.code=='declined'?'ডাউনলোড বাতিল হয়েছে।':'ডাউনলোড হয়নি, \u201cটিপে ধরে সেভের ছবি\u201d ব্যবহার করুন।')}};
$('lp').onclick=()=>ExportKit.run('lp');
ed();
