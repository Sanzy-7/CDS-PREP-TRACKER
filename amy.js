const V="https://www.gstatic.com/firebasejs/12.4.0/";
const KEY="6Legr1IuAAAAAMoRahcfiTZn2cuSSoRnDaO0u3ut";
let model;
async function load(){
  const {initializeApp}=await import(V+"firebase-app.js");
  const C=await import(V+"firebase-app-check.js");
  const A=await import(V+"firebase-ai.js");
  const app=initializeApp(FIREBASE,"amy");
  C.initializeAppCheck(app,{provider:new C.ReCaptchaEnterpriseProvider(KEY),isTokenAutoRefreshEnabled:true});
  return A.getGenerativeModel(A.getAI(app,{backend:new A.GoogleAIBackend()}),{model:"gemini-3.8-flash"});
}
async function reply(m){
  try{
    model=model||load();
    return {text:(await (await model).generateContent(m)).response.text()};
  }catch(e){return {text:"Error: "+e.message}}
}
aiReady.then(()=>{ai=reply});
