/*
  main.js: interactive behavior for Abdoulaye Kebe portfolio
  handles mobile nav, form, animations, back-to-top button
*/

// Mobile navigation toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Simple contact form handler (placeholder, replace with real submission)
const contactForm = document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
  });
}

// Animate skill bars when section comes into view
const skillsSection = document.getElementById('skills');
const skillFills = document.querySelectorAll('.bar .fill');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      skillFills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => { fill.style.width = width; }, 100);
      });
      observer.unobserve(skillsSection);
    }
  });
}, {threshold:0.3});

if(skillsSection){
  observer.observe(skillsSection);
}

// reveal sections with fade-in
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
  threshold: 0.2,
};
const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// back-to-top button visibility
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if(window.scrollY > 300) backToTop.classList.add('show');
  else backToTop.classList.remove('show');
});
