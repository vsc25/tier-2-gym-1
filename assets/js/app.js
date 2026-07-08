/* Iron Forge Gym — app.js (self-contained, no deps) */
'use strict';

// Add .js to <html> IMMEDIATELY so reveal CSS opacity:0 activates before DOM renders
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  if(nav){
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  /* ── PARALLAX HERO ── */
  const heroBgWrap = document.getElementById('hero-bg-wrap');
  if(heroBgWrap){
    let ticking = false;
    window.addEventListener('scroll', () => {
      if(!ticking){
        requestAnimationFrame(() => {
          const y = window.scrollY;
          // Move bg at 30% of scroll speed — creates depth without gaps
          heroBgWrap.style.transform = `translateY(${y * 0.30}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, {passive:true});
  }

  /* ── HAMBURGER DRAWER ── */
  const burger  = document.getElementById('burger');
  const drawer  = document.getElementById('drawer');
  const dbg     = document.getElementById('drawer-bg');
  const drawerX = document.getElementById('drawer-x');

  function openDrawer(){
    drawer.classList.add('open');
    dbg.classList.add('open');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden';
    setTimeout(()=>drawerX&&drawerX.focus(), 420);
  }
  function closeDrawer(){
    drawer.classList.remove('open');
    dbg.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded','false');
    document.body.style.overflow='';
    burger&&burger.focus();
  }
  if(burger){
    burger.addEventListener('click',()=>drawer.classList.contains('open')?closeDrawer():openDrawer());
    drawerX&&drawerX.addEventListener('click',closeDrawer);
    dbg&&dbg.addEventListener('click',closeDrawer);
    drawer&&drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeDrawer));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('open'))closeDrawer();});
  }

  /* ── SCROLL TOP ── */
  const st = document.getElementById('st');
  if(st){
    window.addEventListener('scroll',()=>st.classList.toggle('vis',window.scrollY>280),{passive:true});
    st.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  }

  /* ── SMOOTH HASH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const t=document.querySelector(a.getAttribute('href'));
      if(t){e.preventDefault();const top=t.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top,behavior:'smooth'});}
    });
  });

  /* ── COUNT UP ── */
  const cos = document.querySelectorAll('[data-count]');
  if(cos.length && 'IntersectionObserver' in window){
    const ob = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting)return;
        const el=e.target, target=parseInt(el.dataset.count), sfx=el.dataset.suffix||'';
        let cur=0; const step=Math.ceil(target/55);
        const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur.toLocaleString('en-IN')+sfx;if(cur>=target)clearInterval(t);},28);
        ob.unobserve(el);
      });
    },{threshold:.5});
    cos.forEach(el=>ob.observe(el));
  }

  /* ── SCROLL REVEAL ── */
  const allReveal = document.querySelectorAll('.reveal,.reveal-l,.reveal-r,.reveal-s');
  if(!('IntersectionObserver' in window)){
    allReveal.forEach(el=>el.classList.add('in'));
  } else {
    const ro = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    },{threshold:0.06, rootMargin:'0px 0px -20px 0px'});
    allReveal.forEach(el=>ro.observe(el));
  }

  /* ── TAB SWITCHER ── */
  window.switchTab = (id, btn) => {
    document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false');});
    const panel=document.getElementById('tp-'+id), tabBtn=document.getElementById('tb-'+id);
    if(panel) panel.classList.add('active');
    if(tabBtn){tabBtn.classList.add('active');tabBtn.setAttribute('aria-selected','true');}
  };
  /* Deep link: ?tab=timetable */
  const tp = new URLSearchParams(location.search).get('tab');
  if(tp) window.switchTab(tp);

  /* ── GALLERY FILTER ── */
  window.filterGallery = (cat, btn) => {
    document.querySelectorAll('.gf-btn,.gfbtn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.gitem').forEach(el=>{
      el.classList.toggle('hidden', cat !== 'all' && el.dataset.cat !== cat);
    });
  };

  /* ── TIMETABLE FILTER ── */
  let tDay='all', tCls='all';
  window.filterDay = (v,btn)=>{document.querySelectorAll('.fd-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');tDay=v;applyTFilter();};
  window.filterCls = (v,btn)=>{document.querySelectorAll('.fc-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');tCls=v;applyTFilter();};
  function applyTFilter(){
    document.querySelectorAll('.ccard').forEach(c=>{
      const dayOk=tDay==='all'||c.dataset.day.split(',').includes(tDay);
      const clsOk=tCls==='all'||c.dataset.cls===tCls;
      c.style.display=(dayOk&&clsOk)?'':'none';
    });
  }

  /* ── BMI CALCULATOR ── */
  const bH=document.getElementById('bh'), bW=document.getElementById('bw'), bA=document.getElementById('ba');
  if(bH){
    const upd=(el,sfx)=>{const span=document.getElementById(el.id+'v');if(span)span.textContent=el.value+sfx;};
    bH.addEventListener('input',()=>upd(bH,' cm'));
    bW.addEventListener('input',()=>upd(bW,' kg'));
    bA.addEventListener('input',()=>upd(bA,' yrs'));
    upd(bH,' cm'); upd(bW,' kg'); upd(bA,' yrs');
  }
  window.calcBMI = () => {
    if(!bH||!bW||!bA)return;
    const h=parseInt(bH.value)/100, w=parseInt(bW.value), a=parseInt(bA.value);
    const bmi=(w/(h*h)).toFixed(1);
    let cat,clr,prog,pct;
    if(bmi<18.5){cat='Underweight';clr='#2196F3';prog='Mass Gain + Nutrition Plan. Weight Training 4×/week + calorie surplus.';pct=18;}
    else if(bmi<25){cat='Healthy Weight';clr='#24D195';prog='Performance + Maintenance. Strength + Cardio mix 4–5×/week.';pct=42;}
    else if(bmi<30){cat='Overweight';clr='#FF6B35';prog='Fat Loss + Conditioning. HIIT 3×/week + Diet Counselling.';pct=70;}
    else{cat='Obese';clr='#E63946';prog='Medical + Weight Loss. Low-impact cardio + Personal Training. Consult doctor first.';pct=94;}
    const rs=document.getElementById('bmi-result');
    if(!rs)return;
    rs.style.display='block';
    document.getElementById('bmi-score').textContent=bmi;
    document.getElementById('bmi-score').style.color=clr;
    document.getElementById('bmi-cat').textContent=cat;
    document.getElementById('bmi-fill').style.width=pct+'%';
    document.getElementById('bmi-prog').textContent=prog;
    rs.scrollIntoView({behavior:'smooth',block:'nearest'});
  };
  window.selectGender=el=>{document.querySelectorAll('.gbtn').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');};

  /* ── TOAST ── */
  window.showToast=(msg,type='ok')=>{
    let t=document.getElementById('toast');
    if(!t){t=document.createElement('div');t.id='toast';Object.assign(t.style,{position:'fixed',bottom:'24px',left:'50%',transform:'translateX(-50%) translateY(60px)',padding:'13px 26px',borderRadius:'9999px',fontFamily:'Poppins,sans-serif',fontSize:'14px',fontWeight:'600',zIndex:'9999',transition:'transform .35s',pointerEvents:'none'});document.body.appendChild(t);}
    t.style.background=type==='err'?'linear-gradient(135deg,#E63946,#B02535)':'linear-gradient(135deg,#24D195,#0fcca0)';
    t.style.color='#fff';t.textContent=msg;
    setTimeout(()=>t.style.transform='translateX(-50%) translateY(0)',10);
    setTimeout(()=>t.style.transform='translateX(-50%) translateY(60px)',3200);
  };

  /* ── WIDGET BUBBLE ── */
  const wbtn=document.getElementById('wbtn');
  const wpanel=document.getElementById('wpanel');
  if(wbtn&&wpanel){
    wbtn.addEventListener('click',()=>{
      const open=wpanel.style.display==='flex';
      wpanel.style.display=open?'none':'flex';
      const dot=wbtn.querySelector('.wdot');
      if(dot)dot.style.display='none';
    });
  }
});
