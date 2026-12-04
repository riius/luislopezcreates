
/* ---- PARKWAY THUMBNAIL IMAGES (embedded) ---- */
const IMG={"hero": "/assets/cb495150a655.jpg", "s2": "/assets/faa46d7dba50.jpg", "s3": "/assets/c1113a2094a9.jpg", "gpk": "/assets/4f3c948535b5.jpg", "ggv": "/assets/d70910f60e2a.jpg", "gbk": "/assets/f980e36421f9.jpg"};
const scn=(c,src)=>`<div class="scn ${c}"><div class="bar"><i></i><i></i><i></i></div><div class="vp"><img src="${src}" alt=""></div></div>`;
function thumb(link){return `<div class="thumb"><div class="tilt">${scn('s1',IMG.hero)}${scn('s2',IMG.s2)}${scn('s3',IMG.s3)}</div>${link?`<span class="live-pop" role="link" tabindex="0" data-href="${link}">View live site ↗</span>`:''}</div>`}
const artGal=()=>`<div class="gal"><figure class="span"><img src="${IMG.gpk}" alt="Parkway Orlando landing page"><figcaption>Parkway Orlando</figcaption></figure><figure><img src="${IMG.ggv}" alt="The Grandview Las Vegas landing page"><figcaption>The Grandview Las Vegas</figcaption></figure><figure><img src="${IMG.gbk}" alt="The Berkley Orlando landing page"><figcaption>The Berkley Orlando</figcaption></figure></div>`;
Object.assign(IMG,{"c1": ["/assets/69e2683e94db.jpg", "/assets/dd60edd30b07.jpg", "/assets/a1956a869930.jpg", "/assets/2af5296af21c.jpg"], "c2": ["/assets/998a9755e3e6.jpg", "/assets/6fd1c86fd3a3.jpg", "/assets/c1513708b07f.jpg", "/assets/eb4027c75edf.jpg"], "sl_board": "/assets/6e09999ac9b6.jpg"});
function thumbSL(){const sl=src=>`<div class="sc"><img src="${src}" alt=""></div>`;return `<div class="thumb sl"><div class="tilt"><div class="rw r1">${IMG.c2.map(sl).join('')}</div><div class="rw r2">${IMG.c1.map(sl).join('')}</div></div></div>`}
const slRow=a=>`<div class="srow">${a.map(src=>`<img src="${src}" alt="">`).join('')}</div>`;
const slGal=()=>`<div class="gal"><figure class="span">${slRow(IMG.c1)}<figcaption>Concept 1: a seamless flow of pets that continues and blends across each panel of the carousel.</figcaption></figure><figure class="span">${slRow(IMG.c2)}<figcaption>Concept 2: simple shapes and dogs combine into a visual narrative that feels playful and intentional.</figcaption></figure><figure class="span"><img src="${IMG.sl_board}" alt="Fonts, colors and animation notes"><figcaption>Type, color and a subtle animation prototyped in Cavalry.</figcaption></figure></div><p class="note">No pets were harmed in the making of this design… though a few demanded treats and creative approval.</p>`;
Object.assign(IMG,{"cv":{"tall300": "/assets/117c962d091c.jpg", "tall160": "/assets/45058c8a8f49.jpg", "s250": "/assets/c4dabdaec7bb.jpg", "es728": "/assets/b3dff1020d32.jpg", "en728": "/assets/5b3ec4c72fbe.jpg", "es320": "/assets/39699e866b64.jpg", "en320": "/assets/a03bd62e4085.jpg", "boardES": "/assets/08424c50dffa.jpg", "boardEN": "/assets/41e087f2885d.jpg"}});
function thumbCV(){const c=(k,x,y,w,h,pos)=>`<div class="bn" style="left:${x}cqw;top:${y}cqw;width:${w}cqw;height:${h}cqw"><img src="${IMG.cv[k]}" alt=""${pos?` style="object-position:${pos}"`:''}></div>`;return `<div class="thumb cv"><div class="tilt">${[c('tall300',10,2,24,48),c('es320',10,51.2,24,3.77),c('en320',10,56.2,24,3.77),c('tall160',35.2,2,12.9,48.1),c('s250',35.2,51.2,12.9,10.8),c('es728',49.3,2,40.7,5.05),c('en728',49.3,8.25,40.7,5.05),c('s250',49.3,14.5,26,21.7),c('tall160',76.5,14.5,13.5,47.5),c('tall300',49.3,37.4,26,24.6,'50% 0%')].join('')}</div></div>`}
const cvGal=()=>`<div class="gal"><figure class="span"><img src="${IMG.cv.boardES}" alt="Spanish banner set"><figcaption>Spanish set: five standard sizes, from the 160×600 skyscraper to the 320×50 mobile strip.</figcaption></figure><figure class="span"><img src="${IMG.cv.boardEN}" alt="English banner set"><figcaption>English set: the same system and layouts with a new headline and call to action.</figcaption></figure></div>`;
Object.assign(IMG,{"va":{"e1": "/assets/cd1cc5526930.jpg", "e2": "/assets/6ce7e090927e.jpg", "e3": "/assets/4b04bdabac8d.jpg", "e4": "/assets/bf446ab6d9c1.jpg", "boardA": "/assets/93cdd5179769.jpg", "boardB": "/assets/d4f12e19d8e8.jpg"}});
const VAC=[['e3',-3,-1,26,65],['e1',24.2,3,32,64.4],['e2',57.4,8,18.5,65.7],['e4',77.1,12,26,65.5]];
function thumbVA(){return `<div class="thumb va"><div class="tilt">${VAC.map(([k,x,t,w,h])=>`<div class="bn" style="left:${x}cqw;top:${t}cqw;width:${w}cqw;height:${h}cqw"><img src="${IMG.va[k]}" alt=""></div>`).join('')}</div></div>`}
const vaGal=()=>`<div class="gal"><figure class="span"><img src="${IMG.va.boardA}" alt="Spring campaign email, desktop and mobile"><figcaption>Spring campaign: the same email in desktop and mobile layouts.</figcaption></figure><figure class="span"><img src="${IMG.va.boardB}" alt="Spring campaign email layout variations"><figcaption>Layout variations built from the same set of modules.</figcaption></figure></div>`;
Object.assign(IMG,{vo:{"dm": "/assets/6288919c7997.jpg", "mm": "/assets/d1f9cb793f86.jpg", "df": "/assets/fe587d14bfa0.jpg", "mf": "/assets/215d4331802b.jpg", "boardA": "/assets/d6ea596d74e4.jpg", "boardB": "/assets/38d21ea248db.jpg"}});
const VOC=[['dm',-3,-1,26,65],['mm',24.2,3,18.5,65.7],['df',44.5,8,26,65],['mf',72.2,12,22,65.5]];
function thumbVO(){return `<div class="thumb vo"><div class="tilt">${VOC.map(([k,x,t,w,h])=>`<div class="bn" style="left:${x}cqw;top:${t}cqw;width:${w}cqw;height:${h}cqw"><img src="${IMG.vo[k]}" alt=""></div>`).join('')}</div></div>`}
const voGal=()=>`<div class="gal"><figure class="span"><img src="${IMG.vo.boardA}" alt="Main invitation email, desktop and mobile"><figcaption>Main invitation: desktop and mobile layouts.</figcaption></figure><figure class="span"><img src="${IMG.vo.boardB}" alt="Follow-up email, desktop and mobile"><figcaption>Follow-up email: a personalized greeting and RSVP buttons for owners who had not replied yet.</figcaption></figure></div>`;
Object.assign(IMG,{vb:{"c": "/assets/0bdd6ba137fa.jpg", "b": "/assets/f5a84940001f.jpg", "cq": "/assets/55226549ba6e.jpg", "bh": "/assets/14a88d9814b1.jpg", "boardA": "/assets/da2d50e8dc27.jpg", "boardB": "/assets/f37f2c8925a6.jpg"}});
const VBC=[['c',-2,-3,24,59],['b',24,3,24,59],['cq',50,5,28,16],['bh',50,23.5,28,23.3],['c',80,13,22,54]];
function thumbVB(){return `<div class="thumb vb"><div class="tilt">${VBC.map(([k,x,t,w,h])=>`<div class="bn" style="left:${x}cqw;top:${t}cqw;width:${w}cqw;height:${h}cqw"><img src="${IMG.vb[k]}" alt=""></div>`).join('')}</div></div>`}
const vbGal=()=>`<div class="gal"><figure class="span"><img src="${IMG.vb.boardA}" alt="Two retractable banner directions"><figcaption>Two directions for the 33×81 retractable banner: a light, airy version and a premium navy version.</figcaption></figure><figure class="span"><img src="${IMG.vb.boardB}" alt="Banner details"><figcaption>Details: the headline with recipe-card prompts, and the scan-to-share panel with QR code and two easy steps in the premium navy and light versions.</figcaption></figure></div>`;

/* ---- Icon Repository cover (real screenshot of the live tool) ---- */
Object.assign(IMG,{ic2:"/assets/b74efbd3fed4.jpg",ic:"/assets/283d38117923.jpg"});
const ICB=(x,t,w,h,mx,my,iw)=>`<div class="bn" style="left:${x}cqw;top:${t}cqw;width:${w}cqw;height:${h}cqw"><img class="icz" src="${IMG.ic}" alt="" style="width:${iw}cqw;margin:${my}cqw 0 0 ${mx}cqw"></div>`;
function thumbIC(link){return `<div class="thumb ic"><div class="tilt"><div class="bn" style="left:-22.06cqw;top:-8.06cqw;width:142.06cqw;height:91.07cqw"><img src="${IMG.ic2}" alt=""></div></div>${link?`<span class="live-pop" role="link" tabindex="0" data-href="${link}">View live site ↗</span>`:''}</div>`}
const icGal=()=>`<div class="gal"><figure class="span"><img src="${IMG.ic}" alt="Icon library: a dashboard with favorites, folder counts and a drop zone above the icon grid"><figcaption>The library at a glance: starred favorites, icons per folder and a drop zone for new SVGs, with the folders and search always in reach.</figcaption></figure><figure class="span"><img class="icc2" src="${IMG.ic}" alt="Icon cards with folder, star and download controls"><figcaption>Every icon card carries what it needs: a star, a folder picker and a one-click SVG download, with Tint and White previews and A–Z sorting.</figcaption></figure></div>`;
const ARTS={ic:{thumb:thumbIC,gal:icGal},pk:{thumb:thumb,gal:artGal},sl:{thumb:thumbSL,gal:slGal},cv:{thumb:thumbCV,gal:cvGal},va:{thumb:thumbVA,gal:vaGal},vo:{thumb:thumbVO,gal:voGal},vb:{thumb:thumbVB,gal:vbGal}};
/* ---- EDIT PROJECT DATA HERE: t=title, c=category, y=year, cl=client, sv=services, r=role ---- */
const works=[
{t:"Parkway Orlando",out:"One landing-page system, adapted for Parkway Orlando, The Grandview Las Vegas and The Berkley Orlando.",c:"Landing pages",y:"2026–2027",cl:"Vacatia",sv:"Landing Page, Interactive, Design",r:"Designer-Developer",art:"pk",link:"https://rough-resonance-a6fa.rayflect5.workers.dev/",copy:{
 intro:"Parkway Orlando is a landing page built to help owners move their ownership to a nearby sister resort. The goal: turn a maintenance-fee headline into an easy, inviting decision.",
 purpose:"Owners at nearby resorts were facing rising maintenance fees. Each page had to explain the offer quickly, show off the resort, surface the numbers that matter (fees, RCI points, amenities) and guide visitors from curiosity to a transfer payment.",
 approach:"I designed and built a modular page system: a soft sky-blue hero with a collage of resort photography, quick-scan highlights, an amenities carousel, a video gallery, an RCI points table and an inline payment step. The same system flexed across Parkway Orlando, The Grandview Las Vegas and The Berkley Orlando, each with its own photography, copy and brand moments.",
 result:"[Add the outcome here: conversions, launch dates, or feedback from the team.]"}},
{t:"Synergy Labs",out:"A swipeable Instagram carousel system for Smart Vitality, built as reusable Figma layouts.",c:"Social media carousels",y:"2026",cl:"Synergy Labs",sv:"Social Media Carousels, Figma, Animation",r:"Figma Designer, Layout",art:"sl",copy:{
 intro:"Synergy Labs is a Fort Lauderdale pet-care company behind Veterinary Formula and its Smart Vitality line of vet-formulated soft chew supplements for dogs. For this project I designed Instagram carousels that make gut health, calm and anal gland support feel friendly, clear and worth a swipe.",
 purpose:"Supplements are easy to scroll past and hard to explain in a thumb-swipe. The carousels needed to introduce the Smart Vitality line, spotlight what each formula does (Anal Gland Support, Gut Health, Pet Calm) and carry the brand’s trust signals (soft chews, pork flavor, made in the USA) inside a 1080×1440 feed format that keeps people swiping.",
 approach:"I explored two directions in Figma. Concept 1 tells one story: a seamless flow of dogs that continues and blends across every panel, so the carousel reads as a single illustration as you swipe. Concept 2 goes graphic: simple shapes, bold color blocks and hand-drawn dogs build a playful narrative. Both share a navy, white, blue and yellow palette, with Manrope for headings and URW DIN for bold headlines, plus a subtle animation prototyped in Cavalry.",
 result:"The carousels gave Smart Vitality a flexible, swipeable system. Each slide leads with a clear headline, shows one benefit and closes on a trust signal, so the message lands even if someone only sees the first frame. Concept 1 rewards the swipe with pets that flow from panel to panel, while Concept 2’s bold shapes and color blocks stand out in a crowded feed. Built as reusable layouts in Figma, the structure lets new formulas and future posts drop in and stay on brand."}},
{t:"Conviva Care Center",out:"A bilingual (English and Spanish) banner set in five standard sizes, animated with GSAP.",c:"Paid media banners",y:"2025",cl:"Conviva Care Center",sv:"Paid Media Banners, Figma, Photoshop, HTML5 Animation, GSAP",r:"Figma Designer, HTML Animator",art:"cv",copy:{
 intro:"Conviva Care Centers is a physician-led network of senior-focused primary care centers across Florida and Texas, part of Humana’s primary care organization. For this project I designed and animated paid media banners that invite older adults to learn more about care that is centered on them.",
 purpose:"Medicare’s Annual Enrollment Period is a short, crowded window when seniors compare plans and choose doctors. The banners had to cut through that noise with one clear promise, primary care centered on you, show real people in a real exam room, and earn the click on “Learn more.” The campaign was built in English and Spanish across five standard ad sizes, so every placement and audience got the same warm, trustworthy message.",
 approach:"I designed one flexible system in Figma: a deep teal headline with a single coral highlighted word (“you” and “usted”), a soft peach call-to-action, and an arched photo crop that echoes the wave in the Conviva logo. I retouched and cut out the photography in Photoshop, then adapted the layout to every size, from the 728×90 leaderboard and 300×250 box to the 300×600 half page, 160×600 skyscraper and 320×50 mobile strip. In HTML5 I animated each banner with GSAP timelines, keeping the files light and the motion gentle so the message stays easy to read.",
 result:"The result was a complete bilingual banner set that stays recognizably Conviva at every size: the same headline hierarchy, the same warm photography and the same clear call to action, whether it appears as a tall skyscraper or a thin mobile strip. Built from reusable Figma layouts and GSAP templates, the set can take new headlines or languages without rebuilding each ad, which suits a network of 100+ centers across Florida and Texas."}},
{t:"Icon Repository",out:"One searchable home for every icon, so the right one takes seconds to find instead of a trip through old files.",c:"UX/UI Design",y:"2026",cl:"Vacatia",sv:"UX-UI Design, Icon Repository",r:"Designer-Developer",art:"ic",link:"https://icon-repository.rayflect5.workers.dev/",copy:{
 intro:"The Icon Repository is a small web tool I designed and built to store icons in a way that is easy to navigate and easy to keep tidy. Designers and marketers drop SVG files in, sort them into folders, preview them on light and dark backgrounds, and find what they need without digging through shared drives.",
 purpose:"Icons were scattered across Figma files, email projects and folders, so the same icon was often redrawn or the wrong version was used. The tool had one job: give the team a single, simple place where every icon lives, is named clearly and can be found fast.",
 approach:"I kept the interface to what the work needs. SVG files upload by dropping them on the page. Folders are created and renamed with a double-click, and icons are filed by dragging them onto a folder. A toolbar switches the grid, sorts A–Z, and previews each icon tinted or in white, so it can be checked on any background before it is used. I designed the layout in Figma, then built and deployed it on Cloudflare.",
 result:"The result is a single library the whole team can open and use. Icons are easy to browse and organize, new ones are added in seconds, and the right version is always one search away."}},
{t:"Vacatia",out:"A reusable email system that speeds up new campaigns and keeps every send on brand.",c:"Email Design System",y:"2025",cl:"Vacatia",sv:"Emails, Email Design System",r:"Designer-Developer",art:"va",copy:{
 intro:"Vacatia is the resort marketplace for vacationing families, founded in 2013 and the company behind Vacation Village Resorts, offering condo-style resorts that blend home-like space with hotel services. For this project I designed and developed an email design system that gives every Vacatia campaign the same polished, on-brand look.",
 purpose:"Vacatia sends seasonal campaigns, deals and destination features across many resorts, and each email needed to feel like Vacatia without being rebuilt from scratch. The system had to make a headline offer unmissable, explain why families book with Vacatia (spacious condo-style resorts, no resort fees, flexible stays), showcase destinations and keep working on every screen size and inbox.",
 approach:"I started with the brand: Vacatia’s script logo, a sky-blue and navy palette, a classic serif for headlines and a clean sans for body copy. From there I designed a kit of reusable modules: a promo banner, header, full-bleed hero with a bold offer, a navy “why book with us” row of icons, featured destination cards, a limited-time offer block with a clear call to action, and a footer. I then built them as responsive HTML emails, so desktop and mobile layouts come from the same modules. The spring campaign shows how the pieces recombine into different layouts.",
 result:"The result is a flexible, reusable email system. New campaigns can be assembled from approved modules in a fraction of the time, every email stays recognizably Vacatia on desktop and mobile, and the offer and call to action are always the clearest thing on the screen."}},
{t:"Owner Invitation",out:"A 4.2% open rate and about 1,800 owner sign-ups.",c:"Email Campaign",y:"2026",cl:"Vacatia",sv:"Email Campaign, Figma",r:"Designer & Developer",art:"vo",copy:{
 intro:"Vacatia Live is a VIP owner thank-you evening with live music, food and drinks, and this email is the invitation. It introduces owners to the new Vacatia Account Directors, offers a complimentary night out with singer-songwriter Dylan Johnson, and asks owners to pick the evening that works best for them.",
 purpose:"Vacatia was introducing a new team of Account Directors and wanted owners to meet them in person, with no sales pitch. The email had one job: get owners to RSVP for one of three evenings. It had to make the event feel like a genuine thank-you, make the dates and venues easy to scan, and give owners one clear next step.",
 approach:"I kept it simple on purpose. I designed the email in Figma with a deep navy header, ribbon and confetti accents and a bold headline, followed by a full-width photo of the live performer to set the mood. Below it, three date cards (Monday, Tuesday and Wednesday) show the venue, address and time at a glance, a bright blue band offers a breakfast option for anyone who cannot make an evening, and a short RSVP block tells owners exactly what to reply with. I then built it as a responsive HTML email and designed a follow-up version with a personalized greeting and RSVP buttons for owners who had not replied yet.",
 result:"The invitation earned a 4.2% open rate and about 1,800 owner sign-ups. Keeping the layout simple, with one clear message, three easy date choices and one action, made the email quick to read and easy to act on, and the follow-up gave owners who missed the first email another chance to say yes."}},
{t:"Vacatia Cookbook",out:"A banner that turns a passing glance into a QR scan, in two print directions.",c:"Print Banner",y:"2026",cl:"Vacatia",sv:"Retractable Print Banner, Figma, Illustrator",r:"Print Designer",art:"vb",link:"https://cloud.em.vacatia.com/ShareYourRecipe",copy:{
 intro:"The Vacatia Cookbook is a community project that collects the recipes and memories Vacatia owners and guests love to share. This retractable print banner invites people to add theirs, with a headline that says it best: some recipes are too good to keep to yourself.",
 purpose:"Vacatia wanted owners and guests to contribute to the cookbook, and the banner had one job: get people to scan a QR code and share a recipe on the spot. It had to be readable from a distance, explain the ask in seconds, reassure people it only takes a few minutes, and lead them straight to the recipe submission page.",
 approach:"I kept it simple and designed the banner to be read from top to bottom: a large headline with a coral underline, warm food photography, and three recipe-card tags (Family Table, Grill Night and Pool Day) that nudge people to think of their own dish. Below, a big QR code sits in a card beside two easy steps and a short list of what to have handy, followed by who can share, what you will need, a note that part of the book's sales supports hunger relief, and a closing call to action. I designed the layout in Figma, finished the print artwork in Illustrator, and explored two directions at 33×81 inches: a light, airy version and a premium navy version.",
 result:"The result is a clear, welcoming banner that turns a passing glance into a scan. Everything needed to take part, the QR code, the two steps and what to have ready, lives on one panel, and the cookbook story pulls people in before the ask."}},
];
/* ---- EDIT GENERIC COPY HERE ({t}=title, {c}=category) ---- */
const COPY={
intro:"{t} is a {c} project where playful design meets thoughtful motion. This is placeholder copy: replace it with a short, punchy summary of what you made and why it matters.",
purpose:"Every project starts with a question: what does this piece need to communicate? Describe the client's goal, the audience, and the problem the animation was meant to solve.",
approach:"Describe your process here: references and moodboards, character design, storyboarding, rigging and animation. Mention the tools you used and the creative decisions that shaped the final result.",
result:"Share the outcome: where the piece lives, how people responded, and any numbers or feedback worth highlighting. Swap this text for the real story."
};
/* ---- ROUTER: clean URLs (/work/x, /motion, /about) on the live site; #-links elsewhere (e.g. the editor preview) ---- */
let lastViewKey=null;
const PATHMODE=!!window.SITE_CONFIG&&/^https?:$/.test(location.protocol);
const toPath=h=>h==='#/dynamic-motion'?'/motion':h==='#/about'?'/about':/^#\/work\//.test(h)?h.slice(1):h==='#/'||!h?'/':'/'+h;
const fromPath=u=>{u=u.replace(/\/+$/,'')||'/';return u==='/motion'?'#/dynamic-motion':u==='/about'?'#/about':/^\/work\//.test(u)?'#'+u:'#/'};
const vh=()=>{if(!PATHMODE)return location.hash;const p=location.pathname.replace(/\/+$/,'')||'/';return p==='/'?location.hash:fromPath(p)};
const L=h=>PATHMODE?toPath(h):h;
function navTo(h){if(!PATHMODE){location.hash=h;return}const u=toPath(h);if(u!==location.pathname+location.hash)history.pushState(null,'',u);route()}
if(PATHMODE){const lh=location.hash;if(location.pathname==='/'&&(lh==='#/dynamic-motion'||lh==='#/about'||/^#\/work\//.test(lh)))history.replaceState(null,'',toPath(lh));document.querySelectorAll('a[href^="#/"]').forEach(a=>a.setAttribute('href',toPath(a.getAttribute('href'))))}
const PAGE_TITLES={home:'Luis Lopez | Digital Designer / Motion',play:'Motion | Luis Lopez',about:'About and resume | Luis Lopez'};
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const fill=(x,w)=>x.replace('{t}',w.t).replace('{c}',w.c.toLowerCase());
const $=id=>document.getElementById(id);
const HERO={l1:$('l1').textContent,l2:$('l2').textContent,greet:$('hg').textContent,name:$('hn').textContent,sub:$('hs').innerHTML,foot:$('ft').textContent,doTitle:$('dh').textContent};
const DO=[...document.querySelectorAll('#do>div')].map(d=>[d.querySelector('h3').textContent,d.querySelector('p').textContent]);
function renderHero(){$('l1').textContent=HERO.l1;$('l2').textContent=HERO.l2;if($('hg').dataset.t!==HERO.greet){$('hg').dataset.t=HERO.greet;$('hg').setAttribute('aria-label',HERO.greet);$('hg').innerHTML=[...HERO.greet].map((c,i)=>`<span class="wl" style="--i:${i}" aria-hidden="true">${c===' '?'&nbsp;':c}</span>`).join('')}$('hn').textContent=HERO.name;$('hs').innerHTML=HERO.sub;$('ft').textContent=HERO.foot;$('dh').textContent=HERO.doTitle}
renderHero();
function doIcon(i){const I=[
`<svg viewBox="0 0 64 64"><line class="gl" x1="10" y1="54" x2="54" y2="54"/><ellipse class="sh" cx="32" cy="56.5" rx="11" ry="2.4"/><circle class="ball" cx="32" cy="14" r="9"/></svg>`,
`<svg viewBox="0 0 64 64"><rect class="c1" x="10" y="17" width="19" height="10" rx="3"/><rect class="c2" x="32" y="17" width="22" height="10" rx="3"/><rect class="c3" x="10" y="31" width="11" height="10" rx="3"/><rect class="c4" x="24" y="31" width="30" height="10" rx="3"/><g class="ph"><line x1="10" y1="11" x2="10" y2="48"/><path class="phh" d="M6.5 8h7l-3.5 5z"/></g></svg>`,
`<svg viewBox="0 0 64 64"><rect class="win" x="8" y="11" width="48" height="42" rx="7"/><line class="gl" x1="8" y1="20" x2="56" y2="20"/><circle class="dot" cx="14" cy="15.5" r="1.3"/><circle class="dot" cx="19" cy="15.5" r="1.3"/><rect class="ln" x="15" y="26" width="24" height="3.4" rx="1.7"/><rect class="ln" x="15" y="32" width="15" height="3.4" rx="1.7"/><rect class="btn3" x="22" y="39" width="20" height="8" rx="4"/><circle class="rip" cx="32" cy="43" r="6"/><path class="cur" d="M0 0v12l3.2-2.9 2.6 5.6 2.4-1.1-2.6-5.5H10.6z"/></svg>`];
return I[i]?`<span class="ico" aria-hidden="true">${I[i]}</span>`:''}
function playIco(d){const c=d&&d.querySelector('.ico');if(!c)return;c.classList.remove('act');void c.offsetWidth;c.classList.add('act')}
let icoIO;function watchIco(){if(!('IntersectionObserver' in window))return;icoIO=icoIO||new IntersectionObserver(es=>es.forEach(e=>{const c=e.target.querySelector('.ico');if(!c)return;if(e.isIntersecting)c.classList.add('act');else c.classList.remove('act')}),{threshold:.3});document.querySelectorAll('#do>div').forEach(d=>icoIO.observe(d))}
let svcIO;function watchSvc(){if(!('IntersectionObserver' in window))return;svcIO=svcIO||new IntersectionObserver(es=>es.forEach(e=>{const c=e.target.querySelector('.ico');if(!c)return;if(e.isIntersecting)c.classList.add('act');else c.classList.remove('act')}),{threshold:.3});document.querySelectorAll('.sv').forEach(d=>svcIO.observe(d))}
function renderDo(){document.querySelectorAll('.sv[data-ico]').forEach(s=>{if(s.dataset.ico!==''&&!s.querySelector('.ico'))s.insertAdjacentHTML('afterbegin',doIcon(+s.dataset.ico))});watchSvc();if(!$('do'))return;$('do').innerHTML=DO.map((x,i)=>`<div>${doIcon(i)}<h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('');watchIco()}

const isVid=s=>/^data:video\/|\.(mp4|webm|mov|m4v|mkv|ogv)([?#]|$)/i.test(s||'');
const media=(s,alt='',ctrl)=>isVid(s)?(ctrl?`<video src="${s}" autoplay muted loop playsinline preload="metadata" controls aria-label="${alt}"></video>`:`<video src="${s}" muted loop playsinline preload="none" data-lz aria-label="${alt}"></video>`):`<img src="${s}" alt="${alt}" loading="lazy" decoding="async">`;
const tm=w=>w.img?`<div class="timg">${media(w.img)}${w.link?`<span class="live-pop" role="link" tabindex="0" data-href="${w.link}">View live site ↗</span>`:''}</div>`:w.art?(h=>w.link&&h.indexOf('live-pop')<0?h.replace(/<\/div>$/,`<span class="live-pop" role="link" tabindex="0" data-href="${w.link}">View live site ↗</span></div>`):h)(ARTS[w.art].thumb(w.link)):'';
const galImgs=w=>`<div class="gal">${w.gal.map((s,i)=>`<figure${i%3==0?' class="span"':''}>${media(s)}</figure>`).join('')}</div>`;
function renderGrid(){$('grid').innerHTML=works.map(w=>`<a href="${L('#/work/'+slug(w.t))}" class="card${w.wide?' wide':''}">${tm(w)||`<div class="ph"><span>${/Rive|Interactive|Character/.test(w.c)?'Rive / image':'Image'} placeholder</span></div>`}<h3>${w.t}</h3><small>${w.c}</small></a>`).join('');}
renderGrid();

function render(i){
 const w=works[i],n=works[(i+1)%works.length],reel=w.wide;
 $('case').innerHTML=`<article class="cs">
 <a class="back" href="#work">← All work</a>
 <p class="tag">${w.c}</p><h1>${w.t}</h1>
 ${w.out?`<p class="outcome"><small>Result</small><span>${w.out}</span></p>`:''}
 ${tm(w)?`<div class="hero-art">${tm(w)}</div>`:`<div class="ph hero-ph"><div>${reel?'<div class="play">▶</div>':''}<span>${reel?'Video / reel placeholder':'Rive / image placeholder'}</span></div></div>`}
 <div class="meta"><div><small>Year</small><b>${w.y}</b></div><div><small>Client</small><b>${w.cl}</b></div><div><small>Services</small><b>${w.sv}</b></div><div><small>Role</small><b>${w.r}</b></div></div>
 <div class="sec intro"><h4>Intro</h4><p>${fill((w.copy||COPY).intro,w)}</p></div>
 <div class="sec"><h4>Purpose</h4><p>${fill((w.copy||COPY).purpose,w)}</p></div>
 ${w.gal&&w.gal.length?galImgs(w):w.art?ARTS[w.art].gal():`<div class="gal"><div class="ph full"><span>Image / Rive placeholder</span></div><div class="ph"><span>Image placeholder</span></div><div class="ph"><span>Image placeholder</span></div></div>`}
 <div class="sec"><h4>Approach</h4><p>${fill((w.copy||COPY).approach,w)}</p></div>
 ${(r=>r.charAt(0)==='['&&window.SITE_CONFIG?'':`<div class="sec"><h4>Result</h4><p>${r}</p></div>`)(fill((w.copy||COPY).result,w))}
 <a class="next" href="${L('#/work/'+slug(n.t))}"><small>Next project →</small><h2>${n.t}</h2></a>
 </article>`;
}
/* ---- EDIT DYNAMIC MOTION BOXES HERE ---- */
const PLAY=["Click to strike · Parallax on hover","Hover to make him talk","Hover to walk · Click to jump","Press to dive · Switch between day and night","Move your cursor around · Click for a surprise"];
Object.assign(IMG,{mo:{"earth": "/assets/8df444ff6769.mp4", "valentine": "/assets/7c38da401adb.mp4", "labor": "/assets/4ff470b73777.mp4", "trompo": "/assets/04d85d9888ec.mp4", "pence": "/assets/37257c0908e1.mp4", "wv": "/assets/4d02fc600782.mp4", "anniv": "/assets/f963a6c38864.mp4", "zombie": "/assets/1623a0d11f8b.webp", "pie": "/assets/515d68642d35.mp4", "fall": "/assets/934af80b3eb7.mp4", "galaga": "/assets/c35383acc116.mp4", "july": "/assets/e5333e897786.mp4"}});
const MOTION_ITEMS=[
{cat:"client",k:"Animation · Vitacost · Earth Day",t:"Together We Will Make a Difference",d:"An Earth Day animation for Vitacost. A gardener planting a seedling on top of the globe carried a simple, hopeful message, and it reached 15 million views, bringing a wave of new eyes to the website. A big success for the company. <a href=\"https://giphy.com/gifs/Vitacost-earthday-vitacost-earthmonth-UrhK1JqZfyygypffxq\" target=\"_blank\" rel=\"noopener\">Watch on GIPHY ↗</a>",img:IMG.mo.earth},
{cat:"client",k:"Animation · Vitacost · Valentine’s Day",t:"Sent With Love",d:"A Valentine’s Day ad for Vitacost, with a little bird carrying a big heart. It didn’t bring a flood of traffic to the website, but it powered a smaller campaign and did its job, getting customers to shop at Vitacost for Valentine’s Day.",img:IMG.mo.valentine},
{cat:"client",k:"Email animation · Vitacost · Labor Day",t:"Labor Day Weekend",d:"A Labor Day campaign built as an animated email GIF, one of my favorite formats to design and animate. Animated emails consistently perform well, and this one did quite well in sales over Labor Day weekend.",img:IMG.mo.labor},
{cat:"client",k:"Email animation · Vitacost × iHerb",t:"Happy Anniversary",d:"An animated anniversary email for Vitacost and iHerb. Floating balloons, falling confetti and bold type turned a simple 15% off offer into a celebration, and the campaign performed well for the brand.",img:IMG.mo.anniv},
{cat:"client",k:"Email animation · Vitacost × iHerb · After Effects",t:"Thankful for You",d:"A Thanksgiving email for Vitacost and iHerb, animated frame by frame in After Effects. A steaming pie with a tiny smile, surrounded by autumn leaves, set a warm tone, and the campaign drove strong sales.",img:IMG.mo.pie},
{cat:"client",k:"Email animation · Vitacost × iHerb",t:"Happy Fall Y’all",d:"A fall email promoting up to 50% off health and wellness essentials. Hand-drawn trees, leaves and berries around bouncy, hand-lettered type gave the sale a cozy seasonal feel, and it performed well for Vitacost and iHerb.",img:IMG.mo.fall},
{cat:"client",k:"Experimental animation · Vitacost × iHerb",t:"Start Saving",d:"An experiment inspired by Galaga and classic Atari arcade games. A little ship collects coins while a savings counter climbs and Vitacost badges stand in for lives, turning a coupon into a game. A one-of-a-kind idea for Vitacost and iHerb.",img:IMG.mo.galaga},
{cat:"client",k:"Email animation · Vitacost",t:"Happy 4th of July",d:"A Fourth of July email for Vitacost. The hand-lettered type draws itself on in red and blue, a sparkler fizzles on the last letter, and a “from Vitacost” sticker pops in. It was another strong performer for the brand.",img:IMG.mo.july},
{cat:"personal",k:"Personal project · Kids channel",t:"Trompo Kids",d:"A logo animation for a kids’ channel I’m currently working on, built around a group of characters who each have a special skill for teaching kids the fundamentals of education.",img:IMG.mo.trompo},
{cat:"personal",k:"Personal project · Animation",t:"The Fly",d:"A just-for-fun project I made while watching a debate when a fly landed on Mike Pence’s head. It was a moment in history worth documenting, so I did it in a funny, animated way.",img:IMG.mo.pence},
{cat:"personal",k:"Personal project · Character animation",t:"Wanda & Vision",d:"Silly cartoon versions of Wanda and Vision, inspired by WandaVision, one of my favorite Marvel series on Disney+. A purely personal project made for fun.",img:IMG.mo.wv},
{cat:"personal",k:"Illustration · iPad",t:"Face Experiment",d:"An illustration drawn on my iPad. I loved layering in lots of small details, from the hand-inked texture in the background to the wrinkles and expressions, and experimenting with how far I could push the face.",img:IMG.mo.zombie}
];
const MOTION={title:"Motion",lead:"Email animations, illustration and experiments. Some drove real results for Vitacost and iHerb, others exist purely for fun.",items:MOTION_ITEMS};
function renderPlay(){$('play').innerHTML=`<section class="pl"><h1>${MOTION.title}</h1><p class="lead">${MOTION.lead}</p><div class="pfilter" role="group" aria-label="Filter projects"><button type="button" class="on" data-f="all" aria-pressed="true">All</button><button type="button" data-f="client" aria-pressed="false">Client work</button><button type="button" data-f="personal" aria-pressed="false">Personal projects</button></div><div class="pgrid">${MOTION.items.map(m=>`<div class="pc${m.wide?' full':''}" data-cat="${m.cat||''}">${m.embed?`<div class="ph has"><iframe src="${m.embed}" loading="lazy" allowfullscreen allow="autoplay;fullscreen" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>`:m.img?`<div class="mimg">${media(m.img,(m.t||'').replace(/"/g,''),m.ctrl)}</div>`:`<div class="ph"><span>Rive / interaction placeholder</span></div>`}${m.k?`<p class="mk">${m.k}</p>`:''}${m.t?`<h3 class="mt">${m.t}</h3>`:''}<p class="cap">${m.d||m.c||''}</p></div>`).join('')}</div></section>`}
renderPlay();
$('play').addEventListener('click',e=>{const b=e.target.closest('.pfilter button');if(!b)return;const f=b.dataset.f;$('play').querySelectorAll('.pfilter button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});$('play').querySelectorAll('.pc').forEach(c=>{c.hidden=f!=='all'&&c.dataset.cat!==f})});
function revealWork(){const w=$('work');if(w.hidden){w.hidden=false;w.classList.add('reveal')}}
function routeInner(){
 $('cta').classList.remove('open');
 const H=vh(),m=H.match(/^#\/work\/(.+)$/),isPlay=H==='#/dynamic-motion',isAbout=H==='#/about';
 const i=m?works.findIndex(w=>slug(w.t)===m[1]):-1;
 $('home').hidden=i>-1||isPlay||isAbout;$('case').hidden=i<0;$('play').hidden=!isPlay;$('about').hidden=!isAbout;
 if(i>-1){render(i);scrollTo(0,0)}
 else if(isPlay||isAbout)scrollTo(0,0);
 else{const id=H.slice(1);if(id==='work')revealWork();const el=id&&id[0]!=='/'&&$(id);if(el)el.scrollIntoView();else scrollTo(0,0)}
 document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on',(a.dataset.nav==='work'&&i>-1)||(a.dataset.nav==='play'&&isPlay)||(a.dataset.nav==='about'&&isAbout)));
 document.body.classList.toggle("no-topo",isAbout||isPlay||H==="#contact");
 setCta(isAbout||isPlay);
 {const key=i>-1?'w'+i:isPlay?'p':isAbout?'a':'h',el=i>-1?$('case'):isPlay?$('play'):isAbout?$('about'):$('home');
  if(!window.__wipe&&lastViewKey!==null&&key!==lastViewKey&&!matchMedia('(prefers-reduced-motion:reduce)').matches){el.classList.remove('pgin');void el.offsetWidth;el.classList.add('pgin');setTimeout(()=>el.classList.remove('pgin'),600)}
  lastViewKey=key}
 document.title=i>-1?works[i].t+' | Luis Lopez':isPlay?PAGE_TITLES.play:isAbout?PAGE_TITLES.about:PAGE_TITLES.home;
 if(PATHMODE){const cl=document.querySelector('link[rel=canonical]');if(cl)cl.href='https://luislopezcreates.com'+(i>-1?'/work/'+m[1]:isPlay?'/motion':isAbout?'/about':'/')}
}

/* v2: playhead wipe page transition */
var wipeEl=document.createElement('div');wipeEl.id='wipe';wipeEl.setAttribute('aria-hidden','true');document.body.appendChild(wipeEl);
var wipeBusy=false,wipeQ=false;
function viewKey(){const H=vh(),m=H.match(/^#\/work\/(.+)$/);return m?'w'+m[1]:H==='#/dynamic-motion'?'p':H==='#/about'?'a':'h'}
function route(){
 const RMm=matchMedia('(prefers-reduced-motion:reduce)').matches,k=viewKey(),pk=window.__vk;
 const keyOf=()=>{const H=vh(),m=H.match(/^#\/work\/(.+)$/);if(m){const i=works.findIndex(w=>slug(w.t)===m[1]);return i>-1?'w'+i:'h'}return H==='#/dynamic-motion'?'p':H==='#/about'?'a':'h'};
 if(wipeBusy){wipeQ=true;return}
 if(RMm||lastViewKey===null||keyOf()===lastViewKey){routeInner();window.__vk=k;return}
 wipeBusy=true;window.__wipe=true;wipeEl.classList.add('show');
 const o={fill:'forwards',easing:'cubic-bezier(.7,0,.2,1)'};
 wipeEl.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{...o,duration:420}).finished.then(()=>{
  routeInner();
  return wipeEl.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],{...o,duration:480}).finished}).then(()=>{
  wipeEl.classList.remove('show');wipeEl.getAnimations().forEach(a=>a.cancel());window.__wipe=false;wipeBusy=false;if(wipeQ){wipeQ=false;route()}})}
const cta=$('cta'),cf=$('cf'),ok=cta.querySelector('.cform-ok');
function openForm(){setNav(false);if(!cta.classList.contains('open')){cf.hidden=false;ok.hidden=true;cf.reset();cta.classList.add('open')}
 cta.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>{if(!cf.hidden)cf.name.focus({preventScroll:true})},500)}
function closeForm(){cta.classList.remove('open')}
document.querySelectorAll('[data-open-form]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();
 if(cta.contains(a)&&cta.classList.contains('open'))closeForm();else openForm()}));
addEventListener('keydown',e=>{if(e.key==='Escape')closeForm()});
/* mockup only: no message is actually sent. Hook up your form service here. */
cf.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(cf));
  if(CONTACT.endpoint){try{const r=await fetch(CONTACT.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0}catch(_){cf.querySelector('button').textContent='Could not send. Please email '+(CONTACT.email||'me directly')+'.';return}}
  else if(CONTACT.email){location.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('Message from '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+' ('+d.email+')')}
  cf.hidden=true;ok.hidden=false});
addEventListener('hashchange',route);
addEventListener('popstate',()=>{if(PATHMODE)route()});

/* ---- PASTE YOUR LINKS HERE ---- */
const LINKS={instagram:"https://www.instagram.com/thearawaknation/?hl=en",calendly:"https://calendly.com/rayflect5/30min",linkedin:"https://www.linkedin.com/in/rayflectx/",contra:"https://contra.com/luis_raymond_lopez_g0o0k5rp?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=luis_raymond_lopez_g0o0k5rp"};
function applyLinks(){document.querySelectorAll('[data-link]').forEach(a=>{const u=LINKS[a.dataset.link];
 if(u){a.href=u;a.target='_blank';a.rel='noopener';a.onclick=null}else{a.removeAttribute('target');a.href='#';a.onclick=e=>e.preventDefault()}})}
applyLinks();
/* ---- ABOUT PHOTO (embedded). Replace with your own data URI or image ---- */
let PHOTO="/assets/2ba6a487f45f.jpg";
/* ---- EDIT ABOUT COPY HERE ---- */
const ABOUT={
intro:"I'm Luis, a motion designer and interactive animator who makes pixels move for a living. Basically, I give computers very specific instructions on how to have a personality.",
paras:["With 10+ years in digital design, I've spent my time bringing ideas to life through motion, interactive experiences, animated ads, and digital campaigns. My toolkit includes Adobe Creative Suite, Figma, Rive, and a healthy disregard for&nbsp;how many layers one project actually needs.","When I'm not moving pixels&nbsp;around,&nbsp;I'm probably chasing a new creative idea, experimenting with something I probably didn't need to learn, or opening another browser tab I'll definitely get back to later."]
};
/* ---- EDIT RESUME HERE ---- */
const RESUME={file:"/assets/6cdc383ef318.pdf",
role:"Digital Designer / Motion",
contact:[],
summary:"Experienced Digital Motion Designer with 10+ years in digital media design, specializing in Adobe Creative Suite (Illustrator, Photoshop, Animate, After Effects, and Figma ). Proven expertise in technical graphic design, schematic creation, and production file preparation. Strong knowledge of typography, color theory, and layout design.",
jobs:[
["Digital Marketing Designer at Vacatia","Fort Lauderdale, FL | June 2026 - Present",["Design digital and print marketing materials for the marketing team, including emails, social media assets, fact sheets, retractable banners, and magazines.","Design and test A/B email variations in Figma to improve engagement and performance.","Created a Figma design system to support consistent, efficient design across marketing materials.","Produce videos from long-form to short-form content, along with social media assets and animations for the web.","Worked on websites, landing pages, and digital assets across email, social media, digital advertising, web banners, e-commerce, and digital campaigns."]],
["Digital Motion Designer at Kroger","Boca Raton, FL | August 2019 - May 2026 | Full Time",["Used Adobe Creative Suite, Figma, and Rive to design on-brand, story-driven assets for emails, landing pages, videos, interactive experiences, and paid media, using minimalist layouts, clear hierarchy, and strong typography.","Retouched stock photography to produce weekly B2B and B2C landing pages and designed e-commerce web experiences optimized for conversion, usability, and responsive design. Managed Shopify content updates and publishing.","Built paid media mockups in Adobe Photoshop and transformed them into interactive assets using Google Web Designer, Adobe Animate, and Hype 4. Produced animated paid social assets for Vitacost and Kroger that supported revenue growth.","Supported award-winning Vitacost email campaigns (AMP, dynamic, and responsive), with primary responsibility for graphics and GIF animations. Developed assets for product launches, promotions, and integrated campaigns across web, email, social, paid, and retail-partner channels.","Created wireframes, user flows, and Figma prototypes, partnering with marketing, developers, project managers, and stakeholders from concept through launch. Integrated AI-assisted workflows, including generative AI and prompt engineering, to speed up concepting and production."]],
["Digital Media Designer at Cendyn","Boca Raton, FL | May 2015 - October 2020 | Full Time",["Design, animate, and code interactive paid search ads tailored for the hospitality industry, using Adobe Animate, Illustrator, Photoshop, and Google Web Designer to deliver engaging digital experiences.","Retouch and resize stock photography for paid search ad formats. Build lightweight animated ads using GSAP (GreenSock Animation Platform) timelines to ensure optimal performance.","Cleaned up paid media assets to meet CDN and Google specifications, ensuring all files were optimized, compressed, and properly formatted for smooth web delivery and display.","Used Google Ad Validator, Rich Media Previewer, and Display & Video 360 Ad Tester to test paid media assets, troubleshoot issues, and ensure error-free code."]]
],
skills:["Email Designer","Illustration","UX/UI","Motion Designer","Paid Media/Social","Landing Pages","Klaviyo","Shopify","Storyboard Enthusiast","Video Editor","Art Direction","AI-Assisted Design Workflows"],
apps:[["Design","Adobe Photoshop, Adobe Illustrator, Affinity"],["Animation","Moho, Adobe AE"],["Interactive","Figma, Rive"],["Coding","HTML5, CSS3, MJML"],["Video editing","Davinci Resolve, Adobe Premiere"],["AI / LLM","Claude, Gemini"]],
edu:["BA in Media Arts and Animation - Art Institute","Continued Education - Udemy - Domestika - Motiondesign.school"],
lang:"Spanish - Fluently | English - Fluently"
};
function renderAbout(){const R=RESUME,hd=t=>`<h3 class="rs-h">${t}</h3>`;
const resumeHTML=`<section class="rs"><div class="rs-top"><div><div class="rs-title"><h2>Resume</h2>${R.file?`<a class="btn-dl" href="${R.file}" download="Luis_Lopez_Resume_2026.pdf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>Download resume</a>`:''}</div><p class="role">${R.role}</p></div></div>
${hd('Summary')}<p class="rs-sum">${R.summary}</p>
${hd('Experience')}<div>${R.jobs.map(j=>`<div class="job"><h3>${j[0]}</h3><p class="m">${j[1]}</p><ul>${j[2].map(b=>`<li>${b}</li>`).join('')}</ul></div>`).join('')}</div>
<div class="rs-cols"><div>${hd('Core skills')}<div class="chips">${R.skills.map(x=>`<span>${x}</span>`).join('')}</div></div><div>${hd('Apps')}<div class="apps">${R.apps.map(a=>`<div><b>${a[0].toUpperCase()}</b>${a[1]}</div>`).join('')}</div></div>
<div class="edu">${hd('Education')}${R.edu.map(e=>`<p>${e}</p>`).join('')}</div><div class="edu">${hd('Languages')}<p>${R.lang}</p></div></div></section>`;
$('about').innerHTML=`<section class="ab"><h1>About</h1><div class="ab-top"><div class="ab-ph ab-img"><img src="${PHOTO}" alt="Luis Lopez smiling in front of palm trees"></div><div class="ab-copy"><p class="big">${ABOUT.intro}</p>${ABOUT.paras.map(t=>`<p>${t}</p>`).join('')}</div></div></section>`+'<hr class="sep">'+resumeHTML;
}
renderAbout();
/* Say hi / Reach out heading with wavy hover */
const SUB="<span>I’ll reveal why moving one pixel to the left is a<br class=\"d\"> perfectly reasonable use of 20 minutes. 🎨</span>";
const CONTACT={main:"Say hi.",about:"Reach out.",sub:SUB,book:"https://calendly.com/rayflect5/30min",email:"",endpoint:""};
function setCta(about){const c=[about?CONTACT.about:CONTACT.main,CONTACT.sub],h=document.querySelector('.cta h2');h.classList.add('wavy');
 h.innerHTML=[...c[0]].map((ch,i)=>`<span style="--i:${i}">${ch===' '?'&nbsp;':ch}</span>`).join('');h.nextElementSibling.innerHTML=c[1]}
const root=document.documentElement,inputs=[...document.querySelectorAll('input[type=color]')];
const def={};
function hex(v){const c=document.createElement('canvas').getContext('2d');c.fillStyle=v.trim();return c.fillStyle}
inputs.forEach(i=>{const k=i.dataset.v;def[k]=hex(getComputedStyle(root).getPropertyValue(k));i.value=def[k];
  i.addEventListener('input',()=>{root.style.setProperty(k,i.value);save()})});
function save(){try{const o={};inputs.forEach(i=>o[i.dataset.v]=i.value);localStorage.setItem('luis-theme-v4',JSON.stringify(o))}catch(e){}}
try{const s=JSON.parse(localStorage.getItem('luis-theme-v4')||'null');if(s)inputs.forEach(i=>{if(s[i.dataset.v]){i.value=s[i.dataset.v];root.style.setProperty(i.dataset.v,i.value)}})}catch(e){}
document.getElementById('reset').onclick=()=>{inputs.forEach(i=>{i.value=def[i.dataset.v];root.style.removeProperty(i.dataset.v)});try{localStorage.removeItem('luis-theme-v4')}catch(e){}};
const nav=document.querySelector('nav'),bg=document.getElementById('burger');
function setNav(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)}
bg.onclick=()=>setNav(!nav.classList.contains('open'));
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
document.getElementById('tog').onclick=()=>document.getElementById('tp').classList.toggle('open');
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#work"]');if(!a)return;e.preventDefault();if(vh()!=='#work')navTo('#work');else route()});
document.addEventListener('click',e=>{if(!PATHMODE||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;const h=a.getAttribute('href');if(/^\/(work\/[^\/]+|motion|about)?\/?$/.test(h)){e.preventDefault();navTo(fromPath(h))}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.live-pop')){e.preventDefault();e.target.click()}});
document.addEventListener('click',e=>{const b=e.target.closest('.live-pop');if(!b)return;e.preventDefault();e.stopPropagation();const a=document.createElement('a');a.href=b.dataset.href;a.target='_blank';a.rel='noopener noreferrer';a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),300)},true);
route();

/* LL logo: each click on an L cycles outline -> purple -> green -> outline, with a little bounce; also goes home */
(function(){document.querySelectorAll('#lg .L').forEach(g=>{
 const go=e=>{e.preventDefault();g.dataset.s=String((+g.dataset.s+1)%3);g.classList.remove('pop');void g.getBoundingClientRect();g.classList.add('pop');
  const h=vh();if(h&&h!=='#/')navTo('#/');else scrollTo({top:0,behavior:'smooth'})};
 g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go(e)});
 g.addEventListener('animationend',()=>g.classList.remove('pop'))})})();

;(function(){const n=document.querySelector('nav');if(!n)return;const f=()=>n.classList.toggle('navbg',(window.scrollY||document.documentElement.scrollTop)>8);addEventListener('scroll',f,{passive:true});f()})();


;(function(){const root=document.documentElement,b=document.getElementById('themeSw');if(!b)return;const set=(dark,save)=>{if(dark)root.removeAttribute('data-theme');else root.setAttribute('data-theme','light');b.setAttribute('aria-checked',dark?'true':'false');b.setAttribute('aria-label',dark?'Dark mode':'Light mode');if(save){try{localStorage.setItem('luis-mode',dark?'dark':'light')}catch(e){}}};set(root.getAttribute('data-theme')!=='light',false);b.addEventListener('click',()=>set(b.getAttribute('aria-checked')!=='true',true))})();


/* ---- subtle interactions: scroll reveals, magnetic buttons, ¡Wepa! easter egg ---- */
(function(){
 const rm=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 /* 1. scroll reveals: elements fade up as they enter the screen (classes are added by script, so nothing is ever hidden without JS) */
 if(!rm.matches&&'IntersectionObserver' in window){
  const SEL='#grid>.card,#do>div,.head,.pgrid>.pc,.cs .sec,.job,.rs-cols>div';
  const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.style.transitionDelay=Math.min(k++,5)*70+'ms';el.classList.add('in');setTimeout(()=>{el.classList.remove('rv','in');el.style.transitionDelay=''},1100)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  const tag=r=>{const list=r.matches&&r.matches(SEL)?[r]:[];r.querySelectorAll&&list.push(...r.querySelectorAll(SEL));list.forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;el.classList.add('rv');io.observe(el)})};
  tag(document.body);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)tag(n)}))).observe(document.body,{childList:true,subtree:true});
 }
 /* 3. easter egg: click ¡Wepa! five times, or type "wepa" */
 const LINES=['¡Wepa! You found it.','¡Wepa wepa! Nobody clicks that five times… except you.','Okay okay, ¡wepa! Thanks for poking around.','You have excellent curiosity. ¡Wepa!'];
 let busy=false;
 function wepa(x,y){if(busy)return;busy=true;
  const t=document.createElement('div');t.className='wepa-toast';t.setAttribute('role','status');t.textContent=LINES[Math.floor(Math.random()*LINES.length)];document.body.append(t);
  if(!rm.matches){const cols=['#3ddcb4','#a0a0cf','#ffffff','#2fcba4','#6767a6'],box=document.createElement('div');box.className='wepa-burst';document.body.append(box);
   for(let k=0;k<26;k++){const d=document.createElement('i'),a=Math.random()*Math.PI*2,dist=70+Math.random()*130,sz=6+Math.random()*8;
    d.style.cssText='left:'+x+'px;top:'+y+'px;width:'+sz+'px;height:'+sz+'px;background:'+cols[k%cols.length]+';border-radius:'+(k%3?'50%':'2px');box.append(d);
    d.animate([{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1},{transform:'translate('+(Math.cos(a)*dist-sz/2).toFixed(0)+'px,'+(Math.sin(a)*dist+60-sz/2).toFixed(0)+'px) scale(.4) rotate('+(Math.random()*360).toFixed(0)+'deg)',opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'})}
   setTimeout(()=>box.remove(),1600)}
  requestAnimationFrame(()=>t.classList.add('on'));
  setTimeout(()=>{t.classList.remove('on');setTimeout(()=>{t.remove();busy=false},400)},2600)}
 let clicks=0,ct=0;
 document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('#hg');if(!w)return;clearTimeout(ct);clicks++;ct=setTimeout(()=>clicks=0,1600);if(clicks>=5){clicks=0;const r=w.getBoundingClientRect();wepa(r.left+r.width/2,r.top+r.height/2)}});
 let typed='';addEventListener('keydown',e=>{const el=e.target;if(el&&(el.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))||e.metaKey||e.ctrlKey||e.altKey||e.key.length!==1)return;typed=(typed+e.key.toLowerCase()).slice(-4);if(typed==='wepa'){typed='';wepa(innerWidth/2,innerHeight*.4)}});
})();
/* videos only load and play while they are on screen (and never autoplay for people who prefer reduced motion) */
(function(){const rm=matchMedia('(prefers-reduced-motion: reduce)');
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.preload='auto';const p=v.play();p&&p.catch&&p.catch(()=>{})}else v.pause()}),{rootMargin:'200px 0px'}):null;
const reg=v=>{if(v.dataset.lzr)return;v.dataset.lzr=1;if(rm.matches){v.controls=true;v.preload='metadata';return}if(io)io.observe(v);else v.autoplay=true};
const scan=r=>r.querySelectorAll&&r.querySelectorAll('video[data-lz]').forEach(reg);
scan(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches('video[data-lz]'))reg(n);else scan(n)}}))).observe(document.documentElement,{childList:true,subtree:true})})();
/* wave engine: one continuous phase per word, so the loop never skips; hovering eases speed and height to a slow stop */
;(function(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const st=new WeakMap(),PER=1,STEP=.09;
 const groups=[
  {box:()=>document.querySelector('.hero h1'),sel:'.wl',idle:true,on:b=>!b.matches(':hover')},
  {box:()=>document.querySelectorAll('.cta .wavy'),sel:'span',idle:true,on:b=>{const c=b.closest('.cta');return !(b.matches(':hover')||(c&&c.matches(':hover:not(.open)')))}}
 ];
 let last=performance.now();
 function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  for(const g of groups){
   const r=g.box();const boxes=!r?[]:(r.length!==undefined?[...r]:[r]);
   for(const b of boxes){
    if(!b.offsetParent)continue;
    let o=st.get(b);if(!o){o={lvl:0,ph:0};st.set(b,o)}
    const target=g.on(b)?1:0;
    o.lvl+=(target-o.lvl)*(1-Math.pow(target>o.lvl?.02:.18,dt));   /* quick to start, a slow 2-3 second glide to a stop */
    if(o.lvl<.002&&target===0){o.lvl=0}
    o.ph+=dt*2*Math.PI/PER*o.lvl;
    const spans=b.querySelectorAll(g.sel);
    spans.forEach((el,k)=>{
     const i=parseFloat(el.style.getPropertyValue('--i'));const idx=isNaN(i)?k:i;
     const y=-.2*o.lvl*(1-Math.cos(o.ph-idx*STEP*2*Math.PI/PER))/2;
     el.style.translate=o.lvl?'0 '+y.toFixed(4)+'em':'none';
    });
   }
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
})();


/* v2 effects: nav marker, hero weight follow, count-up */
(function(){
 var RMq=matchMedia('(prefers-reduced-motion:reduce)').matches,links=document.querySelector('nav .links'),mk=document.getElementById('nmark');
 function place(a){if(!a||!mk||getComputedStyle(mk).display==='none')return;mk.style.opacity=1;mk.style.width=a.offsetWidth+'px';mk.style.transform='translateX('+a.offsetLeft+'px)'}
 function rest(){var a=links.querySelector('a.on');if(a)place(a);else if(mk)mk.style.opacity=0}
 links.querySelectorAll('a').forEach(function(a){['mouseenter','focus'].forEach(function(e){a.addEventListener(e,function(){place(a)})});['mouseleave','blur'].forEach(function(e){a.addEventListener(e,rest)})});
 addEventListener('resize',rest);new MutationObserver(rest).observe(links,{attributes:true,subtree:true,attributeFilter:['class']});setTimeout(rest,200);
 var tx=-1,px=-1,last=0,hero=document.querySelector('.hero');
 addEventListener('pointermove',function(e){if(!hero)return;var b=hero.getBoundingClientRect();if(e.clientY>=b.top&&e.clientY<=b.bottom){tx=e.clientX;last=performance.now()}},{passive:true});
 function tick(n){
  if(hero&&!RMq&&hero.offsetParent){var hb=hero.getBoundingClientRect();if(hb.bottom>0&&hb.top<innerHeight){
   var chars=document.querySelectorAll('#hg .wl');if(chars.length){
    var h1=document.getElementById('hg').getBoundingClientRect(),w=h1.width;
    if(n-last>2200||tx<0)tx=h1.left+w*(.5+.62*Math.sin(n/1000*.7-1.2));
    px=px<0?tx:px+(tx-px)*.1;var R=Math.max(120,w*.55);
    chars.forEach(function(c){var b=c.getBoundingClientRect(),cx=b.left+b.width/2,k=Math.max(0,1-Math.abs(cx-px)/R),e=k*k*(3-2*k);c.style.fontVariationSettings='"wght" '+Math.round(420+380*e)+',"wdth" '+Math.round(100-18*e)})}}}
  requestAnimationFrame(tick)}
 setTimeout(function(){requestAnimationFrame(tick)},1400);
 document.querySelectorAll('[data-count]').forEach(function(el){var to=parseFloat(el.dataset.count),suf=el.dataset.suf||'',dec=(el.dataset.count.split('.')[1]||'').length;
  var fmt=function(v){return v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf};
  if(RMq){el.textContent=fmt(to);return}el.textContent=fmt(0);
  var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();var t0=performance.now();(function f(n){var p=Math.min(1,(n-t0)/1400);el.textContent=fmt(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)})(t0)});io.observe(el)});
})();

