const $=s=>document.querySelector(s);
const db={get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){alert('Penyimpanan penuh / file terlalu besar.')}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const me=()=>db.get('me',null);
const P=[['index.html','🏠','Beranda'],['Idmodel.html','🧱','Id Model'],['Script.html','📜','Script'],['Rbxmorrbxl.html','📦','Rbxm'],['Komunitas.html','💬','Komunitas'],['Ai.html','🤖','AI']];
document.body.insertAdjacentHTML('beforeend','<nav>'+P.map(p=>`<a href="${p[0]}" class="${location.pathname.endsWith(p[0])||(p[0]=='index.html'&&location.pathname.endsWith('/'))?'on':''}"><span>${p[1]}</span>${p[2]}</a>`).join('')+'</nav>');
const head=(t,d)=>`<div class=ph><h1>${t}</h1><p>${d}</p></div><input class=sr id=sr placeholder="🔍 Cari...">`;
function filter(){const q=$('#sr').value.toLowerCase();document.querySelectorAll('.grid>.card').forEach(c=>c.style.display=c.dataset.s.includes(q)?'':'none')}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1500)}
function copy(t){const f=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove();toast('✅ Tersalin!')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast('✅ Tersalin!'),f):f()}
function dl(name,href){const a=document.createElement('a');a.href=href;a.download=name;a.click()}
function readFile(f,max,cb){if(f.size>max)return alert('Maksimal '+(max/1048576)+'MB');const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(f)}
function rating(key){const box=document.createElement('div');box.className='rate';
const draw=()=>{const L=db.get('r:'+key,[]),avg=L.length?(L.reduce((a,b)=>a+b.s,0)/L.length).toFixed(1):'-';
box.innerHTML=`<b class=st>★ ${avg}</b> <small>(${L.length} ulasan)</small><div class=cm>${L.map(r=>`<p><b>${esc(r.n)}</b> <span class=st>${'★'.repeat(r.s)}</span><br>${esc(r.c)}</p>`).join('')}</div><select>${[5,4,3,2,1].map(n=>`<option value=${n}>${'★'.repeat(n)}</option>`)}</select><input placeholder="Tulis komentar..."><button>Kirim</button>`;
box.querySelector('button').onclick=()=>{const c=box.querySelector('input').value.trim();if(!c)return;L.push({n:me()?me().name:'Tamu',s:+box.querySelector('select').value,c});db.set('r:'+key,L);draw()}};draw();return box}
function rbtn(card,key,row){const b=document.createElement('button');b.className='g';b.textContent='⭐ Rating';let r;b.onclick=()=>{if(r){r.remove();r=0}else{r=rating(key);card.append(r)}};row.append(b)}
