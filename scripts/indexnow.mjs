// Tell IndexNow search engines (Bing, Yandex and others; Bing feeds Copilot) that pages have changed.
// Run after a deploy, once the key file below is live:  npm run indexnow
// Optionally pass specific URLs:  npm run indexnow -- https://dubaidemolitionwaste.com/services
const HOST = 'dubaidemolitionwaste.com';
const KEY = 'c391ced9c81d61bfe7f72ceb1a3b6f1f'; // must match public/c391ced9c81d61bfe7f72ceb1a3b6f1f.txt

const keyLocation = `https://${HOST}/${KEY}.txt`;
const check = await fetch(keyLocation);
if (!check.ok || (await check.text()).trim() !== KEY) {
  console.error(`Key file not live at ${keyLocation}. Deploy first, then run this again.`);
  process.exit(1);
}

let urlList = process.argv.slice(2);
if (!urlList.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 400) process.exit(1);
