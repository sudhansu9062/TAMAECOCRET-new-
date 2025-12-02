// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
if(navToggle && mainNav){
  navToggle.addEventListener('click', ()=>{
    mainNav.classList.toggle('show');
  });
}

// Accordion behavior for FAQ
document.querySelectorAll('.acc-item').forEach(btn => {
  btn.addEventListener('click', ()=>{
    const panel = btn.nextElementSibling;
    const open = panel.style.display === 'block';
    // close all panels
    document.querySelectorAll('.acc-panel').forEach(p=>p.style.display='none');
    document.querySelectorAll('.acc-item .acc-icon').forEach(i=>i.textContent='+');
    if(!open){
      panel.style.display = 'block';
      btn.querySelector('.acc-icon').textContent = '−';
    }
    else{
      panel.style.display = 'none';
      btn.querySelector('.acc-icon').textContent = '+';
    }
  });
});

// Set current year in footer
const yearSpan = document.getElementById('year');
if(yearSpan) yearSpan.textContent = new Date().getFullYear();

// Smooth scrolling for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const targetId = this.getAttribute('href').slice(1);
    if(!targetId) return; // allow # or top anchors
    const target = document.getElementById(targetId);
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth',block:'start'});
      // close mobile nav if open
      if(mainNav && mainNav.classList.contains('show')) mainNav.classList.remove('show');
    }
  });
});

// IntersectionObserver based reveal animations
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      // if the element has data-once, unobserve after first reveal
      if(entry.target.dataset.once === 'true') revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.12});

document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Count-up animation for the stat number (reads leading number from text)
function animateStatNumber(el){
  if(!el) return;
  const text = el.textContent || '';
  const m = text.match(/(\d{1,3})/);
  if(!m) return;
  const target = parseInt(m[1],10);
  let start = 0;
  const duration = 900; // ms
  const startTime = performance.now();
  function step(now){
    const t = Math.min(1,(now-startTime)/duration);
    const value = Math.floor(t * target);
    el.textContent = value + '%';
    if(t < 1) requestAnimationFrame(step);
    else {
      // restore original display after short delay (if it contained a range like 65-70%)
      setTimeout(()=>{
        if(text.includes('-')) el.textContent = text.trim();
      },400);
    }
  }
  requestAnimationFrame(step);
}

// when stat comes into view, animate it once
const statEl = document.querySelector('.stat-number');
if(statEl){
  const stObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        animateStatNumber(statEl);
        stObserver.unobserve(statEl);
      }
    });
  },{threshold:0.4});
  stObserver.observe(statEl);
}

// Parallax effect for showcase image - lightweight and throttled
let showcaseImg = document.querySelector('.showcase-img img');
if(!showcaseImg) showcaseImg = document.querySelector('.showcase-img');
if(showcaseImg){
  let latestY = 0;
  let ticking = false;
  function onScroll(){
    latestY = window.scrollY;
    if(!ticking){
      window.requestAnimationFrame(()=>{
        const rect = showcaseImg.getBoundingClientRect();
        // compute a small translate based on element position
        const offset = (rect.top - window.innerHeight/2) * 0.08;
        showcaseImg.style.transform = `translateY(${Math.round(offset)}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  // reset on resize
  window.addEventListener('resize', ()=>{ showcaseImg.style.transform = ''; });
}

// ESG page scroll-spy: highlight quick nav and the panel in view
if(document.querySelector('.esg-grid')){
  const panels = document.querySelectorAll('.esg-panel');
  const navLinks = document.querySelectorAll('.esg-quicknav a');
  const esgObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const id = entry.target.id;
      const link = document.querySelector('.esg-quicknav a[href="#'+id+'"]');
      if(entry.isIntersecting){
        // mark link active
        navLinks.forEach(a=>a.classList.remove('active'));
        if(link) link.classList.add('active');
        // highlight panel
        panels.forEach(p=>p.classList.remove('in-view'));
        entry.target.classList.add('in-view');
      }
    });
  }, {threshold:0.45});
  panels.forEach(p=>esgObserver.observe(p));
}

// Fade-in product cards when they enter viewport
document.querySelectorAll('.card').forEach(card=>{
  card.classList.add('reveal');
  revealObserver.observe(card);
});

// Make FAQ keyboard accessible (toggle via Enter/Space)
document.querySelectorAll('.acc-item').forEach(btn=>{
  btn.setAttribute('tabindex','0');
  btn.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault(); btn.click();
    }
  });
});

// Projects page filtering functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Get filter value
    const filter = btn.getAttribute('data-filter');
    
    // Show/hide project cards
    document.querySelectorAll('.project-card').forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.5s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Add fade-in animation to project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.classList.add('reveal');
  revealObserver.observe(card);
});

// Media page filtering functionality
document.querySelectorAll('.media-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    document.querySelectorAll('.media-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Get filter value
    const filter = btn.getAttribute('data-filter');
    
    // Show/hide media items
    document.querySelectorAll('.media-item').forEach(item => {
      const category = item.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        item.style.display = 'block';
        item.style.animation = 'fadeIn 0.5s ease';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Media search functionality
const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const mediaItems = document.querySelectorAll('.media-item');
    
    mediaItems.forEach(item => {
      const title = item.querySelector('h2').textContent.toLowerCase();
      const content = item.querySelector('p').textContent.toLowerCase();
      
      if (title.includes(searchTerm) || content.includes(searchTerm)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
}

// Add reveal animation to media items
document.querySelectorAll('.media-item').forEach(item => {
  item.classList.add('reveal');
  revealObserver.observe(item);
});
