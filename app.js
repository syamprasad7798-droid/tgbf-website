import c from './messages.js';

// TODO Set each service to true after its form action accepts JSON POSTs.
const connected = {membership: false, newsletter: false};
const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const mobile = document.querySelector('#mobile-nav');
function toggleMenu(open, restoreFocus = false) {
  menu.firstChild.textContent = open ? c.ui.close : c.ui.menu;
  menu.setAttribute('aria-expanded', String(open));
  mobile.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  document.querySelector('main').inert = open;
  document.querySelector('footer').inert = open;
  if (open) mobile.querySelector('a').focus();
  else if (restoreFocus) menu.focus();
}
menu.addEventListener('click', () => toggleMenu(mobile.hidden));
mobile.addEventListener('click', e => {if (e.target.closest('a')) toggleMenu(false);});
document.addEventListener('keydown', e => {
  if (mobile.hidden) return;
  if (e.key === 'Escape') toggleMenu(false, true);
  if (e.key !== 'Tab') return;
  const last = mobile.lastElementChild;
  if (e.shiftKey && document.activeElement === menu) { e.preventDefault(); last.focus(); }
  if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); menu.focus(); }
});
matchMedia('(min-width:1141px)').addEventListener('change', e => { if (e.matches) toggleMenu(false); });
function onScroll(){header.classList.toggle('solid',scrollY>24);}
addEventListener('scroll',onScroll,{passive:true}); onScroll();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in-view');
      observer.unobserve(target);
    }
  }, { threshold: 0.08 });
  for (const block of document.querySelectorAll('.pad h2, .mission-grid article, .audience-grid li, .women-discussion, .session-layout aside')) {
    observer.observe(block);
  }
}
const form = document.querySelector('#membership');
function markRole() {
  document.querySelectorAll('button[data-role]').forEach(b=>{
    const selected = b.dataset.role === form.elements.role.value;
    b.classList.toggle('selected',selected);
    b.setAttribute('aria-pressed',String(selected));
  });
}
form?.elements.role.addEventListener('change', markRole);
document.addEventListener('click',e=>{
  const choice=e.target.closest('[data-role],[data-need]');
  if(!choice || !form)return;
  if(choice.dataset.role)form.elements.role.value=choice.dataset.role;
  if(choice.dataset.need)form.elements.need.value=choice.dataset.need;
  markRole();
});
markRole();
const rail = document.querySelector('.rail');
if (rail) {
const prev = document.querySelector('#prev'), next = document.querySelector('#next');
function updateCarousel(){prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;}
for(const [btn,direction] of [[prev,-1],[next,1]]){
  btn.addEventListener('click',()=>rail.scrollBy({left:direction*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
rail.addEventListener('scroll',updateCarousel,{passive:true});new ResizeObserver(updateCarousel).observe(rail);
}
for(const current of document.forms) {
  if (current.id === 'sponsor-preview-form') {
    current.addEventListener('submit', e => e.preventDefault());
    const check = current.querySelector('[data-check-preview]');
    const status = current.querySelector('[role=status]');
    check.addEventListener('click', () => {
      status.textContent = current.reportValidity() ? check.dataset.message : '';
    });
    current.addEventListener('input', () => { status.textContent = ''; });
    continue;
  }
  const membership=current===form;
  if(connected[current.id])current.querySelector('[data-preview]')?.remove();
  current.addEventListener('submit',async e=>{
    e.preventDefault();
    const status=current.querySelector('[role=status]');
    if(!connected[current.id]){
      status.textContent=membership?c.form.demoSuccess:c.footer.newsletterDemo;
      return;
    }
    const submit=current.querySelector('button'), caption=submit.textContent;
    submit.disabled=true;submit.textContent=c.form.busy;status.textContent='';
    try {
      const response=await fetch(current.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(current)))});
      if(!response.ok)throw new Error('Submission failed');
      current.reset();markRole();status.textContent=membership?c.form.success:c.footer.newsletterSuccess;
    } catch {status.textContent=c.form.failure;}
    finally {submit.disabled=false;submit.textContent=caption;}
  });
}

const committeeName = new URLSearchParams(location.search).get('committee');
if (form && committeeName && [...document.querySelectorAll('.directory-list a')].some(a=>a.textContent===committeeName)) {
  form.elements.message.value = 'I am interested in the ' + committeeName + ' committee.';
}
const dropdown = document.querySelector('.head .directory');
document.addEventListener('click', event => {
  if (!dropdown.contains(event.target)) dropdown.open = false;
});
document.addEventListener('focusin', event => {
  if (!dropdown.contains(event.target)) dropdown.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
  }
});

const alphabet = document.querySelector('.alphabet-filter');
if (alphabet) {
  const entries = [...document.querySelectorAll('#committee-results [data-initial]')];
  const status = document.querySelector('.filter-count');
  const spotlight = document.querySelector('.women-feature');
  alphabet.hidden = false;
  alphabet.addEventListener('click', event => {
    const choice = event.target.closest('button[data-letter]');
    if (!choice) return;
    const letter = choice.dataset.letter;
    for (const button of alphabet.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === choice));
    }
    let count = 0;
    for (const entry of entries) {
      entry.hidden = letter !== 'All' && entry.dataset.initial !== letter;
      if (!entry.hidden) count++;
    }
    spotlight.hidden = letter !== 'All';
    if (letter === 'All') status.textContent = count + ' committees';
    else if (!count) status.textContent = 'No committees start with ' + letter + '. Select another letter or All.';
    else status.textContent = count + (count === 1 ? ' committee' : ' committees') + ' starting with ' + letter;
  });
}

for (const link of document.querySelectorAll('[data-plan]')) {
  link.addEventListener('click', () => { form.elements.plan.value = link.dataset.plan; });
}
