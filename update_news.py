import json,re,datetime,urllib.request,xml.etree.ElementTree as ET
IST=datetime.timezone(datetime.timedelta(hours=5,minutes=30))
url="https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3"
raw=urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0"}),timeout=30).read()
words=r"\b(defence|army|navy|naval|air force|iaf|drdo|isro|missile|exercise|military|security|border|summit|treaty|agreement|bilateral|cabinet|parliament|supreme court|economy|rbi|gdp|award|space|satellite|climate|sports)\b"
items=[]
for i in ET.fromstring(raw.strip()).iter("item"):
    n={k:(i.findtext(t) or "").strip() for k,t in (("title","title"),("link","link"),("time","pubDate"))}
    n["score"]=len(re.findall(words,n["title"],re.I))
    if n["title"]: items.append(n)
assert items,"feed returned nothing"
picked=sorted([n for n in items if n["score"]],key=lambda n:-n["score"]) or items
now=datetime.datetime.now(IST)
json.dump({"date":now.strftime("%d %B %Y"),"time":now.strftime("%H:%M IST"),"items":picked[:20]},open("news.json","w"))
