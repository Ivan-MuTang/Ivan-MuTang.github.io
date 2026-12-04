'use strict';
(()=>{
 const $=id=>document.getElementById(id),dialog=$('manual-search-dialog'),input=$('manual-search-input'),status=$('manual-search-status');
 const toc=$('toc-links'),mobileToc=$('mobile-toc-links');
 const headings=[...document.querySelectorAll('.manual-article h2,.manual-article h3')];
 const links=new Map();
 for(const [index,heading] of headings.entries()){
  if(!heading.id)heading.id='section-'+index;
  const a=document.createElement('a');a.href='#'+encodeURIComponent(heading.id);a.textContent=heading.textContent;a.classList.toggle('sub',heading.tagName==='H3');toc.append(a);mobileToc.append(a.cloneNode(true));links.set(heading.id,a);
 }
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){for(const a of links.values())a.classList.remove('active');links.get(entry.target.id)?.classList.add('active');}},{rootMargin:'-90px 0px -65% 0px'});headings.forEach(h=>observer.observe(h));}
 document.querySelectorAll('.manual-article table').forEach(table=>{if(table.closest('figure.highlight'))return;const wrap=document.createElement('div');wrap.className='table-scroll';table.before(wrap);wrap.append(table);});
 document.querySelectorAll('.manual-article img').forEach((img,i)=>{img.loading=i===0?'eager':'lazy';img.decoding='async';if(!img.closest('a')){const a=document.createElement('a');a.href=img.src;a.target='_blank';a.rel='noopener';a.title='查看原图';img.before(a);a.append(img);}});
 $('print-page').addEventListener('click',()=>window.print());
 const nav=$('manual-nav'),navButton=$('manual-nav-toggle');
 function closeNav(){nav.classList.remove('open');navButton.setAttribute('aria-expanded','false');}
 navButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');navButton.setAttribute('aria-expanded',String(open));});
 document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!navButton.contains(e.target))closeNav();});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
 let indexPromise;
 function loadIndex(){return indexPromise??=(fetch('/visionflow/search-index.json').then(r=>{if(!r.ok)throw Error('index');return r.json();}).catch(e=>{indexPromise=null;throw e;}));}
 let request=0;
 async function search(){
  const query=input.value.trim().toLocaleLowerCase(),revision=++request;const results=$('manual-search-results');results.replaceChildren();
  if(!query){status.textContent='输入关键词查找章节与参数说明';return;}
  status.textContent='正在查找…';
  try{
   const pages=await loadIndex();if(revision!==request)return;
   const words=query.split(/\s+/).filter(Boolean);
   const matches=pages.map(p=>{const title=p.title.toLocaleLowerCase(),keywords=(p.keywords||'').toLocaleLowerCase(),text=p.text.toLocaleLowerCase();const score=words.reduce((n,w)=>n+(title.includes(w)?12:0)+(keywords.includes(w)?6:0)+(text.includes(w)?1:0),0);return {p,score,match:words.every(w=>title.includes(w)||keywords.includes(w)||text.includes(w))};}).filter(r=>r.match).sort((a,b)=>b.score-a.score).slice(0,25);
   status.textContent=matches.length?'找到 '+matches.length+' 个相关章节':'没有找到结果，试试“阈值”“比例尺”“跨取图”或“计数”。';
   for(const {p} of matches){const li=document.createElement('li'),a=document.createElement('a'),title=document.createElement('strong'),section=document.createElement('small'),excerpt=document.createElement('p');a.href=p.url;title.textContent=p.title;section.textContent=p.group;let at=p.text.toLocaleLowerCase().indexOf(words[0]);at=Math.max(0,at-30);excerpt.textContent=(at?'…':'')+p.text.slice(at,at+135)+(p.text.length>at+135?'…':'');a.append(title,section,excerpt);li.append(a);results.append(li);}
  }catch{if(revision===request)status.textContent='搜索暂时不可用，请使用章节导航，或稍后重试。';}
 }
 function openSearch(){closeNav();dialog.showModal();input.focus();search();}
 $('manual-search-open').addEventListener('click',openSearch);$('manual-search-close').addEventListener('click',()=>dialog.close());
 input.addEventListener('input',search);
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
 document.addEventListener('keydown',event=>{const editing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable;if((event.key==='/'&&!editing)||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k')){event.preventDefault();if(!dialog.open)openSearch();}if(event.key==='Escape')closeNav();});
})();
