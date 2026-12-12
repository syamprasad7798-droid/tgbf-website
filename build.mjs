import { writeFile, mkdir, copyFile } from 'node:fs/promises';
import { content as c, sponsorship as s, pages, audienceDetails, committeeRecords, officers, officerRoles, membershipPlans } from './content.ts';

const base = new URL(process.env.SITE_URL || 'https://telugu-global-business-forum.nettedbow1.chatgpt.site').origin;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const paths = {
  shop:'<path d="M3 10l2-6h14l2 6M4 13v7h16v-7M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-5h5v5"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12c5 3 13 3 18 0m-9 0v3"/>',
  capital:'<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 2 3 3 6 3m-6-3v4c0 2 3 3 6 3"/><circle cx="16" cy="15" r="5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  growth:'<path d="M3 19h18M5 16l5-5 4 2 6-8m-5 0h5v5"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14"/>',
  startup:'<path d="M9 15c1-7 6-11 12-12 0 6-4 11-11 13l-2-2m2-6H6l-3 5 5-1m6 4-1 5 5-3v-4M6 17l-3 4 4-2"/><circle cx="16" cy="8" r="1.5"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-15a3 3 0 0 1 0 6m3 3c2 1 3 3 3 6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>',
  linkedin:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 11v6m0-10v.2m4 10v-6m0 3c0-4 6-4 6 0v3"/>',
  x:'<path d="m4 4 13 16h3L7 4H4zm0 16 6-7m4-3 6-6"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".75"/>',
  youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  whatsapp:'<path d="M4 17a9 9 0 1 1 3 3l-4 1zM8 8c0 4 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-3z"/>'
};
function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;}
const picture = (size,alt='') => `<picture><source type="image/avif" srcset="/assets/${size==='large'?'logo':'logo-small'}.avif"><source type="image/webp" srcset="/assets/${size==='large'?'logo':'logo-small'}.webp"><img class="emblem" src="/assets/tgbf-logo.png" alt="${alt}" width="1254" height="1254"></picture>`;
const brand = () => `<a href="/" class="brand" aria-label="${c.name}">${picture('small')}<span>TGBF</span></a>`;
const committees = committeeRecords.map(record => ({
  ...record,
  url:'/committees/'+record.name.toLowerCase().replaceAll('&','and').replace(/[^a-z0-9]+/g,'-')+'/'
}));
const links = () => pages.nav.map(([name,url])=>`<a href="${url}">${name}</a>`).join('');
const menuLinks = (current) => pages.nav.map(([name,url]) => {
  if (url === '/committees/') return `<details class="directory"><summary>Committees</summary><div class="directory-list"><a class="directory-title" href="${url}">All committees</a>${committees.map(k=>`<a href="${k.url}" ${current===k.url?'aria-current="page"':''}>${k.name}</a>`).join('')}</div></details>`;
  return `<a href="${url}" ${current===url?'aria-current="page"':''}>${name}</a>`;
}).join('');
const button = (label,url,style='gold',attrs='')=>`<a class="btn ${style}" href="${url}" ${attrs}>${label}</a>`;
const kicker = text=>`<p class="kicker">${text}</p>`;
const SectionHeading = item=>`${kicker(item.kicker)}<h2>${item.title}</h2>`;
const list = items=>`<ul>${items.map(t=>`<li>${t}</li>`).join('')}</ul>`;
const options = items=>`<option value="">${c.form.choose}</option>${items.map(i=>`<option>${i}</option>`).join('')}`;
function Header(current){return `<a class="skip" href="#main">${c.ui.skip}</a><header><div class="wrap head">${brand()}<nav aria-label="Main">${menuLinks(current)}</nav>${button(c.hero.join,'/membership/#join')}<button class="menu" aria-controls="mobile-nav" aria-expanded="false">${c.ui.menu}<i></i></button></div><nav id="mobile-nav" aria-label="Mobile" hidden>${menuLinks(current)}${button(c.hero.join,'/membership/#join')}</nav></header>`;}
function Hero(){return `<section id="home" class="hero"><div class="wrap hero-grid"><div class="hero-type">${kicker(c.hero.kicker)}<h1>${c.hero.first}<br><em>${c.hero.second}</em></h1><p class="tagline">${c.tagline}</p><div class="actions">${button(c.hero.join,'/membership/#join')}${button('Explore Our Vision','#vision','outline')}</div></div><div class="seal-stage"><div class="orbit"></div>${picture('large',c.name+' emblem')}</div><a class="scroll" href="#about"><span aria-hidden="true">↓</span>${c.ui.scroll}</a></div></section>`;}
function Audience() {
  return `<section class="audience" aria-labelledby="audience-title"><h3 id="audience-title">${c.about.together}</h3>
    <ul class="audience-grid">${c.about.audience.map((name,i)=>{
      const [symbol,description]=audienceDetails[i];
      return `<li><span class="audience-icon">${icon(symbol)}</span><div><strong>${name}</strong><p>${description}</p></div></li>`;
    }).join('')}</ul></section>`;
}

const retail = committees.find(k => k.name === "Retail & Local Services");
function CommitteeWheel() {
  const nodes=committees.map((committee,i)=>{
    const angle=2*Math.PI*i/committees.length;
    const x=50+40*Math.sin(angle), y=50-44*Math.cos(angle);
    const half=committees.length/2;
    const step=Math.min(i,committees.length-i);
    const atPole=step===0 || step===half;
    const mx=atPole?50:50+Math.sign(half-i)*(23+7*Math.sin(Math.PI*step/half));
    const my=5+90*step/half;
    return {name:committee.name,link:committee === retail ? committee.url : "/#top",x,y,mx,my};
  });
  const spokes=mobile=>`<svg class="spokes ${mobile?'compact':'full'}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${nodes.map(n=>`<line x1="50" y1="50" x2="${mobile?n.mx:n.x}" y2="${mobile?n.my:n.y}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;
  return `<section class="ecosystem pad" aria-labelledby="ecosystem-heading"><div class="wrap">
    ${kicker('Our committees')}<h2 id="ecosystem-heading">One Ecosystem, Many Committees</h2>
    <div class="wheel">${spokes(false)}${spokes(true)}
      <a class="wheel-hub" href="/#top" aria-label="TGBF home">${picture('large')}</a>
      <ul>${nodes.map(n=>`<li style="--x:${n.x}%;--y:${n.y}%;--mx:${n.mx}%;--my:${n.my}%"><a href="${n.link}" aria-label="${n.link === "/#top" ? n.name + ", return to Home" : n.name}">${n.name}</a></li>`).join('')}</ul>
    </div>
    <a class="text-link" href="/committees/">Explore the committee directory</a>
  </div></section>`;
}

function RetailFeature() {
  return `<section id="retail-and-local-services" class="ivory pad" aria-labelledby="retail-heading"><div class="wrap">
    ${kicker('Committee spotlight')}<h2 id="retail-heading">${esc(retail.name)}</h2>
    <p>Whether you run a shop, teach dance, tutor students or coach a swim team, this committee brings local business owners together to share how they price their offerings, reach customers and earn repeat business.</p>
    <a class="text-link" href="${retail.url}">Explore Retail &amp; Local Services</a>
  </div></section>`;
}
function About(){return `<section id="about" class="ivory pad"><div class="wrap"><div class="about-grid"><div>${SectionHeading(c.about)}<p class="subtitle">${c.about.subtitle}</p><p>${c.about.intro}</p></div><img class="about-img" loading="lazy" src="/assets/about.jpg" alt="Colleagues discussing their work around a shared table" width="700" height="480"></div>${Audience()}</div></section>`;}
function BenefitCard([name,...items],i){return `<article class="benefit">${icon(['growth','book','startup','people'][i])}<h3>${name}</h3>${list(items)}</article>`;}
function Benefits(){return `<section id="benefits" class="pad"><div class="wrap">${SectionHeading(c.benefits)}<div class="four">${c.benefits.items.map(BenefitCard).join('')}</div><h3 class="strip-heading">${c.benefits.strip}</h3><div class="outcomes four">${c.benefits.outcomes.map(([title,desc])=>`<article><h4>${title}</h4><p>${desc}</p></article>`).join('')}</div></div></section>`;}
function Guidance(){return `<section class="dark pad"><div class="wrap guidance"><div>${SectionHeading(c.guidance)}<p>${c.guidance.intro}</p><div class="actions">${button(c.guidance.request,'#join','gold','data-need="Mentorship"')}${button(c.guidance.mentor,'#join','outline','data-role="Mentor"')}</div></div><aside>${icon('people')}<p>${c.guidance.placeholder}</p></aside></div></section>`;}
function EventCard(name,i){return `<article class="event"><div class="event-img" ${i<3?`style="background-image:url('/assets/event-${i+1}.jpg')"`:''}>${i<3?'':icon(['globe','startup','people','book'][i-3])}</div><div class="event-text"><h3>${name}</h3><p>${icon('calendar')}${c.events.date}</p></div></article>`;}
function AnnualSummit() {
  return `<section id="annual-summit" class="ivory pad" aria-labelledby="summit-title">
    <div class="wrap about-grid">
      <div>
        ${kicker('Planned annual gathering')}
        <h2 id="summit-title">Annual Summit</h2>
        <p>What does it take to find your first customers or enter a new market? At the proposed TGBF Annual Summit, founders, students and investors would share what they’ve tried and work through questions like these together.</p>
        <p><strong>Date and location to be announced.</strong></p>
        <a class="text-link" href="/committees/annual-summit/">Explore the summit committee</a>
      </div>
      <img class="about-img" src="/assets/event-1.jpg" alt="" width="700" height="480" loading="lazy">
    </div>
  </section>`;
}
function Events(){return `<section id="events" class="pad"><div class="wrap">${SectionHeading(c.events)}<div class="events-head"><p>${c.events.intro}</p><div class="controls"><button aria-label="${c.ui.previous}" id="prev">‹</button><button aria-label="${c.ui.next}" id="next">›</button></div></div><div class="rail" role="region" aria-label="${c.events.title}" tabindex="0">${c.events.items.map(EventCard).join('')}</div><a class="text-link" href="/sponsorship/#sponsor-event">${s.eventLink}</a></div></section>`;}
function JoinForm(){const f=c.form;const input=(key,type,auto,required=true)=>`<label>${f[key]}<input type="${type}" name="${key}" autocomplete="${auto}" ${required?'required':''}></label>`;return `<section class="dark pad" id="join"><div class="wrap join-grid"><div>${SectionHeading(c.join)}<p>${c.join.intro}</p><div class="chips">${c.join.roles.map(r=>`<button type="button" data-role="${r}">${r}</button>`).join('')}</div><h3>${c.join.end}</h3><p>${c.join.verbs}</p></div><form id="membership" class="form" action="/api/join" method="post"><h3>${f.heading}</h3><p data-preview>${f.preview}</p><div class="fields"><label class="wide">Membership plan<select name="plan" required><option value="">Select a plan</option>${membershipPlans.map(plan=>`<option value="${plan.name}">${plan.name} — ${plan.price} USD ${plan.term}</option>`).join('')}</select></label>${input('name','text','name')}${input('email','email','email')}${input('phone','tel','tel')}${input('location','text','off')}<label>${f.role}<select required name="role">${options(c.join.roles)}</select></label>${input('company','text','organization',false)}<label class="wide">${f.need}<select name="need" required>${options(c.join.needs)}</select></label><label class="wide">${f.message}<textarea name="message" rows="3"></textarea></label></div><label class="check"><input type="checkbox" name="consent" required>${f.consent}</label><button class="btn gold">${f.submit}</button><p role="status"></p></form></div></section>`;}
function ContactDetails(){
  const {phone,contactEmail}=c.footer;
  return `<address class="contact-details"><a href="tel:${phone.replace(/[ -]/g,'')}">Phone: ${phone}</a><a href="mailto:${contactEmail}">Email: ${contactEmail}</a></address>`;
}
function Footer(){const f=c.footer;return `<footer id="contact"><div class="wrap"><div class="footer-grid"><div>${brand()}<p>${f.tagline}</p><p>${f.description}</p></div><div><h3>${f.links}</h3><nav aria-label="Footer">${links()}</nav></div><div><h3>${f.contact}</h3>${ContactDetails()}<small>${f.soon}</small><div class="social">${f.social.map(n=>`<span role="img" title="${n}" aria-label="${n}">${icon(n.toLowerCase())}</span>`).join('')}</div></div><form id="newsletter" action="/api/newsletter" method="post"><h3>${f.newsletter}</h3><label>${f.email}<input type="email" name="email" autocomplete="email" required></label><button class="btn outline">${f.signup}</button><p role="status"></p></form></div><div class="copyright">${f.copyright}<a href="#top">${c.ui.top}</a></div></div></footer>`;}
function layout({url,title,body,description=c.description}) {return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | TGBF</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${base}${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${base}${url}"><meta property="og:image" content="${base}/assets/social.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:image" content="${base}/assets/social.jpg"><link rel="icon" href="/assets/favicon.png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&family=Poppins:wght@500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:c.name,alternateName:c.brand,description:c.description,url:base,logo:base+'/assets/tgbf-logo.png'})}</script></head><body id="top">${Header(url)}<main id="main">${body}</main>${Footer()}<script type="module" src="/app.js"></script></body></html>`;
}
function Vision() {
  return `<section id="vision" class="vision-band dark pad"><div class="wrap">${kicker("Our Vision")}<h2>${c.principles[0][1][0]}</h2></div></section>`;
}
function Mission() {
  const icons = ['growth','startup','people','book','globe','book'];
  return `<section id="mission" class="pad"><div class="wrap"><h2>Our Mission</h2><div class="mission-grid">${c.principles[1][1].map((title,i)=>`<article>${icon(icons[i])}<h3>${title}</h3><p>${pages.mission[i]}</p></article>`).join('')}</div></div></section>`;
}
function PageIntro(title, intro, parent) {
  return `<section class="page-intro dark"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${parent?'<span>/</span><a href="/committees/">Committees</a>':''}</nav><h1>${title}</h1><p>${intro}</p></div></section>`;
}
const womenCommittee = committees.find(k => k.name === 'Women in Business');

function WomenDiscussionPhoto() {
  return '<img class="women-discussion" loading="lazy" src="/assets/women-entrepreneurs-discussion.webp" width="1200" height="800" alt="Three women seated around a conference table discussing documents together">';
}
function WomenFeature() {
  return `<section class="women-feature pad" aria-labelledby="women-heading"><div class="wrap women-panel">
    ${WomenDiscussionPhoto()}
    <div>${kicker('Committee spotlight')}<h2 id="women-heading">Women in Business Committee</h2>
    <p>${womenCommittee.profile.spotlight}</p>
    ${button('Explore the women’s committee',womenCommittee.url)}</div>
  </div></section>`;
}
function Officer(committee,role) {
  const member=officers[committee]?.[role];
  const portrait=member?.photo
    ? `<img width="96" height="96" loading="lazy" src="${esc(member.photo)}" alt="${esc(member.name || role)}">`
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M4.8 21v-2a7.2 7.2 0 0 1 14.4 0v2"/></svg>';
  return `<div class="officer"><span class="officer-photo">${portrait}</span><div><strong>${role}</strong><small>${esc(member?.name || 'Name and photo to follow')}</small></div></div>`;
}
function Leadership(committee, heading="Committee leadership", id="committee-leadership") {
  return `<section class="pad ivory" id="${id}"><div class="wrap"><h2>${esc(heading)}</h2><div class="officer-list">${officerRoles.map(role=>Officer(committee,role)).join('')}</div></div></section>`;
}
function Pricing() {
  return `<section class="pad ivory"><div class="wrap"><h2>Membership options</h2><div class="price-list">${membershipPlans.map(plan=>`<article><h3>${plan.name} membership</h3><p><strong>${plan.price}</strong> USD · ${plan.term}</p>${button('Choose '+plan.name.toLowerCase(),'#join','gold','data-plan="'+plan.name+'"')}</article>`).join('')}</div></div></section>`;
}
function Directory(){
  const sorted = [...committees].sort((a,b)=>a.name.localeCompare(b.name,'en'));
  const filters = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(letter=>
    `<button type="button" data-letter="${letter}" aria-pressed="${letter==='All'}" aria-controls="committee-results">${letter}</button>`
  ).join('');
  return `<section class="pad"><div class="wrap"><h2>Browse committees</h2>
    <div class="alphabet-filter" role="group" aria-label="Filter committees by first letter" hidden>${filters}</div>
    <p class="filter-count" aria-live="polite" aria-atomic="true">${sorted.length} committees</p>
    <div id="committee-results" class="directory-grid">${sorted.map(k=>`<a href="${k.url}" data-initial="${k.name[0]}"><h3>${k.name}</h3><p>${k.remit}</p>${Officer(k.name,"Chairperson")}</a>`).join('')}</div></div></section>`+WomenFeature();
}
function Committee(k){
  const {purpose,activities,people,invitation}=k.profile;
  const [session,format,takeaway]=k.session;
  const title=k===womenCommittee?'Women in Business Committee':k.name;
  return PageIntro(title,k.remit,true)+`<section class="pad"><div class="wrap profile-purpose${k===womenCommittee?' women-purpose':''}">${k===womenCommittee?WomenDiscussionPhoto():''}<h2>Our purpose</h2><p>${purpose}</p></div></section>
    <section class="pad ivory"><div class="wrap"><h2>Proposed activities</h2><div class="mission-grid profile-activities">
    ${k.focus.map((heading,i)=>`<article><h3>${heading}</h3><p>${activities[i]}</p></article>`).join('')}
    </div></div></section>
    <section class="working-session pad"><div class="wrap session-layout"><div>${kicker('Proposed working session')}<h2>${session}</h2><p>${format}</p></div><aside>${icon('book')}<h3>What you could take away</h3><p>${takeaway}</p></aside></div></section>
    <section class="pad"><div class="wrap committee-detail"><div><h2>Who can contribute</h2><p>${people}</p></div>
    <aside><h3>Get involved</h3><p>${invitation}</p>${button('Register your interest','/membership/?committee='+encodeURIComponent(k.name)+'#join')}</aside></div></section>`+Leadership(k.name);
}
function Contact(){
  return `<section class="pad"><div class="wrap contact-grid"><article><h2>Membership enquiries</h2><p>Use the founding membership interest form to introduce yourself and share how you would like to participate.</p>${button('Membership interest form','/membership/#join')}</article><article><h2>General enquiries</h2>${ContactDetails()}</article></div></section>`;
}
function SponsorCards(items) {
  return `<div class="sponsor-cards">${items.map(([title,description]) =>
    `<article class="benefit"><h3>${esc(title)}</h3><p>${esc(description)}</p></article>`).join('')}</div>`;
}
function SponsorMarks() {
  const symbols = {
    Title: '<path d="m5 12 5 4 6-10 6 10 5-4-3 12H8zM9 28h14"/>',
    Platinum: '<path d="m4 12 6-6h12l6 6-12 15zM4 12h24M10 6l6 21 6-21"/>',
    Gold: '<circle cx="16" cy="16" r="6"/><path d="M16 2v5m0 18v5M2 16h5m18 0h5M6 6l4 4m12 12 4 4M6 26l4-4M22 10l4-4"/>',
    Silver: '<path d="m4 23 10-16 5 8 3-5 7 13zM10 17l4-2 3 2"/>',
    'Community Partner': '<circle cx="12" cy="16" r="8"/><circle cx="20" cy="16" r="8"/>'
  };
  return `<ul class="sponsor-marks" aria-label="${s.placeholderGroup}">${s.tiers.map(([name]) =>
    `<li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>
    <strong>${esc(name)}</strong><small>${s.placeholder}</small></li>`).join('')}</ul>`;
}
function SponsorBand() {
  return `<section class="ivory sponsor-band"><div class="wrap"><div><h2>${s.title}</h2><p>${s.value}</p></div>${button(s.opportunities,'/sponsorship/')}${SponsorMarks()}</div></section>`;
}
function SponsorForm() {
  const fields = [['name',c.form.name,'text','name'],['company',c.form.company.replace(' (optional)',''),'text','organization'],['email',c.form.email,'email','email'],['phone',c.form.phone,'tel','tel'],['country',s.country,'text','country-name']];
  const choices = [s.tiers.map(t=>t[0]),c.events.items,s.programs.map(p=>p[0])];
  return `<section id="enquiry" class="dark pad"><div class="wrap join-grid"><div><h2>${s.formTitle}</h2><p id="sponsor-preview">${s.preview}</p>${ContactDetails()}</div>
    <form id="sponsor-preview-form" class="form" aria-labelledby="sponsor-form-title" aria-describedby="sponsor-preview">
    <h3 id="sponsor-form-title">${s.formTitle}</h3><div class="fields">
    ${fields.map(([key,label,type,auto])=>`<label>${esc(label)}<input name="${key}" type="${type}" autocomplete="${auto}" required></label>`).join('')}
    <label>${s.interest}<select name="interest" required><option value="">${c.form.choose}</option>${choices.map((group,i)=>`<optgroup label="${s.groups[i]}">${group.map(name=>`<option value="${esc(s.groups[i]+' — '+name)}">${esc(name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <label class="wide">${s.message}<textarea name="message" rows="4"></textarea></label></div>
    <label class="check"><input type="checkbox" required>${s.consent}</label>
    <button class="btn gold" type="button" data-check-preview data-message="${esc(s.checked)}">${s.check}</button><p role="status"></p></form></div></section>`;
}
function Sponsorship() {
  const section=(title,body,classes='',id='')=>`<section ${id?'id="'+id+'"':''} class="pad ${classes}"><div class="wrap"><h2>${title}</h2>${body}</div></section>`;
  const comparison=`<p class="table-hint">${s.scrollHint}</p><div class="sponsor-table" role="region" aria-label="${s.caption}" tabindex="0"><table><caption>${s.caption}</caption>
    <thead><tr><th scope="col">Planned benefit</th>${s.tiers.map(([name])=>`<th scope="col">${name}</th>`).join('')}</tr></thead><tbody>
    ${s.comparison.map(([name,...values])=>`<tr><th scope="row">${name}</th>${values.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const hero=`<section class="page-intro dark"><div class="wrap">${kicker('Sponsorship')}<h1>${s.title}</h1><p>${s.value}</p><div class="actions">${button(s.enquire,'#enquiry')}${button(s.opportunities,'#opportunities','outline')}</div></div></section>`;
  return hero
    +section(s.whyTitle,`<p>${s.note}</p>`+SponsorCards(s.reasons))
    +section(s.tiersTitle,SponsorMarks()+`<div class="sponsor-cards tiers">${s.tiers.map(([name,about])=>`<article class="benefit"><h3>${name}</h3><p>${about}</p><strong>${s.price}</strong></article>`).join('')}</div>`+comparison,'ivory','opportunities')
    +section(s.eventsTitle,SponsorCards(c.events.items.map(name=>[name,c.events.date])),'','sponsor-event')
    +section(s.programsTitle,SponsorCards(s.programs),'ivory')
    +section(s.extrasTitle,list(s.extras))
    +section(s.stepsTitle,`<ol class="sponsor-steps">${s.steps.map(([name,detail])=>`<li><strong>${name}</strong><p>${detail}</p></li>`).join('')}</ol>`,'ivory')
    +section(s.faqTitle,s.faq.map(([q,a])=>`<details class="sponsor-faq"><summary>${q}</summary><p>${a}</p></details>`).join(''))
    +SponsorForm();
}

const routes = [
  {url:'/',title:c.name,body:Hero()+About()+Vision()+Mission()+CommitteeWheel()+WomenFeature()+RetailFeature()+AnnualSummit()+SponsorBand()},
  {url:'/committees/',title:'Committees',body:PageIntro('Committees','Explore the proposed committees and the work each could lead as the forum takes shape.')+Directory()},
  ...committees.map(k=>({url:k.url,title:k.name,description:k.remit+'. Explore the proposed priorities of this TGBF committee.',body:Committee(k)})),
  {url:'/membership/',title:'Membership',body:PageIntro('Founding Membership','Help students, founders and business owners learn from one another.')+Pricing()+Benefits()+Guidance()+JoinForm()},
  {url:'/sponsorship/',title:'Sponsorship',description:s.value,body:Sponsorship()},
  {url:'/events/',title:'Events',body:PageIntro('Events','Explore the gatherings proposed for founders, investors, students and industry leaders.')+AnnualSummit()+Events()},
  {url:'/contact/',title:'Contact',body:PageIntro('Contact','Get in touch about founding membership, mentorship or committee participation.')+Contact()}
];
for (const route of routes) {
  const dir='dist'+route.url;
  await mkdir(dir,{recursive:true});
  await writeFile(dir+'index.html',layout(route));
}

// Preserve bookmarks when sections are combined or retired.
const redirects = {
  '/committees/retail-business/':'/committees/retail-and-local-services/',
  '/committees/women-entrepreneurs/':'/committees/women-in-business/',
  '/committees/business-and-entrepreneurship/':'/committees/',
  '/committees/startup-and-innovation/':'/committees/',
  '/committees/investments-and-funding/':'/committees/', 
  '/about/':'/#about',
  '/vision-mission/':'/#vision',
  '/chapters/':'/',
  '/committees/marketing-and-partnerships/':'/committees/',
  '/committees/young-entrepreneurs/':'/committees/student-and-young-entrepreneurs/',
  '/committees/student-entrepreneurship/':'/committees/student-and-young-entrepreneurs/',
  '/committees/finance-and-sponsorship/':'/committees/finance-sponsorship-and-membership/',
  '/committees/membership-and-community/':'/committees/finance-sponsorship-and-membership/'
};
for (const [oldUrl,destination] of Object.entries(redirects)) {
  const target=routes.find(route=>route.url===destination.split('#')[0]);
  if (!target) throw new Error('Unknown redirect target: '+destination);
  await mkdir('dist'+oldUrl,{recursive:true});
  await writeFile('dist'+oldUrl+'index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(target.title)} | TGBF</title><link rel="canonical" href="${base}${target.url}"><meta http-equiv="refresh" content="0;url=${destination}"></head><body><p><a href="${destination}">Continue to ${esc(target.title)}</a></p></body></html>`);
}
await Promise.all([
 copyFile('style.css','dist/style.css'),copyFile('app.js','dist/app.js'),
 writeFile('dist/messages.js','export default '+JSON.stringify({ui:c.ui,form:c.form,footer:c.footer})),
 writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`),
 writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(r=>`<url><loc>${base}${r.url}</loc></url>`).join('')}</urlset>`)
]);
