/* script.js
   Simple, beginner-friendly interactions:
   - Mobile nav toggle
   - Copy email to clipboard with small feedback
   - Highlight nav links on scroll (lightweight)
*/

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
navToggle && navToggle.addEventListener('click', ()=>{
  if(nav.style.display === 'flex'){
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
  }
});

// Copy email button
const copyBtn = document.getElementById('copy-email');
const emailEl = document.getElementById('email');
if(copyBtn && emailEl){
  copyBtn.addEventListener('click', async () => {
    const email = emailEl.textContent.trim();
    try{
      await navigator.clipboard.writeText(email);
      const original = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(()=> copyBtn.textContent = original, 1800);
    }catch(e){
      // Fallback: open mail client if clipboard is unavailable
      window.location.href = `mailto:${email}`;
    }
  });
}

// Highlight nav links on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
function onScroll(){
  const scrollPos = window.scrollY + 120; // offset for header
  sections.forEach(section =>{
    if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
      const id = section.getAttribute('id');
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  })
}
window.addEventListener('scroll', onScroll);
onScroll();
