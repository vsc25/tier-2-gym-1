/* Iron Forge Gym — FORGE AI Widget */
'use strict';
(()=>{
const S={
  en:{greet:"💪 Hey! I'm <strong>FORGE AI</strong>, your Iron Forge assistant. How can I help?",ph:"Type a message…"},
  hi:{greet:"💪 नमस्ते! मैं <strong>FORGE AI</strong> हूँ। आज मैं आपकी कैसे मदद कर सकती हूँ?",ph:"मैसेज टाइप करें…"}
};
let lang='en', captureState={active:false,step:0,data:{},type:''};

const flows={
  membership:()=>bot(lang==='hi'?'💪 हमारे Plans:<br><br>🥉 <b>Basic — ₹999/mo</b> · Gym floor + Locker + 1 class/week<br>🥈 <b>Pro — ₹1,799/mo</b> · Unlimited classes + Diet<br>🥇 <b>Elite — ₹2,999/mo</b> · 2 PT sessions/week + Body analysis':'💪 Membership Plans:<br><br>🥉 <b>Basic — ₹999/mo</b> · Gym floor + Locker + 1 class/week<br>🥈 <b>Pro — ₹1,799/mo</b> · Unlimited classes + Diet<br>🥇 <b>Elite — ₹2,999/mo</b> · 2 PT sessions/week + Body analysis',
    [{l:'🏃 Free Trial',v:'trial'},{l:'💳 Membership Page',v:'mempage'},{l:'📞 Call Us',v:'call'}]),
  trial:()=>{bot(lang==='hi'?"🎉 बढ़िया! आपका <b>नाम</b> क्या है?":"🎉 Let's book your free trial! What's your <b>name</b>?");startCapture('trial');},
  classes:()=>bot(lang==='hi'?'📅 Classes:<br>🔥 HIIT · Mon/Wed/Fri · 6AM & 7PM<br>🧘 Yoga · Tue/Thu/Sat · 7AM & 6PM<br>💃 Zumba · Mon/Wed · 5:30PM<br>🥊 CrossFit · Tue/Thu/Sat · 6AM':'📅 Our Classes:<br>🔥 HIIT · Mon/Wed/Fri · 6AM & 7PM<br>🧘 Yoga · Tue/Thu/Sat · 7AM & 6PM<br>💃 Zumba · Mon/Wed · 5:30PM<br>🥊 CrossFit · Tue/Thu/Sat · 6AM',
    [{l:'📅 Book Class',v:'trial'},{l:'💳 Join Now',v:'membership'}]),
  location:()=>bot('📍 Plot 45, Boring Road, Near Boring Canal, Patna — 800001<br>⏰ 5:00 AM – 10:00 PM Daily<br>🚗 Free Parking<br>📞 <a href="tel:+919876543210" style="color:#E63946">+91 98765 43210</a>',
    [{l:'🏃 Book Visit',v:'trial'},{l:'💳 Join Now',v:'membership'}]),
  call:()=>bot('📞 <a href="tel:+919876543210" style="color:#E63946"><b>+91 98765 43210</b></a><br>WhatsApp: <a href="https://wa.me/919876543210" style="color:#24D195" target="_blank">Chat on WhatsApp ↗</a>'),
  mempage:()=>{window.location.href='membership.html';},
};

function bot(html,qr){
  const msgs=document.getElementById('wmsgs'); if(!msgs)return;
  const d=document.createElement('div');d.className='wmsg wbot';d.innerHTML=`<div class="wbub">${html}</div>`;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
  if(qr){
    setTimeout(()=>{
      const qd=document.getElementById('wqr'); if(!qd)return; qd.innerHTML='';
      qr.forEach(o=>{const b=document.createElement('button');b.className='wqbtn';b.textContent=o.l;b.onclick=()=>{qd.innerHTML='';handleQR(o.v,o.l);};qd.appendChild(b);});
    },300);
  }
}
function user(txt){
  const msgs=document.getElementById('wmsgs'); if(!msgs)return;
  const d=document.createElement('div');d.className='wmsg wusr';d.innerHTML=`<div class="wbub">${escHtml(txt)}</div>`;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
}
function handleQR(v,l){user(l);setTimeout(()=>route(v),600);}
function route(v){if(flows[v])flows[v]();else bot(lang==='hi'?'इसमें मैं मदद कर सकती हूँ! नीचे से चुनें।':'I can help with that! Choose below.',
  [{l:'💪 Membership',v:'membership'},{l:'🏃 Free Trial',v:'trial'},{l:'📍 Location',v:'location'}]);}
function routeText(txt){
  const t=txt.toLowerCase();
  if(/member|join|plan|fee|price|cost/.test(t))return route('membership');
  if(/trial|free|try/.test(t))return route('trial');
  if(/class|time|hiit|yoga|zumba|crossfit/.test(t))return route('classes');
  if(/where|location|address|how to reach|hour|open/.test(t))return route('location');
  if(/call|phone|number/.test(t))return route('call');
  if(/hi|hello|hey|namaste|namaskar/.test(t)){bot(lang==='hi'?'😊 नमस्ते! मैं आपकी कैसे मदद करूं?':'😊 Hey! How can I help you?',
    [{l:'💪 Membership',v:'membership'},{l:'🏃 Free Trial',v:'trial'},{l:'📅 Classes',v:'classes'},{l:'📍 Location',v:'location'}]);return;}
  route('_default');
}

// Lead capture
const capturePrompts={en:{name:"What's your full name?",phone:"Your WhatsApp number? 📱",goal:"Your fitness goal?\n1 Weight Loss  2 Muscle Gain\n3 Stamina  4 General Fitness",timing:"Preferred time?\n🌅 Morning (5–9am)  ☀ Afternoon  🌆 Evening (4–10pm)"},
  hi:{name:"आपका पूरा नाम?",phone:"आपका WhatsApp नंबर? 📱",goal:"आपका fitness goal?\n1 वजन कम  2 Muscle  3 Stamina  4 General",timing:"Training का time?\n🌅 सुबह  ☀ दोपहर  🌆 शाम"}};
const captureSteps=['name','phone','goal','timing'];
function startCapture(type){captureState={active:true,step:0,data:{},type};setTimeout(()=>bot(capturePrompts[lang][captureSteps[0]]),400);}
function nextCapture(val){
  captureState.data[captureSteps[captureState.step]]=val;captureState.step++;
  if(captureState.step<captureSteps.length){setTimeout(()=>bot(capturePrompts[lang][captureSteps[captureState.step]]),400);}
  else{captureState.active=false;submitLead();}
}
function submitLead(){
  const d=captureState.data,name=d.name||'';
  bot(lang==='hi'?`✅ <b>${name}</b> जी! हमारी team WhatsApp पर contact करेगी। 💪`:`✅ Got it, <b>${name}</b>! Our team will WhatsApp you today. 💪`);
  const msg=`Iron Forge Lead\nName: ${d.name}\nPhone: ${d.phone}\nGoal: ${d.goal}\nTiming: ${d.timing}\nType: ${captureState.type}`;
  setTimeout(()=>window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`,'_blank'),1200);
  // Try API if available
  if(window.fetch){const fd=new FormData();Object.entries(d).forEach(([k,v])=>fd.append(k,v));fd.append('interest_type',captureState.type);fd.append('language',lang);fd.append('source','widget');fd.append('honeypot','');fetch('backend/save_lead.php',{method:'POST',body:fd}).catch(()=>{});}
}
function escHtml(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

function setLang(l){
  lang=l;
  document.querySelectorAll('.wlbtn').forEach(b=>b.classList.toggle('wlact',b.dataset.l===l));
  const inp=document.getElementById('winput');if(inp)inp.placeholder=S[l].ph;
}

function buildWidget(){
  const style=document.createElement('style');style.textContent=`
#wbtn{position:fixed;bottom:24px;right:24px;z-index:600;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#E63946,#B02535);border:none;cursor:pointer;box-shadow:0 4px 18px rgba(230,57,70,.45);display:flex;align-items:center;justify-content:center;font-size:22px;color:#fff;transition:transform .3s,box-shadow .3s}
#wbtn:hover{transform:scale(1.08);box-shadow:0 8px 28px rgba(230,57,70,.55)}
.wdot{position:absolute;top:-3px;right:-3px;width:16px;height:16px;border-radius:50%;background:#24D195;border:2px solid #0A0A14}
#wpanel{position:fixed;bottom:92px;right:24px;z-index:1000;width:340px;max-width:calc(100vw - 28px);background:linear-gradient(145deg,#2a2a3c,#181828);border:1px solid rgba(255,255,255,.09);border-radius:18px;box-shadow:0 20px 56px rgba(0,0,0,.7);display:none;flex-direction:column;overflow:hidden}
.whead{padding:14px 16px;background:linear-gradient(135deg,#E63946,#B02535);display:flex;align-items:center;justify-content:space-between}
.whead-l{display:flex;align-items:center;gap:10px}
.wav{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:16px}
.wtitle{font-family:'Oswald',sans-serif;font-size:15px;font-weight:600;color:#fff}
.wsub{font-size:11px;color:rgba(255,255,255,.75)}
.wcls{background:rgba(255,255,255,.15);border:none;color:#fff;width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:15px;transition:background .2s}
.wcls:hover{background:rgba(255,255,255,.25)}
.wlbar{display:flex;gap:6px;padding:8px 12px;background:rgba(0,0,0,.2);border-bottom:1px solid rgba(255,255,255,.06)}
.wlbtn{flex:1;padding:6px;border-radius:7px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.04);color:rgba(242,242,248,.55);font-family:'Poppins',sans-serif;font-size:11px;font-weight:600;cursor:pointer;text-align:center;transition:all .2s}
.wlbtn.wlact{background:rgba(230,57,70,.18);border-color:rgba(230,57,70,.4);color:#E63946}
.wmsgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;max-height:300px;min-height:160px;scrollbar-width:thin}
.wmsg{display:flex}
.wbot{flex-direction:row}.wusr{flex-direction:row-reverse}
.wbub{padding:9px 13px;font-size:13px;line-height:1.55;max-width:88%;font-family:'Nunito',sans-serif}
.wbot .wbub{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);border-radius:14px 14px 14px 4px;color:#F2F2F8}
.wusr .wbub{background:linear-gradient(135deg,#E63946,#B02535);color:#fff;border-radius:14px 14px 4px 14px;margin-left:auto}
#wqr{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0}
.wqbtn{padding:6px 12px;border-radius:9999px;border:1px solid rgba(230,57,70,.35);background:rgba(230,57,70,.08);color:#E63946;font-family:'Poppins',sans-serif;font-size:11px;font-weight:500;cursor:pointer;transition:all .2s}
.wqbtn:hover{background:rgba(230,57,70,.20);border-color:rgba(230,57,70,.55)}
.winp-row{display:flex;gap:7px;padding:10px 12px;background:rgba(0,0,0,.22);border-top:1px solid rgba(255,255,255,.06)}
#winput{flex:1;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-radius:9px;padding:9px 13px;color:#F2F2F8;font-family:'Nunito',sans-serif;font-size:13px;outline:none;transition:border-color .2s}
#winput:focus{border-color:rgba(230,57,70,.45)}
#winput::placeholder{color:rgba(104,104,160,.7)}
#wsend{width:38px;height:38px;border-radius:9px;background:linear-gradient(135deg,#E63946,#B02535);border:none;color:#fff;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform .2s}
#wsend:hover{transform:scale(1.08)}
.wfoot{text-align:center;padding:7px;font-family:'Poppins',sans-serif;font-size:10px;color:rgba(104,104,160,.5);border-top:1px solid rgba(255,255,255,.04)}
@media(max-width:400px){#wpanel{right:10px;left:10px;width:auto}}`;
  document.head.appendChild(style);

  // Bubble
  const btn=document.createElement('button');btn.id='wbtn';btn.setAttribute('aria-label','Chat with FORGE AI');
  btn.innerHTML='🤖<span class="wdot"></span>';document.body.appendChild(btn);

  // Panel
  const panel=document.createElement('div');panel.id='wpanel';
  panel.innerHTML=`<div class="whead"><div class="whead-l"><div class="wav">🤖</div><div><div class="wtitle">FORGE AI</div><div class="wsub">Iron Forge Assistant · Online</div></div></div><button class="wcls" id="wcls">✕</button></div>
<div class="wlbar"><button class="wlbtn wlact" data-l="en" onclick="setLang('en')">🇬🇧 English</button><button class="wlbtn" data-l="hi" onclick="setLang('hi')">🇮🇳 हिन्दी</button></div>
<div class="wmsgs" id="wmsgs"></div>
<div id="wqr"></div>
<div class="winp-row"><input id="winput" type="text" placeholder="${S.en.ph}" autocomplete="off" maxlength="400"><button id="wsend">➤</button></div>
<div class="wfoot">FORGE AI · Powered by CrossCloudAI</div>`;
  document.body.appendChild(panel);

  // Events
  btn.addEventListener('click',()=>{const open=panel.style.display==='flex';panel.style.display=open?'none':'flex';btn.querySelector('.wdot').style.display='none';if(!open&&!document.getElementById('wmsgs').children.length){setTimeout(()=>{bot(S[lang].greet,[{l:'💪 Membership Plans',v:'membership'},{l:'🏃 Free Trial',v:'trial'},{l:'📅 Classes',v:'classes'},{l:'📍 Location',v:'location'}]);},400);}});
  document.getElementById('wcls').addEventListener('click',()=>{panel.style.display='none';});
  document.getElementById('wsend').addEventListener('click',send);
  document.getElementById('winput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}});

  function send(){const inp=document.getElementById('winput');const txt=inp.value.trim();if(!txt)return;inp.value='';document.getElementById('wqr').innerHTML='';user(txt);setTimeout(()=>{if(captureState.active)nextCapture(txt);else routeText(txt);},500);}
  window.setLang=setLang;
}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',buildWidget);}else{buildWidget();}
})();
