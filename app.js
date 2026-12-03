const menu=document.querySelector('.mobile-menu');const mobileNav=document.querySelector('.mobile-nav');menu?.addEventListener('click',()=>{const isOpen=mobileNav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));});mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
const modal=document.getElementById('glossary');document.getElementById('open-glossary')?.addEventListener('click',()=>{modal.hidden=false});document.getElementById('close-glossary')?.addEventListener('click',()=>{modal.hidden=true});modal?.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)modal.hidden=true});
document.querySelectorAll('.defi-item').forEach(item=>item.addEventListener('click',()=>item.classList.toggle('expanded')));
const navLinks=[...document.querySelectorAll('.nav-link')];const sections=[...document.querySelectorAll('main section[id]')];const progress=document.querySelector('.reading-progress span');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));const index=sections.indexOf(entry.target);if(progress)progress.style.width=((index+1)/sections.length*100)+'%';}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>observer.observe(section));

/* Interactive architecture and transaction-flow models */
let modelRotation=0;
const model=document.querySelector('.model-cube');
function setModelRotation(){if(model)model.style.transform='rotateX(-18deg) rotateY('+modelRotation+'deg)'}
document.querySelectorAll('[data-model-turn]').forEach(button=>button.addEventListener('click',()=>{modelRotation+=Number(button.dataset.modelTurn);setModelRotation()}));
document.querySelector('[data-model-reset]')?.addEventListener('click',()=>{modelRotation=0;setModelRotation()});
const flowStages=[
['STAGE 01 / BITCOIN','The Bitcoin-side commit/reveal envelope is carried in transaction witness data and read by indexers to reconstruct protocol state.'],
['STAGE 02 / BITCOIN LIGHT RELAY','The described reflection path uses BitcoinLightRelay and waits for a 24-block depth before the Bitcoin-side state is reflected.'],
['STAGE 03 / SP1 GUEST','The SP1 guest revalidates Bitcoin blocks and envelopes before the state is accepted on the Ethereum side.'],
['STAGE 04 / ETHEREUM POOL','The confidential pool records state in Merkle trees. The research describes batches of up to 256 operations verified with one SP1 proof.'],
['STAGE 05 / RETURN TO BITCOIN','For the reverse direction, a second guest proves final pool state through sp1-helios so the state can be reflected back to Bitcoin.']
];
document.querySelectorAll('[data-flow-step]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.flowStep);document.querySelectorAll('[data-flow-step]').forEach(b=>{const active=b===button;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});const label=document.getElementById('flow-detail-label');const copy=document.getElementById('flow-detail-copy');if(label)label.textContent=flowStages[i][0];if(copy)copy.textContent=flowStages[i][1]}));
