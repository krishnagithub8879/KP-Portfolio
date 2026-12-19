const projects = [
  {title:'JalSetu',category:'Web Application',meta:'WEB APPLICATION',description:'A citizen water-issue reporting and tracking platform where residents submit reports and follow progress through Reported, In Progress, and Resolved.',tags:['React','Node.js','Express.js','MongoDB'],liveUrl:'https://jalsetu-kohl.vercel.app',githubUrl:'https://github.com/krishnagithub8879/Jalsetu',featured:true},
  {title:'More projects coming soon',category:'Learning / In progress',meta:'LEARNING / IN PROGRESS',description:"I'm building and documenting more full-stack work. New case studies, source code, and live links will be added here as they are ready.",tags:['MongoDB','Express.js','Node.js','Generative AI'],featured:false}
];

const projectGrid=document.querySelector('#project-grid');
const tagMarkup=tags=>tags.map(tag=>`<span>${tag}</span>`).join('');
const projectMarkup=project=>`<article class="project-card glass-card" data-category="${project.category}"><div class="project-thumb ${project.featured?'thumb-jalsetu':'thumb-progress'}"><span>${project.featured?'JALSETU':'IN PROGRESS'}</span><small>${project.featured?'SDG 06 · MERN STACK':'FULL-STACK DEVELOPMENT'}</small></div><div class="project-body"><div class="project-meta">${project.meta}</div><h3>${project.title}</h3><p>${project.description}</p><div class="tag-list">${tagMarkup(project.tags)}</div>${project.featured?`<div class="project-actions"><a class="button button-outline" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a><a class="button button-gradient" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Demo <span aria-hidden="true">↗</span></a></div>`:''}</div></article>`;
function renderProjects(filter='Web Application'){
  const visibleProjects=projects.filter(project=>project.category===filter);
  projectGrid.classList.toggle('single-project',visibleProjects.length===1);
  projectGrid.classList.toggle('empty-projects',visibleProjects.length===0);
  projectGrid.innerHTML=visibleProjects.length?visibleProjects.map(projectMarkup).join(''):'<div class="empty-state"><strong>More projects coming soon</strong><span>New full-stack case studies, source code, and demos will appear here.</span></div>';
}

const filterButtons=[...document.querySelectorAll('.filter-pill')];
filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(item=>{const active=item===button;item.classList.toggle('is-active',active);item.setAttribute('aria-selected',String(active));});renderProjects(button.dataset.filter);}));
renderProjects();

const header=document.querySelector('[data-header]'),progress=document.querySelector('.scroll-progress'),nav=document.querySelector('#primary-nav'),menuToggle=document.querySelector('.menu-toggle'),navLinks=[...document.querySelectorAll('.nav-link')],sections=[...document.querySelectorAll('main section[id]')];
function updateScrollState(){const maxScroll=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=`${maxScroll>0?(window.scrollY/maxScroll)*100:0}%`;header.classList.toggle('is-scrolled',window.scrollY>8);const active=sections.reduce((current,section)=>window.scrollY>=section.offsetTop-150?section.id:current,'home');navLinks.forEach(link=>link.classList.toggle('is-active',link.getAttribute('href')===`#${active}`));}
window.addEventListener('scroll',updateScrollState,{passive:true});window.addEventListener('resize',updateScrollState);updateScrollState();
function closeMenu(){nav.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');}
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});navLinks.forEach(link=>link.addEventListener('click',closeMenu));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));

const form=document.querySelector('#contact-form'),formMessage=document.querySelector('#form-message');
form.addEventListener('submit',async event=>{event.preventDefault();formMessage.className='form-message';const data=new FormData(form);if(data.get('company'))return;if(!form.checkValidity()){formMessage.textContent='Please enter your name, a valid email address, and a message.';formMessage.classList.add('is-error');form.reportValidity();return;}const endpoint=form.getAttribute('action');if(!endpoint||endpoint.includes('your-form-id')){const subject=encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`),body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);window.location.href=`mailto:prajapatikrishna435@gmail.com?subject=${subject}&body=${body}`;formMessage.textContent='Your email client is opening with the message ready to send.';formMessage.classList.add('is-success');form.reset();return;}try{const response=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Form submission failed');formMessage.textContent='Thanks — your message has been sent.';formMessage.classList.add('is-success');form.reset();}catch(error){formMessage.textContent='Something went wrong. Please email prajapatikrishna435@gmail.com directly.';formMessage.classList.add('is-error');}});
