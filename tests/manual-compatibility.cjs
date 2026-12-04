'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const output=path.resolve(process.argv[2]||path.join(root,'public'));
const nav=JSON.parse(fs.readFileSync(path.join(root,'source/_data/visionflow.json'),'utf8'));
const index=JSON.parse(fs.readFileSync(path.join(output,'visionflow/search-index.json'),'utf8'));
const entries=nav.groups.flatMap(g=>g.items);
assert.equal(index.length,entries.length,'manual index covers every chapter');
for(const entry of entries){
 const file=path.join(output,entry.href,'index.html');assert.ok(fs.existsSync(file),entry.href);
 const html=fs.readFileSync(file,'utf8');assert.ok(html.includes('manual-header')&&html.includes('aria-current="page"'),entry.href);
 assert.ok(!html.includes('data-lazy-src='),'manual does not require theme lazyload');
 for(const match of html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)){
  const route=decodeURIComponent(match[1]);const target=path.join(output,route,route.endsWith('/')?'index.html':'');assert.ok(fs.existsSync(target),entry.href+' -> '+route);
 }
 const record=index.find(p=>p.url===entry.href);assert.ok(record&&record.title&&record.text.length>80,entry.href+' searchable');
}
const globalIndex=JSON.parse(fs.readFileSync(path.join(output,'site-search.json'),'utf8'));
assert.ok(globalIndex.length>entries.length,'site search includes existing public articles');
assert.ok(globalIndex.every(p=>p.title&&p.url.startsWith('/')&&!p.url.startsWith('//')),'search URLs are same-site paths');
const api=fs.readFileSync(path.join(root,'source/visionflow/api/index.md'),'utf8').match(/```json\s+([\s\S]*?)```/)[1];
const example=JSON.parse(api);assert.equal(example.counts.total,example.counts.ok+example.counts.ng);
assert.ok(fs.existsSync(path.join(output,'sk3sbo/index.html')),'legacy published route is retained');
console.log('Manual checks passed: '+entries.length+' chapters, navigation, local assets/links, public search, JSON example and legacy route.');
