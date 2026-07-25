// ============ Typed role text ============
const roles = ["Full Stack Java Developer", "Backend & Data Enthusiast", "Embedded Systems Tinkerer"];
const typedEl = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop(){
  const current = roles[roleIndex];
  if(!deleting){
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if(charIndex === current.length){
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if(charIndex === 0){
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

// ============ RFID scan sequence in hero panel ============
const rfidBody = document.getElementById('rfidBody');
const rfidLed = document.getElementById('rfidLed');

const scanLines = [
  { text: '> initializing scanner...', delay: 300 },
  { text: '> waiting for tag<span class="dots">...</span>', delay: 1100 },
  { text: '<span class="tag-line">tag detected: 0x7F3A21</span>', delay: 1300 },
  { text: '> verifying credentials...', delay: 1000 },
  { text: '<span class="granted-line">✓ ACCESS GRANTED — welcome</span>', delay: 900, grant:true },
  { text: '> gate opening... slot #04 assigned', delay: 1200 }
];

function runScanSequence(){
  rfidBody.innerHTML = '';
  rfidLed.classList.remove('granted');
  let total = 0;
  scanLines.forEach((line, i) => {
    total += line.delay;
    setTimeout(() => {
      const p = document.createElement('p');
      p.innerHTML = line.text;
      p.style.animationDelay = '0s';
      rfidBody.appendChild(p);
      if(line.grant){ rfidLed.classList.add('granted'); }
    }, total);
  });
  total += 2600;
  setTimeout(runScanSequence, total);
}
runScanSequence();

// ============ Skill bar fill on scroll ============
const skillRows = document.querySelectorAll('.skill-row');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const fill = entry.target.querySelector('.skill-fill');
      const level = entry.target.getAttribute('data-level');
      fill.style.width = level + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
skillRows.forEach(row => skillObserver.observe(row));

// ============ Nav active link on scroll + background ============
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section, header.hero');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  navbar.style.boxShadow = scrollY > 20 ? '0 6px 24px -12px rgba(0,0,0,0.6)' : 'none';
  backToTop.classList.toggle('show', scrollY > 600);

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if(scrollY >= top){ current = sec.getAttribute('id'); }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ============ Mobile nav toggle ============
const navToggle = document.getElementById('navToggle');
const navLinksList = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
});

navLinksList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinksList.classList.remove('open'));
});
