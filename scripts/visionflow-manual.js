'use strict';

function plain(html){return String(html||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&(?:nbsp|#160);/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();}
function visible(page){return page.published!==false&&!page.hidden&&!page.noindex;}
hexo.extend.generator.register('visionflow-search',function(locals){
 const pages=locals.pages.toArray().filter(p=>visible(p)&&p.layout==='visionflow');
 const index=pages.map(p=>({title:p.title,url:hexo.config.root.replace(/\/$/,'')+'/'+p.path.replace(/^\/+/,'').replace(/index\.html$/,''),group:p.manual_group||'',keywords:p.manual_keywords||'',text:plain(p.content)}));
 return {path:'visionflow/search-index.json',data:JSON.stringify(index)};
});
// Butterfly accepts JSON indices with title/content/url. Hidden articles stay out of search.
hexo.extend.generator.register('site-local-search',function(locals){
 const entries=[...locals.posts.toArray(),...locals.pages.toArray()].filter(p=>visible(p)&&p.title&&/(?:\.html|\/)$/.test(p.path)).map(p=>({title:p.title||'',content:plain(p.content),url:hexo.config.root.replace(/\/$/,'')+'/'+p.path.replace(/^\/+/,'').replace(/index\.html$/,'')}));
 return {path:'site-search.json',data:JSON.stringify(entries)};
});

// Preserve the published download article's former short link.
hexo.extend.generator.register('legacy-release-link',locals=>{const post=locals.posts.toArray().find(p=>p.source==='_posts/Releases.md');if(!post||post.path.replace(/^\/+/, '')==='sk3sbo/index.html'||post.path.replace(/^\/+/, '')==='sk3sbo/')return [];const target='/'+post.path.replace(/^\/+/, '').replace(/index\.html$/,'');return {path:'sk3sbo/index.html',data:'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url='+target+'"><link rel="canonical" href="'+hexo.config.url.replace(/\/$/,'')+target+'"><title>页面已迁移</title></head><body><a href="'+target+'">继续访问原文章</a></body></html>'};});

// The manual uses native image loading, independently of Butterfly's lazyload runtime.
hexo.extend.filter.register('after_render:html',html=>{
 if(!html.includes('class="manual-header"'))return html;
 return html.replace(/<img\b[^>]*>/gi,tag=>tag.includes('data-lazy-src=')?tag.replace(/\ssrc\s*=\s*(?:"[^"]*"|'[^']*')/i,'').replace(/\sdata-lazy-src=/i,' src=').replace(/>$/,' loading="lazy" decoding="async">'):tag);
},9999);

// Native loading avoids an extra external lazyload dependency for the existing blog.
hexo.extend.filter.register('after_render:html',html=>html.replace(/<img\b[^>]*>/gi,tag=>/\bloading=/.test(tag)?tag:tag.replace(/>$/,' loading="lazy" decoding="async">')),10000);
