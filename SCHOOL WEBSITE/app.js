/* ======================================================
   DSCM ALUMNI – app.js
   Dark Nostalgic Emotional Theme
   Full admin control + match modes
   ====================================================== */

// ====== DATA ======
const DEF = {
  students:[
    {id:1,name:"Aarav Sharma",nick:"Ace",gender:"male",quote:"Dream big, work hard.",img:"",visible:true},
    {id:2,name:"Priya Patel",nick:"Princess",gender:"female",quote:"Be the change you wish to see.",img:"",visible:true},
    {id:3,name:"Rohan Mehta",nick:"Rocky",gender:"male",quote:"Life is a journey, not a destination.",img:"",visible:true},
    {id:4,name:"Ananya Singh",nick:"Anu",gender:"female",quote:"Spread kindness everywhere.",img:"",visible:true},
    {id:5,name:"Vikram Joshi",nick:"Vicky",gender:"male",quote:"Stay hungry, stay foolish.",img:"",visible:true},
    {id:6,name:"Sneha Reddy",nick:"Sonu",gender:"female",quote:"Believe in yourself.",img:"",visible:true},
    {id:7,name:"Arjun Kumar",nick:"AJ",gender:"male",quote:"Impossible is nothing.",img:"",visible:true},
    {id:8,name:"Kavya Nair",nick:"Kavi",gender:"female",quote:"Live, laugh, love.",img:"",visible:true},
    {id:9,name:"Devansh Gupta",nick:"Dev",gender:"male",quote:"Code your dreams.",img:"",visible:true},
    {id:10,name:"Ishita Verma",nick:"Ishu",gender:"female",quote:"Shine bright like a diamond.",img:"",visible:true},
    {id:11,name:"Rahul Bose",nick:"Rahul B",gender:"male",quote:"Never give up.",img:"",visible:true},
    {id:12,name:"Meera Iyer",nick:"Meeru",gender:"female",quote:"Grace under pressure.",img:"",visible:true},
  ],
  gallery:[
    {id:1,url:"https://images.unsplash.com/photo-1523050854058-8df90110c8f1?w=400&h=400&fit=crop",caption:"Annual Day 2025",cat:"Events"},
    {id:2,url:"https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&h=400&fit=crop",caption:"Sports Day",cat:"Events"},
    {id:3,url:"https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&h=400&fit=crop",caption:"Classroom Memories",cat:"School Days"},
    {id:4,url:"https://images.unsplash.com/photo-1540479859555-17af45c78602?w=400&h=400&fit=crop",caption:"School Trip",cat:"Memories"},
    {id:5,url:"https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=400&fit=crop",caption:"Group Study",cat:"School Days"},
    {id:6,url:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=400&fit=crop",caption:"Science Fair",cat:"Events"},
    {id:7,url:"https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&h=400&fit=crop",caption:"Graduation Day",cat:"Farewell"},
    {id:8,url:"https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=400&fit=crop",caption:"Library Time",cat:"School Days"},
    {id:9,url:"https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=400&fit=crop",caption:"Art Class",cat:"School Days"},
  ],
  memories:[
    {id:1,author:"Aarav",text:"Remember when we had that surprise test and nobody had studied? 😂 Best day ever!",time:Date.now()-86400000,likes:5,likedBy:[],approved:true},
    {id:2,author:"Priya",text:"That school trip to the mountains was the best week of my life. Miss you all! 🏔️💕",time:Date.now()-172800000,likes:8,likedBy:[],approved:true},
    {id:3,author:"Rohan",text:"Our lab experiments were legendary — especially the time we almost set the chemistry lab on fire! 🔥",time:Date.now()-259200000,likes:12,likedBy:[],approved:true},
  ],
  matchCfg:{mode:"random",fixedId:null,biasId:null,biasWeight:5,messages:["You two were meant to be! 💕","Match made in heaven! ✨","The stars aligned for you both! 🌟","School sweethearts forever! 💘"],excludeIds:[]},
  heroCfg:{
    bg1:'https://images.unsplash.com/photo-1523050854058-8df90110c8f1?w=1200&q=80', tag:'Class 12 · Batch 2025–26', title:'Forever <span class="gold">DSCM</span>', sub:'We came as strangers, left as memories.', school:'DSCM English Medium Higher Secondary School',
    bg2:'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1200&q=80', story1:'"Every classroom held a story..."', storySub:'Laughter in the corridors, friendships in the benches',
    bg3:'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&q=80', story2:'"And every goodbye became a memory ❤️"'
  },
  loaderCfg:{icon:'🎓', text:'Forever DSCM', sub:'Loading memories...'},
  adminPassword:"admin123",
  nextStuId:13,nextGalId:10,nextMemId:4,
};

function load(){const s=localStorage.getItem('dscm_data');if(s){try{const d=JSON.parse(s);if(!d.matchCfg)d.matchCfg=DEF.matchCfg;if(!d.heroCfg)d.heroCfg=DEF.heroCfg;if(!d.loaderCfg)d.loaderCfg=DEF.loaderCfg;return d;}catch{}}return JSON.parse(JSON.stringify(DEF));}
function save(){localStorage.setItem('dscm_data',JSON.stringify(D));}
let D=load();

function applyLoaderUI(){
  const c=D.loaderCfg||DEF.loaderCfg;
  const e=(id,val)=>{if(document.getElementById(id))document.getElementById(id).textContent=val;};
  e('plIcon',c.icon); e('plText',c.text); e('plSub',c.sub);
}
applyLoaderUI();

// ====== NAVIGATION ======
let curPage='hero';
function navigateTo(id){
  if(curPage===id)return;
  document.querySelectorAll('.page').forEach(p=>{p.classList.remove('active');p.style.opacity='';p.style.transform='';p.style.transition='';});
  if(id==='students')renderStudents();
  if(id==='gallery'){renderGalleryCats();renderGallery();}
  if(id==='memories')renderMemories();
  const pg=document.getElementById(id);
  pg.style.opacity='0';pg.style.transform='translateY(12px)';
  pg.classList.add('active');
  window.scrollTo(0,0);
  curPage=id;
  updateNav();
  // Stats bar visibility
  document.getElementById('heroStats').classList.toggle('show',id==='hero');
  requestAnimationFrame(()=>{requestAnimationFrame(()=>{
    pg.style.transition='opacity .45s cubic-bezier(.4,0,.2,1),transform .45s cubic-bezier(.4,0,.2,1)';
    pg.style.opacity='1';pg.style.transform='translateY(0)';
    trigReveals(pg);
  });});
}
// ====== PARTICLES ======
function initParticles(){
  const w=document.createElement('div');w.id='particleWrap';w.className='particle-wrap';
  document.body.appendChild(w);

  // Emojis
  const emojis=['✨','🎓','📸','💫','❤️','🌟','🕊️','📝','📚','🎒','🚌','✍️','🎨','⚽','🏫'];
  for(let i=0;i<24;i++){
    const p=document.createElement('div');p.className='particle';
    p.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    p.style.left=Math.random()*100+'vw';
    p.style.animationDuration=(15+Math.random()*25)+'s';
    p.style.animationDelay='-'+(Math.random()*15)+'s';
    p.style.fontSize=(12+Math.random()*20)+'px';
    p.style.opacity=(0.04+Math.random()*0.12).toFixed(2);
    w.appendChild(p);
  }

  // Glitter
  const glitters=['✦','⋆','✨','⁺'];
  for(let j=0;j<35;j++){
    const g=document.createElement('div');g.className='particle glit';
    g.textContent=glitters[Math.floor(Math.random()*glitters.length)];
    g.style.left=Math.random()*100+'vw';
    g.style.top=Math.random()*100+'vh';
    g.style.animationDuration=(3+Math.random()*6)+'s';
    g.style.animationDelay='-'+(Math.random()*5)+'s';
    g.style.fontSize=(8+Math.random()*12)+'px';
    g.style.color=Math.random()>.5?'var(--gold)':'#fff';
    w.appendChild(g);
  }

  // Paper Plane
  const plane=document.createElement('div');
  plane.className='paper-plane'; plane.textContent='✈️';
  w.appendChild(plane);

  // Doodles
  const doodles=['BFFs forever','xoxo','Class of 2026','Miss you all','Best days <3','12th Grade!'];
  for(let k=0;k<6;k++){
    const d=document.createElement('div');d.className='doodle-text';
    d.textContent=doodles[k];
    d.style.left=(10+Math.random()*60)+'vw';
    d.style.top=(15+Math.random()*70)+'vh';
    d.style.transform=`rotate(${(Math.random()*30)-15}deg)`;
    d.style.animationDelay=(Math.random()*10)+'s';
    w.appendChild(d);
  }
}
function updateNav(){
  document.querySelectorAll('.bnav-btn').forEach(b=>b.classList.toggle('active',b.dataset.p===curPage));
  const pw=document.getElementById('particleWrap');
  if(pw)pw.style.opacity=(curPage==='hero')?'1':'0';
}
function trigReveals(c){c.querySelectorAll('.reveal-up').forEach((e,i)=>setTimeout(()=>e.classList.add('vis'),i*70));}

// ====== HERO SCROLL ======
function setupHeroScroll(){
  const slides=[document.getElementById('heroSlide1'),document.getElementById('heroSlide2'),document.getElementById('heroSlide3')];
  const contents=[document.getElementById('heroContent1'),document.getElementById('heroContent2'),document.getElementById('heroContent3')];
  
  applyHeroUI();

  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      const idx=slides.indexOf(e.target);
      if(idx>=0&&e.isIntersecting){
        contents[idx].classList.add('hc-vis');
      }
    });
  },{threshold:0.4});
  slides.forEach(s=>observer.observe(s));
}

// ====== STUDENTS ======
function em(g){return g==='female'?'👩':'👦';}
function ini(n){return n.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);}

function renderStudents(){
  const q=(document.getElementById('studentSearch')?.value||'').toLowerCase();
  const list=D.students.filter(s=>s.visible!==false&&(s.name.toLowerCase().includes(q)||s.nick.toLowerCase().includes(q)));
  document.getElementById('studentsGrid').innerHTML=list.map((s,i)=>`
    <div class="stu-card" style="animation-delay:${i*.04}s" onclick="openStu(${s.id})">
      <div class="stu-ava">${s.img?`<img src="${s.img}" alt="${s.name}" loading="lazy"/>`  :em(s.gender)}</div>
      <div class="stu-name">${s.name}</div>
      <div class="stu-nick">${s.nick}</div>
    </div>`).join('');
}
function filterStudents(){renderStudents();}

function openStu(id){
  const s=D.students.find(x=>x.id===id);if(!s)return;
  document.getElementById('modalBody').innerHTML=`
    <div class="mp-center">
      <div class="mp-ava">${s.img?`<img src="${s.img}"/>`  :em(s.gender)}</div>
      <div class="mp-name">${s.name}</div>
      <div class="mp-nick">"${s.nick}"</div>
      ${s.quote?`<div class="mp-quote">"${s.quote}"</div>`:''}
      <div class="mp-socials">
        ${s.ig?`<a href="https://instagram.com/${s.ig.replace('@','')}" target="_blank" class="social-btn ig">📸 Instagram</a>`:''}
        ${s.fb?`<a href="${s.fb.startsWith('http')?s.fb:'https://'+s.fb}" target="_blank" class="social-btn fb">📘 Facebook</a>`:''}
      </div>
    </div>`;
  document.getElementById('studentModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){document.getElementById('studentModal').classList.remove('open');document.body.style.overflow='';}

// ====== GALLERY ======
let galCat='All', lbI=0;

function renderGalleryCats(){
  const cats=['All',...new Set(D.gallery.map(g=>g.cat||'Uncategorized'))];
  document.getElementById('galleryCats').innerHTML=cats.map(c=>
    `<button class="gcat${c===galCat?' on':''}" onclick="setGalCat('${c}')">${c}</button>`
  ).join('');
}
function setGalCat(c){galCat=c;renderGalleryCats();renderGallery();}

function renderGallery(){
  const list=galCat==='All'?D.gallery:D.gallery.filter(g=>(g.cat||'Uncategorized')===galCat);
  document.getElementById('galleryGrid').innerHTML=list.map((g,i)=>`
    <div class="gal-item" style="animation-delay:${i*.05}s" onclick="openLB(${D.gallery.indexOf(g)})">
      <img src="${g.url}" alt="${g.caption}" loading="lazy"/>
      <div class="gc">${g.caption}</div>
    </div>`).join('');
}

function openLB(i){lbI=i;const g=D.gallery[i];
  document.getElementById('lbImg').src=g.url;document.getElementById('lbCap').textContent=g.caption;
  document.getElementById('lightbox').classList.add('open');document.body.style.overflow='hidden';}
function closeLB(){document.getElementById('lightbox').classList.remove('open');document.body.style.overflow='';}
function lbPrev(){lbI=(lbI-1+D.gallery.length)%D.gallery.length;updLB();}
function lbNext(){lbI=(lbI+1)%D.gallery.length;updLB();}
function updLB(){const img=document.getElementById('lbImg');img.style.opacity='0';img.style.transform='scale(.92)';
  setTimeout(()=>{img.src=D.gallery[lbI].url;document.getElementById('lbCap').textContent=D.gallery[lbI].caption;img.style.opacity='1';img.style.transform='scale(1)';},180);}

// Touch swipe
let tx=0;
document.addEventListener('DOMContentLoaded',()=>{
  const lb=document.getElementById('lightbox');
  lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
  lb.addEventListener('touchend',e=>{const d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>50){d>0?lbNext():lbPrev();}});
});

// ====== MEMORY WALL ======
function renderMemories(){
  const approved=D.memories.filter(m=>m.approved).sort((a,b)=>b.time-a.time);
  document.getElementById('memFeed').innerHTML=approved.map((m,i)=>`
    <div class="mem-card" style="animation-delay:${i*.07}s">
      <div class="mc-head">
        <div class="mc-ava">${ini(m.author)}</div>
        <div><div class="mc-name">${m.author}</div><div class="mc-time">${ago(m.time)}</div></div>
      </div>
      <div class="mc-body">${esc(m.text)}</div>
      <button class="mc-like ${m.likedBy?.includes('u')?'liked':''}" onclick="togLike(${m.id})">
        <span class="lh">${m.likedBy?.includes('u')?'❤️':'🤍'}</span><span>${m.likes}</span>
      </button>
    </div>`).join('');
}

function submitMemory(){
  const a=document.getElementById('memAuthor').value.trim(),t=document.getElementById('memText').value.trim();
  if(!a||!t){toast('Fill in both fields','err');return;}
  D.memories.push({id:D.nextMemId++,author:a,text:t,time:Date.now(),likes:0,likedBy:[],approved:false});
  save();document.getElementById('memAuthor').value='';document.getElementById('memText').value='';
  toast('Memory submitted for approval! ✨','ok');
}

function togLike(id){
  const m=D.memories.find(x=>x.id===id);if(!m)return;if(!m.likedBy)m.likedBy=[];
  const i=m.likedBy.indexOf('u');
  if(i>-1){m.likedBy.splice(i,1);m.likes=Math.max(0,m.likes-1);}else{m.likedBy.push('u');m.likes++;}
  save();renderMemories();
}

function ago(ts){const d=Date.now()-ts,m=Math.floor(d/60000),h=Math.floor(d/3600000),dy=Math.floor(d/86400000);
  if(m<1)return'Just now';if(m<60)return m+'m ago';if(h<24)return h+'h ago';if(dy<7)return dy+'d ago';return new Date(ts).toLocaleDateString();}
function esc(t){const d=document.createElement('div');d.textContent=t;return d.innerHTML;}

// ====== MATCH GAME ======
let selG='';
function pickGender(g){selG=g;document.querySelectorAll('.gender-btn').forEach(b=>b.classList.toggle('on',b.dataset.g===g));}

function findMatch(){
  const name=document.getElementById('matchName').value.trim();
  if(!name){toast('Enter your name','err');return;}
  if(!selG){toast('Select your gender','err');return;}

  const cfg=D.matchCfg||{mode:'random',excludeIds:[],messages:[]};
  const opp=selG==='male'?'female':'male';
  let pool=D.students.filter(s=>s.gender===opp&&s.visible!==false&&!(cfg.excludeIds||[]).includes(s.id));
  if(!pool.length){toast('No matches available!','err');return;}

  // Show loading
  document.getElementById('matchForm').style.display='none';
  document.getElementById('matchAnim').style.display='block';

  const c1=document.querySelector('.s1'),c2=document.querySelector('.s2');
  c1.textContent=em(selG);let cnt=0;
  const si=setInterval(()=>{c2.textContent=pool[Math.floor(Math.random()*pool.length)].name.split(' ')[0];if(++cnt>16)clearInterval(si);},110);

  setTimeout(()=>{
    let match;
    if(cfg.mode==='fixed'&&cfg.fixedId){
      match=D.students.find(s=>s.id===cfg.fixedId);
    }else if(cfg.mode==='biased'&&cfg.biasId){
      // weighted random
      const weighted=[];
      pool.forEach(s=>{
        const w=s.id===cfg.biasId?(cfg.biasWeight||5):1;
        for(let i=0;i<w;i++)weighted.push(s);
      });
      match=weighted[Math.floor(Math.random()*weighted.length)];
    }else{
      match=pool[Math.floor(Math.random()*pool.length)];
    }
    if(!match)match=pool[0];
    const compat=Math.floor(Math.random()*31)+70;
    const msgs=cfg.messages?.length?cfg.messages:["You two were meant to be! 💕"];
    const msg=msgs[Math.floor(Math.random()*msgs.length)];

    document.getElementById('matchAnim').style.display='none';
    document.getElementById('matchRes').style.display='block';
    document.getElementById('resP1').innerHTML=`<span class="rpe">${em(selG)}</span><span class="rpn">${name}</span>`;
    document.getElementById('resP2').innerHTML=`<span class="rpe">${em(match.gender)}</span><span class="rpn">${match.name}</span>`;
    document.getElementById('resCompat').textContent=`${compat}% Compatible! 💕`;
    
    let dmHtml = '';
    if(match.ig || match.fb) {
      const dmLink = match.ig ? `https://instagram.com/${match.ig.replace('@','')}` : (match.fb.startsWith('http')?match.fb:'https://'+match.fb);
      dmHtml = `<br><br><a href="${dmLink}" target="_blank" class="btn-outline-light btn-dm">💌 Shoot your shot (DM)</a>`;
    }
    
    document.getElementById('resMsg').innerHTML=msg + dmHtml;
    confetti();
  },2800);
}

function resetMatch(){
  document.getElementById('matchForm').style.display='block';
  document.getElementById('matchAnim').style.display='none';
  document.getElementById('matchRes').style.display='none';
  document.getElementById('matchName').value='';selG='';
  document.querySelectorAll('.gender-btn').forEach(b=>b.classList.remove('on'));
}

function confetti(){
  const w=document.getElementById('confettiWrap');
  const cols=['#D4A853','#E8C170','#F5A623','#E8536C','#66BB6A','#4FC3F7'];
  for(let i=0;i<50;i++){const p=document.createElement('div');p.className='conf';p.style.left=Math.random()*100+'%';
    p.style.backgroundColor=cols[Math.floor(Math.random()*cols.length)];p.style.animationDuration=(2+Math.random()*2)+'s';
    p.style.animationDelay=Math.random()*.5+'s';p.style.width=(6+Math.random()*8)+'px';p.style.height=(6+Math.random()*8)+'px';
    p.style.borderRadius=Math.random()>.5?'50%':'2px';w.appendChild(p);}
  setTimeout(()=>{w.innerHTML='';},4000);
}

// ====== ADMIN ======
let isAdm=false;
function doAdminLogin(){
  const u=document.getElementById('aUser').value.trim(),p=document.getElementById('aPass').value;
  if(u==='admin'&&p===D.adminPassword){isAdm=true;
    document.getElementById('adminLogin').style.display='none';document.getElementById('adminDash').style.display='block';
    document.getElementById('alErr').textContent='';renderAStu();renderAGal();renderAMem();loadMatchCfg();loadHeroCfg();loadSettingsCfg();toast('Welcome Admin! 👋','ok');
  }else{document.getElementById('alErr').textContent='Invalid credentials';
    const c=document.querySelector('.admin-login-box');c.style.animation='none';c.offsetHeight;c.style.animation='shake .4s ease';}
}
function doAdminLogout(){isAdm=false;document.getElementById('adminLogin').style.display='flex';document.getElementById('adminDash').style.display='none';
  document.getElementById('aUser').value='';document.getElementById('aPass').value='';toast('Logged out','ok');}

function adTab(id){document.querySelectorAll('.adtab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.adpanel').forEach(p=>p.classList.remove('active'));
  document.querySelector(`[onclick="adTab('${id}')"]`).classList.add('active');document.getElementById(id).classList.add('active');}
function togForm(id){const f=document.getElementById(id);f.style.display=f.style.display==='none'?'block':'none';}

// Admin Students
function editStu(id) {
  const s = D.students.find(x=>x.id===id);
  if(!s) return;
  document.getElementById('fStuId').value = s.id;
  document.getElementById('fStuName').value = s.name;
  document.getElementById('fStuNick').value = s.nick;
  document.getElementById('fStuGender').value = s.gender;
  document.getElementById('fStuQuote').value = s.quote;
  document.getElementById('fStuImg').value = s.img;
  document.getElementById('fStuIg').value = s.ig||'';
  document.getElementById('fStuFb').value = s.fb||'';
  document.getElementById('formAddStu').style.display='block';
}
function cancelStuForm() {
  document.getElementById('fStuId').value = '';
  ['fStuName','fStuNick','fStuGender','fStuQuote','fStuImg','fStuIg','fStuFb'].forEach(i=>document.getElementById(i).value='');
  document.getElementById('formAddStu').style.display='none';
}
function addStu(){
  const editId = document.getElementById('fStuId').value;
  const n=document.getElementById('fStuName').value.trim(),nk=document.getElementById('fStuNick').value.trim(),
  g=document.getElementById('fStuGender').value,q=document.getElementById('fStuQuote').value.trim(),img=document.getElementById('fStuImg').value.trim(),
  ig=document.getElementById('fStuIg').value.trim(),fb=document.getElementById('fStuFb').value.trim();
  if(!n||!g){toast('Name & gender required','err');return;}
  
  if (editId) {
    const s = D.students.find(x=>x.id===parseInt(editId));
    if(s) {
      s.name=n; s.nick=nk||n.split(' ')[0]; s.gender=g; s.quote=q; s.img=img; s.ig=ig; s.fb=fb;
      toast('Student updated! ✏️','ok');
    }
  } else {
    D.students.push({id:D.nextStuId++,name:n,nick:nk||n.split(' ')[0],gender:g,quote:q,img,ig,fb,visible:true});
    toast('Student added! 🎉','ok');
  }
  save(); cancelStuForm(); renderAStu();
}
function delStu(id){if(!confirm('Remove?'))return;D.students=D.students.filter(s=>s.id!==id);save();renderAStu();toast('Removed','ok');}
function togVisStu(id){const s=D.students.find(x=>x.id===id);if(s){s.visible=!s.visible;save();renderAStu();toast(s.visible?'Shown':'Hidden','ok');}}
function renderAStu(){document.getElementById('adStuList').innerHTML=D.students.map(s=>`
  <div class="adrow" style="opacity:${s.visible===false?'.5':'1'}">
    <div class="ar-info"><div class="ar-ico">${s.img?`<img src="${s.img}"/>`  :em(s.gender)}</div><div class="ar-nm">${s.name} (${s.nick})</div></div>
    <div class="ar-actions">
      <button class="ar-btn" onclick="editStu(${s.id})" title="Edit">✏️</button>
      <button class="ar-btn" onclick="togVisStu(${s.id})" title="${s.visible===false?'Show':'Hide'}">${s.visible===false?'👁️':'👁️‍🗨️'}</button>
      <button class="ar-btn del" onclick="delStu(${s.id})" title="Delete">🗑️</button>
    </div>
  </div>`).join('');}

// Admin Gallery
function addGal(){const u=document.getElementById('fGalUrl').value.trim(),c=document.getElementById('fGalCap').value.trim(),
  cat=document.getElementById('fGalCat').value;
  if(!u){toast('URL required','err');return;}
  D.gallery.push({id:D.nextGalId++,url:u,caption:c||'Photo',cat});save();
  document.getElementById('fGalUrl').value='';document.getElementById('fGalCap').value='';
  togForm('formAddGal');renderAGal();toast('Photo added! 📸','ok');}
function delGal(id){if(!confirm('Remove?'))return;D.gallery=D.gallery.filter(g=>g.id!==id);save();renderAGal();toast('Removed','ok');}
function renderAGal(){document.getElementById('adGalList').innerHTML=D.gallery.map(g=>`
  <div class="adrow"><div class="ar-info"><div class="ar-ico" style="border-radius:6px"><img src="${g.url}" style="border-radius:6px"/></div>
    <div class="ar-nm">${g.caption} (${g.cat||'—'})</div></div>
    <button class="ar-btn del" onclick="delGal(${g.id})">🗑️</button></div>`).join('');}

// Admin Memories (with approval)
function approveMem(id){const m=D.memories.find(x=>x.id===id);if(m){m.approved=true;save();renderAMem();toast('Approved ✅','ok');}}
function delMem(id){if(!confirm('Remove?'))return;D.memories=D.memories.filter(m=>m.id!==id);save();renderAMem();toast('Removed','ok');}
function renderAMem(){
  const sorted=[...D.memories].sort((a,b)=>{if(a.approved===b.approved)return b.time-a.time;return a.approved?1:-1;});
  document.getElementById('adMemList').innerHTML=sorted.map(m=>`
    <div class="adrow"><div class="ar-info"><div class="ar-ico">${ini(m.author)}</div>
      <div class="ar-nm">${m.approved?'':'⏳ '}${m.author}: ${m.text.substring(0,40)}…</div></div>
      <div class="ar-actions">
        ${!m.approved?`<button class="ar-btn ok" onclick="approveMem(${m.id})" title="Approve">✅</button>`:''}
        <button class="ar-btn del" onclick="delMem(${m.id})">🗑️</button>
      </div></div>`).join('');}

// Admin Match Config
function loadMatchCfg(){
  const c=D.matchCfg||{};
  document.getElementById('cfgMode').value=c.mode||'random';
  document.getElementById('cfgFixedId').value=c.fixedId||'';
  document.getElementById('cfgBiasId').value=c.biasId||'';
  document.getElementById('cfgBiasW').value=c.biasWeight||5;
  document.getElementById('cfgMsgs').value=(c.messages||[]).join('\n');
  document.getElementById('cfgExclude').value=(c.excludeIds||[]).join(',');
  updCfgUI();
}
function saveMatchCfg(){
  const mode=document.getElementById('cfgMode').value;
  D.matchCfg={
    mode,
    fixedId:parseInt(document.getElementById('cfgFixedId').value)||null,
    biasId:parseInt(document.getElementById('cfgBiasId').value)||null,
    biasWeight:parseInt(document.getElementById('cfgBiasW').value)||5,
    messages:document.getElementById('cfgMsgs').value.split('\n').filter(l=>l.trim()),
    excludeIds:document.getElementById('cfgExclude').value.split(',').map(x=>parseInt(x.trim())).filter(x=>!isNaN(x)),
  };
  save();updCfgUI();toast('Match config saved','ok');
}
function updCfgUI(){
  const m=document.getElementById('cfgMode').value;
  document.getElementById('cfgFixed').style.display=m==='fixed'?'block':'none';
  document.getElementById('cfgBiased').style.display=m==='biased'?'block':'none';
}

// Admin Hero Config
function loadHeroCfg(){
  const h=D.heroCfg||DEF.heroCfg;
  document.getElementById('cfgHeroBg1').value=h.bg1; document.getElementById('cfgHTag').value=h.tag;
  document.getElementById('cfgHTitle').value=h.title; document.getElementById('cfgHSub').value=h.sub;
  document.getElementById('cfgHSchool').value=h.school; document.getElementById('cfgHeroBg2').value=h.bg2;
  document.getElementById('cfgHStory1').value=h.story1; document.getElementById('cfgHStorySub').value=h.storySub;
  document.getElementById('cfgHeroBg3').value=h.bg3; document.getElementById('cfgHStory2').value=h.story2;
}
function saveHeroCfg(){
  D.heroCfg={
    bg1:document.getElementById('cfgHeroBg1').value, tag:document.getElementById('cfgHTag').value,
    title:document.getElementById('cfgHTitle').value, sub:document.getElementById('cfgHSub').value,
    school:document.getElementById('cfgHSchool').value, bg2:document.getElementById('cfgHeroBg2').value,
    story1:document.getElementById('cfgHStory1').value, storySub:document.getElementById('cfgHStorySub').value,
    bg3:document.getElementById('cfgHeroBg3').value, story2:document.getElementById('cfgHStory2').value
  };
  save(); applyHeroUI(); toast('Hero Settings saved','ok');
}
function applyHeroUI(){
  const h=D.heroCfg||DEF.heroCfg;
  const e=(id,val)=>{if(document.getElementById(id)){
    if(val) document.getElementById(id).innerHTML=val;
    else document.getElementById(id).style.display='none';
  }};
  const im=(id,val)=>{
    const el=document.getElementById(id);
    if(el){
      if(val){ el.src=val; el.style.opacity=1; }
      else{ el.style.opacity=0; }
    }
  };
  
  im('heroBg1',h.bg1); e('hTag',h.tag); e('hTitle',h.title); e('hSub',h.sub); e('hSchool',h.school);
  im('heroBg2',h.bg2); e('hStory1',h.story1); e('hStorySub',h.storySub);
  im('heroBg3',h.bg3); e('hStory2',h.story2);
}

// Admin Settings & Loader
function loadSettingsCfg(){
  const c=D.loaderCfg||DEF.loaderCfg;
  document.getElementById('cfgPlIcon').value=c.icon;
  document.getElementById('cfgPlText').value=c.text;
  document.getElementById('cfgPlSub').value=c.sub;
}
function saveSettingsCfg(){
  D.loaderCfg={
    icon:document.getElementById('cfgPlIcon').value,
    text:document.getElementById('cfgPlText').value,
    sub:document.getElementById('cfgPlSub').value
  };
  save(); applyLoaderUI(); toast('Settings saved','ok');
}

function chgPass(){const p=document.getElementById('cfgNewPass').value;if(!p||p.length<4){toast('Min 4 chars','err');return;}
  D.adminPassword=p;save();document.getElementById('cfgNewPass').value='';toast('Password updated 🔒','ok');}
function exportJSON(){const b=new Blob([JSON.stringify(D,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);
  a.download='dscm_data.json';a.click();URL.revokeObjectURL(a.href);toast('Exported 📦','ok');}
function importJSON(){const f=document.getElementById('importFile').files[0];if(!f){toast('Select file','err');return;}
  const r=new FileReader();r.onload=e=>{try{D=JSON.parse(e.target.result);save();renderAStu();renderAGal();renderAMem();loadMatchCfg();loadHeroCfg();loadSettingsCfg();applyHeroUI();applyLoaderUI();toast('Imported ✅','ok');}catch{toast('Invalid JSON','err');}};r.readAsText(f);}

// ====== TOAST ======
function toast(msg,type='ok'){const w=document.getElementById('toastWrap');const t=document.createElement('div');t.className=`toast-item ${type}`;t.textContent=msg;
  w.appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),300);},2500);}

// ====== COUNTERS ======
function animNums(){animN('cntStudents',D.students.filter(s=>s.visible!==false).length,1200);animN('cntMemories',D.memories.filter(m=>m.approved).length,1400);animN('cntPhotos',D.gallery.length,1600);}
function animN(id,target,dur){const el=document.getElementById(id);if(!el)return;let st=0;const step=ts=>{if(!st)st=ts;const p=Math.min((ts-st)/dur,1);el.textContent=Math.floor(p*target);if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);}

// ====== KEYBOARD ======
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeLB();}
  if(document.getElementById('lightbox').classList.contains('open')){if(e.key==='ArrowLeft')lbPrev();if(e.key==='ArrowRight')lbNext();}});

// ====== INIT ======
document.addEventListener('DOMContentLoaded',()=>{
  // Preloader
  setTimeout(()=>{document.getElementById('preloader').classList.add('gone');
    setTimeout(()=>{
      trigReveals(document.getElementById('hero'));
      document.getElementById('heroStats').classList.add('show');
      animNums();
      initParticles();
      setupHeroScroll();
      // Make hero content 1 visible
      document.getElementById('heroContent1').classList.add('hc-visible');
    },300);
  },1800);

  // Admin shortcut
  const hb=document.querySelector('[data-p="hero"]');let lt;
  hb.addEventListener('touchstart',()=>{lt=setTimeout(()=>navigateTo('admin'),2000);},{passive:true});
  hb.addEventListener('touchend',()=>clearTimeout(lt));
  hb.addEventListener('touchmove',()=>clearTimeout(lt));
  hb.addEventListener('dblclick',()=>navigateTo('admin'));
});
