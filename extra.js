const f2=()=>{S.log||={};S.back||=[];S.pyq||={};S.start||=day()};
let nm=()=>user.displayName||"Aspirant-"+user.uid.slice(0,5);
save=function(){f2();try{localStorage.setItem(key(),JSON.stringify(S))}catch(e){}
 if(db&&user){db.doc("users/"+user.uid).set({email:user.email||user.phoneNumber,state:JSON.stringify(S)},{merge:true});db.doc("board/"+user.uid).set({name:nm(),xp:S.xp})}};
const hrs=d=>((S.log[d]||0)/60).toFixed(1);
V["My Prep"]=()=>{f2();const n=Math.round((new Date(day())-new Date(S.start))/864e5),all=Object.values(SYL).flat();
 return box(`Day ${n} of your journey`)+box(`Syllabus: ${all.filter(x=>S.syl[x]).length}/${all.length} topics`)+box(`Backlogs: ${S.back.length}. Mocks: ${S.mocks.length}. Mistakes saved: ${S.notes.length}`)+"<h3>Last 7 days</h3>"+[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return box(`${day(d)}: ${hrs(day(d))} hours`)}).join("")};
V.Timer=()=>{f2();return `<div id="clock">00:00</div><p>Today: ${hrs(day())} hours. Focus 25 minutes or more to earn 40 XP once a day.</p><button onclick="timer()">${S.t0?"Stop and save":"Start focus"}</button>`};
function timer(){f2();if(!S.t0)S.t0=Date.now();else{const m=Math.min(180,Math.floor((Date.now()-S.t0)/6e4));S.log[day()]=(S.log[day()]||0)+m;delete S.t0;if(m>=25)award("focus",40)}save();draw()}
V.Backlogs=()=>{f2();return `<input id="b" placeholder="Topic you missed"><button onclick="if($('b').value){S.back.push($('b').value);save();draw()}">Add backlog</button>`+S.back.map((x,i)=>box(`${esc(x)} <button onclick="S.back.splice(${i},1);award('back',20);save();draw()">Cleared</button>`)).join("")};
const papers=V.Papers;
V.PYQs=()=>{f2();let h=papers()+"<p>Tick each paper after solving it.</p>";for(let y=2025;y>=2016;y--)h+=box(`<b>${y}</b><br>`+["I English","I GK","II English","II GK"].map(p=>{const k=y+" "+p;return `<label><input type="checkbox" ${S.pyq[k]?"checked":""} onchange="S.pyq['${k}']=this.checked;save()"> CDS ${p}</label> `}).join(""));return h};
delete V.Papers;
V["Current Affairs"]=()=>{fetch("news.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{if(tab==="Current Affairs")$("view").innerHTML=`<p>Updated ${esc(j.date)}. Source: PIB.</p>`+j.items.map(n=>box(`<a target="_blank" rel="noopener" href="${esc(n.link)}">${esc(n.title)}</a>`)).join("")+`<button onclick="award('ca',20)">I read today's news</button>`}).catch(()=>{$("view").innerHTML="No news yet. Run the daily update on GitHub."});return "Loading"};
V.Account=()=>{if(!db)return box("Demo mode. Add your Firebase config to turn on sign-in.");if(user)return box(esc(user.email||user.phoneNumber))+`<button onclick="firebase.auth().signOut()">Log out</button>`;
 return `<button onclick="google()">Continue with Google</button><h3>Phone</h3><input id="ph" type="tel" placeholder="+91XXXXXXXXXX"><button onclick="sendOtp()">Send OTP</button><input id="otp" placeholder="6-digit OTP"><button onclick="checkOtp()">Verify OTP</button><div id="cap"></div><h3>Email</h3><input id="e" type="email" placeholder="Email"><input id="p" type="password" placeholder="Password"><button onclick="login('signInWithEmailAndPassword')">Log in</button> <button onclick="login('createUserWithEmailAndPassword')">Create account</button>`};
let conf,cap;const oops=e=>alert(e.message);
function google(){firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(oops)}
function sendOtp(){cap?.clear();cap=new firebase.auth.RecaptchaVerifier("cap",{size:"invisible"});firebase.auth().signInWithPhoneNumber($("ph").value,cap).then(c=>{conf=c;alert("OTP sent")}).catch(oops)}
function checkOtp(){if(!conf)return alert("Send the OTP first");conf.confirm($("otp").value).catch(oops)}
let today=day();setInterval(()=>{if(day()!==today){today=day();draw()}if(S.t0&&$("clock")){const s=Math.floor((Date.now()-S.t0)/1000);$("clock").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}},1000);
f2();draw();
