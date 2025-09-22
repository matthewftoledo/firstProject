// Simple reveal-on-scroll
document.addEventListener('DOMContentLoaded', function(){
  const revealEls = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    })
  },{threshold:0.12});
  revealEls.forEach(el=>obs.observe(el));

  // Project filter (if present)
  const filterBar = document.querySelector('.filters');
  if(filterBar){
    filterBar.addEventListener('click', (ev)=>{
      const btn = ev.target.closest('.filter-btn');
      if(!btn) return;
      const tag = btn.dataset.tag || 'all';
      Array.from(filterBar.querySelectorAll('.filter-btn')).forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const cards = document.querySelectorAll('.project-card');
      cards.forEach(card=>{
        const tags = (card.dataset.tags||'').split(',');
        if(tag==='all' || tags.includes(tag)){
          card.style.display='block';
          requestAnimationFrame(()=>{card.classList.add('visible')});
        } else {
          card.style.display='none';
        }
      })
    })
  }
});
