import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {slides,sources} from '../slides.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(slides.length,30);
assert.deepEqual(['认识 AI','使用 AI','边界与协同'].map(c=>slides.filter(s=>s.chapter===c).length),[9,12,9]);
assert.equal([...html.matchAll(/<section class="slide /g)].length,30);
assert.equal(new Set(slides.map(s=>s.id)).size,30);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]); assert.equal(ids.length,new Set(ids).size,'重复DOM id');
for(const s of slides){assert(html.includes(`id="${s.id}"`));for(const k of s.refs)assert(sources[k]);}
const resources=[...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1]).filter(x=>!/^https?:|^data:/.test(x));
for(const r of resources)assert(fs.existsSync(path.join(root,decodeURIComponent(r.split('?')[0]))),`本地资源缺失 ${r}`);
for(const name of ['大纲.md','文档说明.md']){const md=fs.readFileSync(path.join(root,name),'utf8');for(const s of slides)assert(md.includes(`${s.id.slice(1)}｜${s.title}`),`${name} 页码不同步 ${s.id}`);}
assert(html.includes('真实案例'));assert(html.includes('非模型输出、实际分词'));assert(html.includes('不是历史对话记录'));
const banned=/九十多份|小刘|农庄|time-chart|draft-time|47 分钟|80分钟|练习材料\.md/;
assert(!banned.test(html),'当前版仍含已撤回的练习或假设数字');
assert(!html.includes('/Users/'));assert(!html.includes('活动海报'));
for(const name of ['大纲.md','文档说明.md','案例说明.md','来源与阅读索引.md']){
  const text=fs.readFileSync(path.join(root,name),'utf8');
  assert(!/\/Users\/|WECOM_CLI_|access_token|api_key=/i.test(text),`不应包含本地路径或凭据 ${name}`);
}
assert(fs.existsSync(path.join(root,'case-source.md')),'缺少可独立重建的案例源');
for(const name of ['大纲.md','文档说明.md','案例说明.md'])assert(!banned.test(fs.readFileSync(path.join(root,name),'utf8')),`当前文档仍含旧练习 ${name}`);
const icons=[...html.matchAll(/data-lucide="([^"]+)"/g)].map(m=>m[1]);
const {createRequire}=await import('node:module');const require=createRequire(import.meta.url);const lucide=require('../vendor/lucide.js');
for(const name of icons){const key=name.split('-').map(p=>p[0].toUpperCase()+p.slice(1)).join('');assert(lucide.icons[key],`图标缺失 ${name}`);}
console.log(JSON.stringify({ok:true,slides:30,chapters:[9,12,9],localResources:resources.length,icons:icons.length,uniqueIcons:new Set(icons).size,markdownPageIndex:'30页双向一致'}));
