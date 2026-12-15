(() => {
  'use strict';
  const data=window.COMCAP_SITE_DATA;
  if(!data)return;
  const $=(selector,scope=document)=>scope.querySelector(selector);
  const esc=(value)=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const cite=(key,label='')=>{const source=data.sources[key];return source?'<a class="source-cite" href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(label||source.label)+' <span aria-hidden="true"></span><span class="visually-hidden"> (abre en una nueva pestaña)</span></a>':'';};
  $('#mainNav').innerHTML=data.navigation.map(item=>'<li class="nav-item"><a class="nav-link" href="'+esc(item.href)+'">'+esc(item.label)+'</a></li>').join('');
  $('#heroDescription').textContent=data.copy.hero;
  $('#aboutDescription').innerHTML=data.copy.about.map((paragraph,i)=>'<p>'+esc(paragraph)+(i===1?' '+cite('organization','Fuente: sitio de COMCAP'):'')+'</p>').join('');
  $('#servicesIntro').textContent=data.copy.servicesIntroduction;
  $('#servicesGrid').innerHTML=data.services.map(item=>'<article class="service-item" data-aos="fade-up"><span class="service-number">'+esc(item.number)+'</span><span class="service-icon" aria-hidden="true">'+esc(item.icon)+'</span><p class="service-category">'+esc(item.category)+'</p><h3>'+esc(item.title)+'</h3><p class="service-description">'+esc(item.description)+'</p>'+cite(item.source,'Consultar fuente')+'</article>').join('');
  $('#offerIntroduction').textContent=data.copy.offerIntroduction;
  $('#offerList').innerHTML=data.offer.map((item,i)=>'<article class="offer-row"><span class="offer-index">'+String(i+1).padStart(2,'0')+'</span><div class="offer-copy"><h3>'+esc(item.label)+'</h3><p>'+esc(item.detail)+'</p></div><span class="offer-category">'+esc(item.group)+'</span></article>').join('');
  $('#offerDisclaimer').innerHTML=esc(data.copy.offerDisclaimer)+' '+cite('portfolio','Consultar portafolio');
  $('#projectsIntro').textContent=data.copy.projectsIntroduction;
  $('#projectList').innerHTML=data.projects.map(item=>'<article class="project-item"><span class="project-time">'+esc(item.period)+'</span><div class="project-body"><h3>'+esc(item.title)+'</h3><p>'+esc(item.description)+'</p><p class="project-source">'+esc(item.credit)+'</p><p class="project-evidence">'+esc(item.evidence)+'</p></div><a class="button button-outline" href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(item.linkLabel+': '+item.title)+'">'+esc(item.linkLabel)+' <span aria-hidden="true"></span></a></article>').join('');
  $('#regionalContext').textContent=data.copy.regionalContext;
  $('#regionalSourceLink').href=data.sources.history.url;
  $('#filmDescription').textContent=data.copy.filmDescription;
  $('#contactDescription').textContent=data.copy.contact;
  $('#emailButton').href='mailto:'+data.organization.email;
  const phone=data.organization.phones[0];
  const whatsapp='https://wa.me/57'+esc(phone);
  $('#contactDetails').innerHTML='<a class="contact-item" href="mailto:'+esc(data.organization.email)+'"><span class="contact-item-icon" aria-hidden="true">✉</span><span><span class="contact-label">CORREO ELECTRÓNICO</span><strong>'+esc(data.organization.email)+'</strong></span><span class="contact-arrow" aria-hidden="true"></span></a><a class="contact-item" href="'+whatsapp+'" target="_blank" rel="noopener noreferrer"><span class="contact-item-icon" aria-hidden="true">◔</span><span><span class="contact-label">WHATSAPP</span><strong>+57 '+esc(phone)+'</strong></span><span class="contact-arrow" aria-hidden="true"></span></a><a class="contact-item" href="'+esc(data.organization.facebook)+'" target="_blank" rel="noopener noreferrer"><span class="contact-item-icon contact-facebook" aria-hidden="true">f</span><span><span class="contact-label">RED SOCIAL</span><strong>Facebook · COMCAP</strong></span><span class="contact-arrow" aria-hidden="true"></span></a>';

  $('#footerContact').innerHTML='<a class="footer-contact-link" href="'+esc(data.organization.facebook)+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">f</span>Facebook</a><a class="footer-contact-link" href="'+esc(data.organization.instagram)+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">◎</span>Instagram</a><a class="footer-contact-link" href="mailto:'+esc(data.organization.email)+'"><span aria-hidden="true">✉</span>'+esc(data.organization.email)+'</a><div class="footer-phone-group"><strong>+57 '+esc(phone)+'</strong><a href="'+whatsapp+'" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a></div>';
  $('#footerCopyright').innerHTML='© <span data-current-year></span> <strong>COMCAP</strong>. <span>Contenido informativo.</span>';
  document.querySelectorAll('[data-current-year]').forEach(node=>{node.textContent=String(new Date().getFullYear());});
  document.title='COMCAP | Cacao y desarrollo rural en Caquetá';
  const header=$('.site-header'),top=$('.back-to-top');
  const scroll=()=>{header.classList.toggle('is-scrolled',window.scrollY>30);top.classList.toggle('is-visible',window.scrollY>500);};
  window.addEventListener('scroll',scroll,{passive:true});scroll();
  const navigation=$('#siteNavigation');
  const menuToggle=$('.navbar-toggler');
  const setMenuOpen=open=>{navigation.classList.remove('collapsing');navigation.style.height='';navigation.classList.add('collapse');navigation.classList.toggle('show',open);header.classList.toggle('is-menu-open',open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Cerrar menú de navegación':'Abrir menú de navegación');};
  menuToggle.addEventListener('click',()=>setMenuOpen(!navigation.classList.contains('show')));
  navigation.addEventListener('click',event=>{const link=event.target.closest('.nav-link,.nav-contact');if(link){setActiveSection(link.getAttribute('href').slice(1));setMenuOpen(false);}});
  header.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation.classList.contains('show')){setMenuOpen(false);menuToggle.focus();}});
  const navLinks=[...document.querySelectorAll('#mainNav .nav-link')],contactLink=$('.nav-contact');
  const navTargets=[...navLinks.map(link=>document.querySelector(link.getAttribute('href'))),document.querySelector(contactLink.getAttribute('href'))].filter(Boolean);
  const setActiveSection=id=>{
    navLinks.forEach(link=>{const active=link.getAttribute('href')==='#'+id;link.classList.toggle('is-active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    const contactActive=contactLink.getAttribute('href')==='#'+id;contactLink.classList.toggle('is-active',contactActive);if(contactActive)contactLink.setAttribute('aria-current','location');else contactLink.removeAttribute('aria-current');
  };
  const updateActiveSection=()=>{const marker=Math.max(header.getBoundingClientRect().bottom+20,window.innerHeight*.35);const current=navTargets.filter(section=>section.getBoundingClientRect().top<=marker).at(-1);if(current)setActiveSection(current.id);};
  window.addEventListener('scroll',updateActiveSection,{passive:true});window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(navTargets.some(section=>section.id===id))setActiveSection(id);});updateActiveSection();
  const film=$('#comcapVideo'),poster=$('#videoPoster');
  const loadVideo=video=>{const source=video.querySelector('source[data-src]');if(source&&!source.src){source.src=source.dataset.src;video.load();}};
  const backgroundVideo=$('.hero-cacao-video');
  const mobileVideo=window.matchMedia('(max-width: 767.98px)');
  const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const selectBackgroundVideo=()=>{
    const source=backgroundVideo.querySelector('source');
    if(motionPreference.matches){backgroundVideo.pause();return;}
    const url=mobileVideo.matches?source.dataset.mobile:source.dataset.desktop;
    if(source.getAttribute('src')!==url){source.src=url;backgroundVideo.load();}
    backgroundVideo.play().catch(()=>{});
  };
  selectBackgroundVideo();
  mobileVideo.addEventListener('change',selectBackgroundVideo);
  motionPreference.addEventListener('change',selectBackgroundVideo);

  $('.video-trigger').addEventListener('click',async()=>{loadVideo(film);film.classList.add('is-playing');poster.classList.add('is-hidden');try{await film.play();}catch{film.classList.remove('is-playing');poster.classList.remove('is-hidden');}});
  film.addEventListener('ended',()=>{film.classList.remove('is-playing');poster.classList.remove('is-hidden');});
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('[data-aos]').forEach(element=>{element.removeAttribute('data-aos');element.removeAttribute('data-aos-delay');});}else if(window.AOS)window.AOS.init({duration:680,once:true,offset:56,easing:'ease-out-cubic'});
})();
