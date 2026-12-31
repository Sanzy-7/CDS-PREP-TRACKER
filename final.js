document.head.insertAdjacentHTML("beforeend",`<style>#view{animation:none}body.calm *{animation:none!important;transition:none!important}body.big{font-size:20px}.msg{padding:10px 14px;border-radius:16px;margin:8px 0;white-space:pre-wrap;background:#34452a}.me{background:#e0b341;color:#1d2618;margin-left:15%}#view select{width:100%}</style>`);
const prefs=()=>{document.body.classList.toggle("calm",!!S.calm);document.body.classList.toggle("big",!!S.big)};
go=t=>{$("menu").hidden=true;const v=$("view"),show=()=>{tab=t;draw();scrollTo(0,0)};if(S.calm||!v.animate)return show();
 v.animate([{opacity:1},{opacity:0}],{duration:140,fill:"forwards"}).onfinish=()=>{show();v.getAnimations().forEach(a=>a.cancel());v.animate([{opacity:0},{opacity:1}],{duration:260,easing:"ease-out"})}};
let installer=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();installer=e});
function install(){if(installer)installer.prompt();else $("how").textContent="Android: open in Chrome, tap ⋮, then Install app. iPhone: open in Safari, tap Share, then Add to Home Screen."}
delete V["Ask AI"];
const esc2=m=>`<div class="msg ${m.me?"me":""}">${m.me?"":"<b>Amy</b><br>"}${esc(m.t)}</div>`;
V["Ask AI"]=()=>{S.chat||=[];return esc2({t:"Hi, I'm Amy, your AI study buddy. Ask me anything: CDS, AFCAT, SSB, maths, English, GK, science or everyday doubts. Write in any language. I can make mistakes, so check important facts."})+S.chat.map(esc2).join("")+`<input id="q" placeholder="Ask Amy" onkeydown="if(event.key==='Enter')amy()"><button onclick="amy()">Send</button> <button onclick="S.chat=[];save();draw()">Clear chat</button>`};
let busy=false;async function amy(){const q=$("q").value.trim();if(!q||busy)return;busy=true;S.chat||=[];S.chat.push({me:1,t:q});draw();
 const msg="You are Amy, a warm general-purpose AI assistant who also specialises in Indian defence exams. Help with any topic: studies, coding, writing, everyday questions and general knowledge, declining only what is unsafe. Reply in the language and script the student uses, including Hinglish. Chat naturally about everyday things too. Encourage and motivate with empathy, but be honest that you are an AI. Solve problems in any subject, including IIT-level maths and science, step by step in plain text, and check the final answer. Say when you are unsure or facts may have changed. If the student mentions self-harm or suicide, respond with care and urge them to call Tele-MANAS on 14416 or 112 and to tell someone they trust.\n\n"+S.chat.slice(-6).map(m=>(m.me?"Student: ":"Amy: ")+m.t.slice(0,3000)).join("\n");
 let a,news="";const wantsNews=/news|headline|current affair|samachar|khabar|खबर|समाचार/i.test(q);
 if(wantsNews)try{const j=await(await fetch("news.json",{cache:"no-store"})).json();news=`Headlines from PIB, fetched ${j.date} ${j.time||""}:\n`+j.items.slice(0,10).map((n,i)=>`${i+1}. ${n.title}`).join("\n")}catch(e){}
 try{await aiReady;if(wantsNews&&(ai||!AI_URL||!user))a=news||"I can't fetch live news here. Open the deployed app after running the daily update, or check pib.gov.in.";
 else if(ai)a=(await ai(msg,{cache:false})).text;
 else if(!AI_URL)a="I'm not connected yet. The app owner needs to add the AI server link.";
 else if(!user)a="Please log in to chat with me.";
 else{const r=await fetch(AI_URL,{method:"POST",headers:{Authorization:"Bearer "+await user.getIdToken()},body:JSON.stringify({question:msg+(wantsNews?"\n\nSearch the web for the latest news and give headlines with dates and sources. "+news:"")})});a=(await r.json()).answer||"I couldn't answer that. Try again."}}catch(e){a="Error: "+e.message}
 S.chat.push({t:a});S.chat=S.chat.slice(-20);busy=false;save();if(tab==="Ask AI")draw()}
const tog=(k,l)=>`<label style="display:block"><input type="checkbox" ${S[k]?"checked":""} onchange="S.${k}=this.checked;prefs();save()"> ${l}</label>`;
const oldSet=V.Settings;V.Settings=()=>oldSet()+box(tog("big","Larger text")+tog("calm","Turn off animations"))+box(`Daily study goal (hours)<input type="number" min="1" max="16" value="${S.goal||4}" onchange="S.goal=+this.value;save()">`)+`<button onclick="install()">Install app</button> <button onclick="backup()">Copy my backup</button><p id="how"></p>`;
function backup(){navigator.clipboard.writeText(JSON.stringify(S)).then(()=>$("how").textContent="Backup copied. Paste it into your notes.").catch(()=>$("how").textContent="Could not copy on this device.")}
const oldAcc=V.Account;V.Account=()=>oldAcc()+(db&&!user?`<p><button onclick="reset()">Forgot password</button> <button onclick="go('Home')">Continue as guest</button></p>`:"");
function reset(){const e=$("e").value;if(!e)return alert("Type your email first");firebase.auth().sendPasswordResetEmail(e).then(()=>alert("Reset link sent")).catch(oops)}
const oldDraw=draw;draw=()=>{oldDraw();prefs();if(tab!=="Home")return;const g=S.goal||4,h=(S.log?.[day()]||0)/60;$("hero")?.insertAdjacentHTML("beforeend",`<br>⏱️ Today: ${h.toFixed(1)} of ${g} hours`);
};
draw();
document.head.insertAdjacentHTML("beforeend",`<style>.typing i{display:inline-block;width:9px;height:9px;margin:0 3px;border-radius:50%;background:var(--gold);animation:blink 1.2s ease-in-out infinite}.typing i:nth-child(2){animation-delay:.2s}.typing i:nth-child(3){animation-delay:.4s}@keyframes blink{0%,100%{opacity:.15}50%{opacity:1}}</style>`);
{const d=draw;draw=()=>{d();if(tab==="Ask AI"&&busy){const q=$("q");q.insertAdjacentHTML("beforebegin",`<div class="msg typing" role="status" aria-label="Amy is thinking"><i></i><i></i><i></i></div>`);q.scrollIntoView({block:"nearest"})}}}
V["Current Affairs"]=()=>{fetch("news.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{if(tab==="Current Affairs")$("view").innerHTML=box(`<b>${esc(j.date)}</b><br>Last updated ${esc(j.time||"")} · Source: PIB`)+j.items.map(n=>box(`<a target="_blank" rel="noopener" href="${esc(n.link)}">${esc(n.title)}</a>${n.time?"<br><small>"+esc(n.time)+"</small>":""}`)).join("")+`<button onclick="award('ca',20)">I read today's news</button>`}).catch(()=>{if(tab==="Current Affairs")$("view").innerHTML="Daily headlines appear after you deploy on GitHub and run the update."});return "Loading"};
document.querySelector("footer").innerHTML="Created by Sanzy<br>Current affairs refreshes daily at 00:00 IST";
import("./amy.js?v=2").catch(e=>alert("Amy file problem: "+e.message));
{
const U="https://www.gstatic.com/firebasejs/12.4.0/";
let model;
const load=async()=>{
const {initializeApp}=await import(U+"firebase-app.js");
const C=await import(U+"firebase-app-check.js");
const A=await import(U+"firebase-ai.js");
const app=initializeApp(FIREBASE,"amy2");
C.initializeAppCheck(app,{provider:new C.ReCaptchaEnterpriseProvider("6Legr1IuAAAAAMoRahcfiTZn2cuSSoRnDaO0u3ut"),isTokenAutoRefreshEnabled:true});
return A.getGenerativeModel(A.getAI(app,{backend:new A.GoogleAIBackend()}),{model:"gemini-3.8-flash"});
};
aiReady.then(()=>{ai=async m=>{
try{model=model||await load();return {text:(await model.generateContent(m)).response.text()}}
catch(e){return {text:"Error: "+e.message}}
}});
}
