const eventDate=new Date("2025-12-14T09:00:00+07:00");
let selectedPackage=null;
const daysEl=document.getElementById("cd-days");
const hoursEl=document.getElementById("cd-hours");
const minsEl=document.getElementById("cd-mins");
const secsEl=document.getElementById("cd-secs");
function updateCountdown(){const now=new Date();let diff=eventDate-now;if(diff<=9){daysEl.textContent="00";hoursEl.textContent="00";minsEl.textContent="00";secsEl.textContent="00";return}const d=Math.floor(diff/864e5);diff-=d*864e5;const h=Math.floor(diff/36e5);diff-=h*36e5;const m=Math.floor(diff/6e4);diff-=m*6e4;const s=Math.floor(diff/1e3);daysEl.textContent=String(d).padStart(2,"0");hoursEl.textContent=String(h).padStart(2,"0");minsEl.textContent=String(m).padStart(2,"0");secsEl.textContent=String(s).padStart(2,"0")}
setInterval(updateCountdown,1000);updateCountdown();
document.querySelectorAll('[data-acc]').forEach(btn=>{btn.addEventListener('click',()=>{const item=btn.closest('.acc-item');const open=item.classList.toggle('open');document.querySelectorAll('.acc-item').forEach(i=>{if(i!==item)i.classList.remove('open')});if(open){const c=item.querySelector('.acc-content');c.style.maxHeight='none'}})});
const overlay=document.querySelector('[data-modal]');
function openModal(){overlay.style.display='flex'}
function closeModal(){overlay.style.display='none'}
document.querySelectorAll('[data-action="open-modal"]').forEach(el=>el.addEventListener('click',()=>{selectedPackage=null;openModal()}));
document.querySelectorAll('[data-package]').forEach(el=>{
  el.addEventListener('click',()=>{
    const pkg=el.getAttribute('data-package');
    selectedPackage=pkg;
    openModal();
    const sel=document.querySelector('select[name="type"]');
    if(sel){sel.value='Free Entry'}
    const result=document.getElementById('form-result');
    if(result){result.hidden=true}
    const nameInput=document.querySelector('input[name="name"]');
    if(nameInput && pkg){nameInput.placeholder=`Nama (paket ${pkg})`}
  })
});
document.querySelector('[data-action="close-modal"]').addEventListener('click',closeModal);
overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal()});
const form=document.getElementById('ticket-form');
const result=document.getElementById('form-result');
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const name=(data.get('name')||'').toString().trim();const email=(data.get('email')||'').toString().trim();const phone=(data.get('phone')||'').toString().trim();const type=(data.get('type')||'').toString().trim();if(!name||!email||!phone||!type){result.textContent='Lengkapi data terlebih dahulu.';result.style.color='var(--danger)';result.hidden=false;return}const adminWa='628987425591';const info=selectedPackage?`Paketan: ${selectedPackage}`:`Tiket: ${type}`;const text=`Halo Admin INAUGURASI X PGT 2025%0A`+`Nama: ${encodeURIComponent(name)}%0A`+`Email: ${encodeURIComponent(email)}%0A`+`HP: ${encodeURIComponent(phone)}%0A`+`${encodeURIComponent(info)}`;const url=`https://wa.me/${adminWa}?text=${text}`;window.location.href=url;closeModal();form.reset();});
document.querySelectorAll('.nav a').forEach(a=>{a.addEventListener('click',e=>{const href=a.getAttribute('href');if(href&&href.startsWith('#')){e.preventDefault();const el=document.querySelector(href);if(el){window.scrollTo({top:el.offsetTop-70,behavior:'smooth'})}}})});
