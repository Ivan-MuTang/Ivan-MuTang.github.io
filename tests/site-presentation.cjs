'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),output=path.resolve(process.argv[2]||path.join(root,'public'));
const read=name=>fs.readFileSync(path.join(output,name),'utf8');
const homepage=read('index.html');
assert.ok(homepage.includes('company-home')&&homepage.includes('company-hero'),'corporate homepage rendered');
for(const route of ['products','applications','downloads','contact']){
 const html=read(route+'/index.html');assert.ok(html.includes('company-document')&&html.includes('company-footer-grid'),route);
}
const posts=JSON.parse(fs.readFileSync(path.join(root,'db.json'),'utf8')).models.Post;
const hidden=posts.filter(p=>p.hidden),visible=posts.filter(p=>!p.hidden&&p.published!==false);
const surfaces=['index.html','site-search.json','content.json','sitemap.xml','atom.xml','archives/index.html'];
for(const post of hidden){
 const route='/'+post.abbrlink+'/';
 const html=read(post.abbrlink+'/index.html');
 assert.match(html,/<meta[^>]+name="robots"[^>]+content="noindex/,'hidden route has noindex');
 for(const file of surfaces)if(fs.existsSync(path.join(output,file)))assert.ok(!read(file).includes(route),post.source+' excluded from '+file);
}
for(const post of visible)assert.ok(fs.existsSync(path.join(output,post.abbrlink+'/index.html')),post.source+' remains accessible');
const latest=visible.filter(p=>!p.noindex).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,3);
for(const post of latest)assert.ok(homepage.includes('href="/'+post.abbrlink+'/"'),'latest public article automatically listed');
assert.equal((homepage.match(/class="latest-card"/g)||[]).length,3,'three automatic resource cards');
console.log(`Site checks passed: corporate pages, ${hidden.length} hidden routes, ${visible.length} public routes and automatic latest resources.`);
