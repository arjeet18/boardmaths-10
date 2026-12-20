(()=>{
  const navigation=window.boardMathsPdfNavigation||{}, catalog=window.boardMathsPdfCatalog||[];
  const cache=new Map();
  function normalize(s){return String(s||'').normalize('NFKD').toLowerCase().replace(/\b([a-z])\s*\.\s*([a-z])\s*\.?\s*([a-z])?\.?\b/g,(_,a,b,c)=>a+b+(c||'')).replace(/[^a-z0-9]+/g,' ').trim()}
  function matches(text,q){
    const a=' '+text+' ', b=' '+q+' ';
    if(text===q)return 120;
    if(a.includes(b))return 75;
    if(q.length>=3&&text.includes(q))return 55;
    const words=q.split(' ').filter(Boolean);
    if(words.length>1&&words.every(w=>a.includes(' '+w+' ')))return 35;
    return 0;
  }
  function links(ids,q,all=false){
    const key=normalize(q);
    return ids.flatMap(id=>[...(navigation[id]?.chapters||[]),...(all?[]:navigation[id]?.topics||[])].flatMap(c=>{
      const score=all?1:Math.max(matches(normalize(c.title),key),...c.aliases.map(a=>matches(normalize(a),key)-2));
      return score>0?[{id,page:c.page,title:c.title,kind:'chapter',score:score+140+(navigation[id]?.topics?.includes(c)?25:0)}]:[];
    })).sort((a,b)=>b.score-a.score||a.page-b.page);
  }
  async function load(id){
    if(!cache.has(id))cache.set(id,fetch('pdf-search-index/'+encodeURIComponent(id)+'.json?v=2').then(r=>{if(!r.ok)throw Error('Search index unavailable');return r.json()}).then(j=>j.pages.map(p=>({...p,norm:normalize(p.text)}))).catch(e=>{cache.delete(id);throw e}));
    return cache.get(id);
  }
  function excerpt(text,q){
    const words=q.trim().toLowerCase().split(/\s+/).filter(w=>w.length>2);
    const lower=text.toLowerCase(); let at=lower.indexOf(q.toLowerCase());if(at<0)at=words.reduce((a,w)=>a>=0?a:lower.indexOf(w),-1);
    if(at<0)at=0;const start=Math.max(0,at-38),end=Math.min(text.length,start+145);return (start?'…':'')+text.slice(start,end).trim()+(end<text.length?'…':'');
  }
  async function search(ids,query,limit=35){
    const q=normalize(query);if(!q)return {results:[],failed:false};
    const chapters=links(ids,query),hitPages=new Set(chapters.map(x=>x.id+':'+x.page));
    const outcomes=await Promise.allSettled(ids.map(async id=>(await load(id)).flatMap(p=>{
      if((p.page<=2&&!id.startsWith("en-")&&!id.startsWith("study"))||hitPages.has(id+':'+p.page))return [];
      const score=matches(p.norm,q);
      if(!score)return [];
      return [{id,page:p.page,title:'Page '+p.page,kind:'text',score,excerpt:excerpt(p.text,query)}];
    })));
    const hits=outcomes.flatMap(o=>o.status==='fulfilled'?o.value:[]).sort((a,b)=>b.score-a.score||a.page-b.page);
    return {results:[...chapters,...hits].slice(0,limit),failed:outcomes.some(o=>o.status==='rejected')};
  }
  function makeResult(item,library=false){
    const e=document.createElement(library?'a':'button');e.className='pdf-result';if(library)e.href='pdf-reader.html?doc='+encodeURIComponent(item.id)+'&page='+item.page;else e.type='button';
    const inner=document.createElement('span'), title=document.createElement('strong');title.textContent=item.title;inner.append(title);
    if(library||item.excerpt){const detail=document.createElement('small');if(library){const doc=catalog.find(d=>d.id===item.id);detail.textContent=(doc?.title||item.id)+(item.excerpt?' · '+item.excerpt:'')}else detail.textContent=item.excerpt;inner.append(detail)}
    const page=document.createElement('span');page.className='pdf-result-page';page.textContent='p. '+item.page+' →';e.append(inner,page);return e;
  }
  window.boardMathsSearch={search,chapters:ids=>links(ids,'',true).sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id)||a.page-b.page),makeResult,normalize};
})();
