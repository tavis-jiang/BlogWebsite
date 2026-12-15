import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

function render(catalog) {
  const e=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const d=catalog.courses;
  const rows=d.map(c=>'<li id="board-'+e(c.id)+'" class="board-row" data-id="'+e(c.id)+'" data-group="'+e(c.group)+'" data-search="'+e([c.name,c.desc,c.scope,c.keywords,...(c.units||[]).map(l=>l[0]),...c.links.map(l=>l[0])].join(' '))+'">'+
    '<article class="board-course"><span class="board-n" aria-hidden="true">'+e(c.n)+'</span><div class="board-info">'+
    '<header class="board-row-head"><h2><a href="'+e(c.url)+'" class="board-title">'+e(c.name)+'<span class="board-go" aria-hidden="true">↗</span></a></h2><span class="board-badge">'+e(c.group==='finals'?'期末复习':'长期学习')+'</span></header>'+
    '<p class="board-desc">'+e(c.desc)+'</p><p class="board-scope"><strong>已上线 '+c.count+' '+e(c.unit)+'</strong> <span>'+e(c.scope)+'</span></p>'+
    (c.links.length?'<ul class="board-links" aria-label="'+e(c.name)+'快捷入口">'+c.links.map(([label,href,kind])=>'<li><a href="'+e(href)+'"><span class="board-link-kind">'+e(kind)+'</span> '+e(label)+'</a></li>').join('')+'</ul>':'')+
    (c.units?'<details class="board-units"><summary>按章节打开</summary><ol>'+c.units.map(([label,href])=>'<li><a href="'+e(href)+'">'+e(label)+'</a></li>').join('')+'</ol></details>':'')+
    '</div><button type="button" class="board-star board-js" aria-pressed="false" data-id="'+e(c.id)+'" data-title="'+e(c.name)+'" aria-label="收藏 '+e(c.name)+'">☆</button></article></li>').join('\n');
  return '<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Tavis 的课程资料看板。按课程寻找正文、题面、专题和下载，显示实际已上线范围。"><link rel="canonical" href="https://tavisj.top/finals-study/"><title>学习资料看板 · Tavis</title><link rel="stylesheet" href="/finals-study/board.css"><script src="/finals-study/board.js" defer></script></head><body><a class="board-skip" href="#board-list">跳到课程列表</a><main class="board-shell"><nav class="board-nav"><a href="/">TAVIS</a><a href="/project-gallery/">项目</a></nav><header class="board-hero"><p class="board-kicker">STUDY BOARD</p><h1>学习资料看板</h1><p>点课程名进教材，点下方链接直达章节、题目和下载。看板只整理入口，不缩写正文。</p></header>'+
  '<div class="board-controls board-js"><div class="board-filters" role="group" aria-label="按资料用途筛选"><button data-filter="all" aria-pressed="true">全部 <span>'+d.length+'</span></button><button data-filter="finals" aria-pressed="false">期末复习 <span>'+d.filter(c=>c.group==='finals').length+'</span></button><button data-filter="long" aria-pressed="false">长期学习 <span>'+d.filter(c=>c.group==='long').length+'</span></button><button data-filter="favorites" aria-pressed="false">已收藏 <span id="board-fav-count">0</span></button></div><label class="board-search" for="board-search"><span>搜索资料</span><input id="board-search" type="search" placeholder="比如：功率谱、采样、最小二乘" autocomplete="off"></label></div>'+
  '<p class="board-status board-js" id="board-status" role="status">显示 '+d.length+' / '+d.length+' 门</p><ul class="board-list" id="board-list" aria-label="课程资料">'+rows+'</ul><div id="board-empty" class="board-empty board-js" hidden><p>没有符合条件的资料。</p><button type="button" id="board-reset">查看全部</button></div>'+
  '<details class="board-coverage"><summary>「已上线」是什么意思？</summary><p>这里记的是现在能打开的章节或课数，不表示老师的课件、录音、题库或期末范围已经收齐。原有正文、插图、题目和下载各留在原处，只有这个入口汇总它们。</p><p>修订先对照原文件，再核对章节、插图、公式、题目和原链接。没有对照过的内容，不标成完整。需要分文件时保留原件，不能用摘要顶替。</p></details>'+
  '<footer class="board-footer"><span>覆盖核对：<time datetime="'+e(catalog.checked)+'">'+e(catalog.checked)+'</time></span><span class="board-js">★ 收藏只保存在当前浏览器</span></footer></main></body></html>\n';
}

const path='public/finals-study/';
const catalog=JSON.parse(readFileSync(path+'board-catalog.json','utf8'));
const floor={comms:9,micro:4,dsp:8,hdl:8,ml:10,linear:43,engram:6};
const origins=new Set(['https://tavisj.top','https://tavis-jiang.github.io']);
const used=new Set();
for(const c of catalog.courses){
  if(!/^[a-z0-9-]+$/.test(c.id)||used.has(c.id)||!['finals','long'].includes(c.group))throw new Error('Invalid/duplicate board ID: '+c.id);
  used.add(c.id);
  if(!Number.isInteger(c.count)||c.count<(floor[c.id]||1))throw new Error('Previously published range reduced: '+c.id);
  if(typeof c.scope!=='string'||!c.scope.trim()||!c.name)throw new Error('Missing coverage text: '+c.id);
  if(c.units&&c.units.length!==c.count)throw new Error('Chapter list no longer matches coverage: '+c.id);
  for(const url of [c.url,...c.links.map(p=>p[1]),...(c.units||[]).map(p=>p[1])]){
    const u=new URL(url);
    if(!origins.has(u.origin)||u.username||u.password)throw new Error('Not a public study origin: '+url);
    if(u.origin==='https://tavisj.top'){
      const where=join('public',decodeURIComponent(u.pathname));
      if(!(existsSync(where)&&(!u.pathname.endsWith('/')||existsSync(join(where,'index.html')))))throw new Error('Missing local study resource: '+url);
    }
  }
}
for(const id of Object.keys(floor))if(!used.has(id))throw new Error('Missing previously published course: '+id);
const generated=render(catalog);
const target=path+'index.html';
if(process.argv.includes('--write'))writeFileSync(target,generated);
else if(readFileSync(target,'utf8')!==generated)throw new Error('Study board does not match the catalog. Run npm run study:board -- --write.');
console.log('Study board verified: '+used.size+' courses; no formerly published course, listed chapters or local resource lost.');
