// Cloudflare Worker. Secrets: ANTHROPIC_API_KEY, FIREBASE_WEB_KEY. Variable: SITE (https://yourname.github.io)
export default { async fetch(req, env) {
  const h = {"Access-Control-Allow-Origin": env.SITE, "Access-Control-Allow-Headers": "Authorization"};
  if (req.method === "OPTIONS") return new Response(null, {headers: h});
  const idToken = (req.headers.get("Authorization") || "").slice(7);
  const who = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + env.FIREBASE_WEB_KEY, {method: "POST", body: JSON.stringify({idToken})});
  if (!who.ok) return new Response("Log in first", {status: 401, headers: h});
  const {question} = await req.json();
  const r = await fetch("https://api.anthropic.com/v1/messages", {method: "POST",
    headers: {"x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json"},
    body: JSON.stringify({model: "claude-sonnet-5-6", max_tokens: 4000, tools: [{type: "web_search_20250305", name: "web_search", max_uses: 3}], messages: [{role: "user", content: String(question).slice(0, 20000)}]})});
  const j = await r.json();
  return Response.json({answer: j.content?.map(c => c.text || "").join("") || "Sorry, I could not answer that. Try again."}, {headers: h});
}};
