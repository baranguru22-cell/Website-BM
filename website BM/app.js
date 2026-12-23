(() => {
  const data = window.FITZONE;
  const $ = s => document.querySelector(s);
  const photo = id => 'assets/' + id + '.jpg';
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const svgIcon = path => {
    const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('class','icon');
    svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','1.7');
    svg.setAttribute('stroke-linecap','round');
    svg.setAttribute('stroke-linejoin','round');
    svg.setAttribute('aria-hidden','true');
    const p=document.createElementNS(ns,'path'); p.setAttribute('d',path); svg.append(p);
    return svg;
  };
  if(data.logoUrl){
    document.querySelectorAll('.brand').forEach(brand=>{
      const img=el('img','brand-logo'); img.src=data.logoUrl; img.alt='FitZone Gym & Fitness';
      brand.replaceChildren(img);
    });
  }
  const program = $('#program');
  function enquire(value) {
    if (![...program.options].some(o => o.value === value)) program.add(new Option(value, value));
    program.value = value;
    $('#contact').scrollIntoView({behavior:'smooth'});
    $('#contact-form input').focus({preventScroll:true});
  }
  data.stats.forEach(([n,label]) => {
    const item=el('div','stat'); item.append(el('strong','',n),el('span','',label)); $('#stats').append(item);
  });
  const programIcons=[
    'M3 9v6 M6 6v12 M6 12h12 M18 6v12 M21 9v6',
    'M12 22s8-4 8-12a8 8 0 1 0-16 0c0 8 8 12 8 12z M9 10l2 2 4-4',
    'M12 2l-8 12h7l-1 8 10-13h-8z',
    'M8 12l3 3 6-7 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
    'M3 19l6-7 4 4 8-11 M15 5h6v6',
    'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
    'M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-3c0-4 12-4 12 0v3 M17 4c5 0 5 7 0 7 M17 14c4 0 5 2 5 6',
    'M12 21c-8-5-9-12-8-17 6 0 15 3 16 10 1 5-4 8-8 7z M7 8l9 10'
  ];
  let selectedProgram = '';
  const dialog = $('#service-dialog');
  data.programs.forEach(([name,desc,id,details],i) => {
    program.add(new Option(name,name));
    const card=el('article','service-card'), img=el('div','service-img');
    img.style.backgroundImage = 'url("' + photo(id) + '")';
    img.append(el('span','service-num',String(i+1).padStart(2,'0')));
    const badge=el('span','service-icon'); badge.append(svgIcon(programIcons[i])); img.append(badge);
    const body=el('div','service-body'), button=el('button','learn','LEARN MORE ↗');
    button.type='button';
    button.addEventListener('click',() => {
      selectedProgram=name; $('#dialog-title').textContent=name; $('#dialog-description').textContent=details;
      dialog.showModal();
    });
    body.append(el('h3','',name),el('p','',desc),button); card.append(img,body); $('#service-grid').append(card);
    if(i<4){ const link=el('a','',name); link.href='#services'; $('#footer-services').append(link); }
  });
  $('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  $('#enquire-service').addEventListener('click',()=>{dialog.close(); enquire(selectedProgram);});
  const icons=[
    'M3 9v6 M6 6v12 M6 12h12 M18 6v12 M21 9v6',
    'M12 22s8-4 8-12a8 8 0 1 0-16 0c0 8 8 12 8 12z M9 10l2 2 4-4',
    'M12 2l-8 12h7l-1 8 10-13h-8z',
    'M8 12l3 3 6-7 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
    'M3 19l6-7 4 4 8-11 M15 5h6v6',
    'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10'
  ];
  data.benefits.forEach(([title,desc],i)=>{
    const item=el('article','benefit'), icon=el('div','benefit-icon'); icon.append(svgIcon(icons[i]));
    icon.setAttribute('aria-hidden','true'); item.append(icon,el('h3','',title),el('p','',desc)); $('#benefit-grid').append(item);
  });
  let current=0;
  function renderStory(){
    const [name,role,quote,id]=data.stories[current], root=$('#quote-content');
    root.replaceChildren();
    const p=el('p','quote-text',quote), person=el('div','person'), avatar=el('img','avatar');
    avatar.src=photo(id); avatar.alt=''; avatar.loading='lazy';
    const meta=el('div'), stars=el('div','stars','★★★★★'); stars.setAttribute('aria-label','5 out of 5 stars');
    meta.append(stars,el('strong','',name),el('br'),el('small','',role)); person.append(avatar,meta);
    root.append(p,person);
  }
  $('#prev').addEventListener('click',()=>{current=(current-1+data.stories.length)%data.stories.length;renderStory();});
  $('#next').addEventListener('click',()=>{current=(current+1)%data.stories.length;renderStory();});
  renderStory();
  data.plans.forEach(plan=>{
    const card=el('article','plan'+(plan.featured?' featured':''));
    const price=el('div','price',plan.price+' '); price.append(el('small','',plan.period));
    const list=el('ul'); plan.perks.forEach(p=>list.append(el('li','',p)));
    const btn=el('button','button','JOIN NOW ↗'); btn.addEventListener('click',()=>enquire(plan.name));
    card.append(el('h3','',plan.name),price,list,btn); $('#plan-grid').append(card);
  });
  const b=data.business;
  [['Address',b.address],['Phone',b.phone],['Hours',b.hours]].forEach(([label,value])=>{
    const row=el('div','detail'); row.append(el('b','',label),document.createTextNode(' '+value)); $('#business-details').append(row);
  });
  $('#map').src='https://maps.google.com/maps?q='+encodeURIComponent(b.mapQuery)+'&output=embed';
  $('#footer-contact').append(el('div','detail',b.address),el('div','detail',b.phone));
  const socialIcons={
    Instagram:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17.5 6.5h.01',
    Facebook:'M14 22v-9h3l.5-4H14V7c0-1 .3-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v9',
    YouTube:'M3 7c0-2 2-3 9-3s9 1 9 3v10c0 2-2 3-9 3s-9-1-9-3z M10 8l6 4-6 4z'
  };
  Object.entries(data.socials).forEach(([name,url])=>{
    const a=el(url?'a':'span','social-icon'); a.setAttribute('aria-label',name);
    a.title=url?name:name+' · profile not configured';
    a.append(svgIcon(socialIcons[name]));
    if(url){a.href=url;a.target='_blank';a.rel='noopener';}
    $('#socials').append(a);
  });
  $('#year').textContent=new Date().getFullYear();
  const form=$('#contact-form');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity()) return;
    const status=$('#form-status');
    const payload=Object.fromEntries(new FormData(form));
    const message=[
      'Hello FitZone! I would like to enquire.',
      '',
      'Full Name: '+payload.name,
      'Email Address: '+payload.email,
      'Phone Number: '+payload.phone,
      'Interested Program: '+payload.program,
      'Message: '+payload.message
    ].join('\n');
    const url='https://wa.me/'+b.phone.replace(/\D/g,'')+'?text='+encodeURIComponent(message);
    const link=el('a','text-link','OPEN WHATSAPP ↗');
    link.href=url; link.target='_blank'; link.rel='noopener noreferrer';
    status.replaceChildren(document.createTextNode('Your enquiry is ready. Tap Send in WhatsApp to complete it. '),link);
    window.open(url,'_blank','noopener,noreferrer');
  });
  const header=$('#header'), toggle=$('.menu-toggle');
  function closeMenu(){header.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click',()=>{
    const open=header.classList.toggle('open'); toggle.setAttribute('aria-expanded',String(open));
  });
  document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  function updateHeader(){header.classList.toggle('scrolled',window.scrollY>30);}
  window.addEventListener('scroll',updateHeader,{passive:true}); updateHeader();
  if('IntersectionObserver' in window){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const countObserver=new IntersectionObserver(entries=>{
        if(!entries.some(entry=>entry.isIntersecting)) return;
        countObserver.disconnect();
        document.querySelectorAll('.stat strong').forEach(node=>{
          const original=node.textContent, target=Number(original.replace(/[^0-9]/g,''));
          if(!target) return;
          const suffix=original.endsWith('+')?'+':'', start=performance.now();
          function tick(now){
            const progress=Math.min(1,(now-start)/900);
            node.textContent=Math.round(target*(1-Math.pow(1-progress,3))).toLocaleString()+suffix;
            if(progress<1) requestAnimationFrame(tick);
            else node.textContent=original;
          }
          requestAnimationFrame(tick);
        });
      });
      countObserver.observe($('#stats'));
    }
    const sections=[...document.querySelectorAll('main section[id]')];
    const nav=[...document.querySelectorAll('#nav a')];
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          nav.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));
        }
      });
    },{rootMargin:'-20% 0px -55% 0px'});
    sections.forEach(s=>observer.observe(s));
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
        if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target);}
      }),{threshold:.08});
      document.querySelectorAll('.about-grid,.section-heading,.service-grid,.benefit-grid,.quote-card,.plan-grid,.contact-grid').forEach(node=>{
        node.classList.add('reveal');reveal.observe(node);
      });
    }
  }
})();



