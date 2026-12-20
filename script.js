const data = window.SITE_CONTENT || {};
const $ = (s, root=document) => root.querySelector(s);
const safe = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderBlogs(filter='All') {
  const items = (data.blogs || []).filter(x => filter === 'All' || x.category === filter);
  $('#blog-grid').innerHTML = items.map((x,i)=>`<article class="blog-card glass"><div class="card-top"><span class="mini-tag">${safe(x.category)}</span><span class="small-muted">${safe(x.date)}</span></div><div class="blog-index">0${i+1}</div><h3>${safe(x.title)}</h3><p>${safe(x.excerpt)}</p><div class="card-bottom"><span>${safe(x.tag)} · ${safe(x.read)}</span><a href="${safe(x.url)}" aria-label="Read ${safe(x.title)}">↗</a></div></article>`).join('');
}
$('#project-grid').innerHTML = (data.projects||[]).map(x=>`<article class="project-card"><div class="project-top"><span>${safe(x.number)} / ${safe(x.type)}</span><span class="project-arrow">↗</span></div><div class="project-graphic"><div class="graphic-ring"></div><div class="graphic-core">${safe(x.number)}</div></div><h3>${safe(x.title)}</h3><p>${safe(x.description)}</p><div class="chips">${(x.stack||[]).map(t=>`<span>${safe(t)}</span>`).join('')}</div></article>`).join('');
$('#app-grid').innerHTML = (data.apps||[]).map(x=>`<article class="app-card glass"><div class="app-card-top"><span class="app-icon">${safe(x.icon)}</span><span class="status">${safe(x.status)}</span></div><div class="mini-tag">${safe(x.type)}</div><h3>${safe(x.title)}</h3><p>${safe(x.description)}</p><span class="app-more">MORE DETAILS SOON ↗</span></article>`).join('');
$('#material-list').innerHTML = (data.materials||[]).map(x=>`<a class="material-item" href="${safe(x.url)}"><span class="material-icon">${safe(x.icon)}</span><span class="material-copy"><small>${safe(x.type)}</small><strong>${safe(x.title)}</strong><em>${safe(x.detail)}</em></span><span class="material-arrow">↗</span></a>`).join('');
renderBlogs();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderBlogs(b.dataset.filter)}));
const p=data.profile||{}; if(p.email){$('#email-link').href=`mailto:${p.email}`;$('#email-link').innerHTML=`${safe(p.email)} <span>↗</span>`;} if(p.linkedin)$('#linkedin-link').href=p.linkedin;if(p.github)$('#github-link').href=p.github;
$('#year').textContent=new Date().getFullYear();
$('#menu').addEventListener('click',()=>$('#nav').classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(max>0?scrollY/max*100:0)+'%'});
const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section,.quote-band').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
