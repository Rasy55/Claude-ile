const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.route(/fonts\./,r=>r.abort());await p.goto(require('../lib').GAME);await p.click('#startBtn');
console.log(await p.evaluate(()=>{const d=hops(0);return JSON.stringify(G.cities.map(c=>[c.id,c.name,c.k,d[c.id],c.pop,c.gar]))}));await b.close()})();
