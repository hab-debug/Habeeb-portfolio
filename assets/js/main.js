/* =====================
   SCROLL REVEAL BASE
===================== */
const sr = ScrollReveal({
  origin: 'bottom',
  distance: '40px',
  duration: 800,
  delay: 100,
  reset: false
});
/* =====================
   MOBILE NAV TOGGLE
===================== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show-menu');
});

/* =====================
   HERO ANIMATIONS
===================== */
sr.reveal('.hero__label', { delay: 200 });
sr.reveal('.hero__title', { delay: 300 });
sr.reveal('.hero__description', { delay: 400 });
sr.reveal('.hero__actions', { delay: 500 });

/* =====================
   ABOUT ANIMATIONS
===================== */
sr.reveal('.about__intro', { delay: 200 });
sr.reveal('.about__text', { delay: 300 });
sr.reveal('.principle', { interval: 150 });

/* =====================
   SKILLS ANIMATIONS
===================== */
sr.reveal('.skills__intro', { delay: 200 });
sr.reveal('.skills__group', { interval: 150 });

/* =====================
   PROJECTS ANIMATIONS
===================== */
sr.reveal('.projects__intro', { delay: 200 });
sr.reveal('.project', { interval: 200 });

sr.reveal('.project__image', { delay: 200 });
sr.reveal('.project__content', { delay: 350 });

/* =====================
   EXPERIENCE ANIMATIONS
===================== */
sr.reveal('.experience__intro', { delay: 200 });
sr.reveal('.step', { interval: 200 });

/* =====================
   CONTACT ANIMATIONS
===================== */
sr.reveal('.contact__intro', { delay: 200 });
sr.reveal('.contact__form', { delay: 300 });
sr.reveal('.contact__info', { delay: 350 });

/* =====================
   FOOTER ANIMATION
===================== */
sr.reveal('.footer__container', { delay: 200 });
