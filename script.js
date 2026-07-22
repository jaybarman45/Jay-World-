/* ==========================================================================
   JAY BARMAN PORTFOLIO — INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. MOBILE MENU SHOW / HIDE
     ========================================================================== */
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');

  // Show Menu
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  // Hide Menu
  if (navClose) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  }

  // Close Mobile Menu When Clicking Any Nav Link
  const navLinks = document.querySelectorAll('.nav-link');
  const linkAction = () => {
    navMenu.classList.remove('show-menu');
  };
  navLinks.forEach(link => link.addEventListener('click', linkAction));

  /* ==========================================================================
     2. CHANGE BACKGROUND HEADER ON SCROLL
     ========================================================================== */
  const header = document.getElementById('header');
  const scrollHeader = () => {
    if (window.scrollY >= 50) {
      header.classList.add('scroll-header');
    } else {
      header.classList.remove('scroll-header');
    }
  };
  window.addEventListener('scroll', scrollHeader);

  /* ==========================================================================
     3. TYPEWRITER ANIMATION EFFECT
     ========================================================================== */
  const typewriterElement = document.getElementById('typewriter');
  const wordsToType = [
    "Responsive Websites.",
    "Interactive Web Apps.",
    "Clean Code Systems.",
    "Modern UI/UX Experiences."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentWord = wordsToType[wordIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % wordsToType.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  /* ==========================================================================
     4. SCROLL SECTIONS ACTIVE LINK HIGHLIGHTER
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');

  const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const sectionsClass = document.querySelector(`.nav-menu a[href*='${sectionId}']`);

      if (sectionsClass) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          sectionsClass.classList.add('active-link');
        } else {
          sectionsClass.classList.remove('active-link');
        }
      }
    });
  };

  window.addEventListener('scroll', scrollActive);

  /* ==========================================================================
     5. DARK / LIGHT THEME TOGGLE (WITH LOCALSTORAGE)
     ========================================================================== */
  const themeButton = document.getElementById('theme-button');
  const darkThemeClass = 'dark-theme';
  const lightThemeClass = 'light-theme';

  // Selected theme from local storage
  const selectedTheme = localStorage.getItem('selected-theme');

  // Determine current theme
  const getCurrentTheme = () => 
    document.body.classList.contains(lightThemeClass) ? 'light' : 'dark';

  if (selectedTheme) {
    if (selectedTheme === 'light') {
      document.body.classList.remove(darkThemeClass);
      document.body.classList.add(lightThemeClass);
      if (themeButton) {
        themeButton.innerHTML = '<i class="fa-regular fa-moon theme-icon"></i>';
      }
    } else {
      document.body.classList.add(darkThemeClass);
      document.body.classList.remove(lightThemeClass);
      if (themeButton) {
        themeButton.innerHTML = '<i class="fa-regular fa-sun theme-icon"></i>';
      }
    }
  }

  if (themeButton) {
    themeButton.addEventListener('click', () => {
      if (document.body.classList.contains(lightThemeClass)) {
        document.body.classList.remove(lightThemeClass);
        document.body.classList.add(darkThemeClass);
        themeButton.innerHTML = '<i class="fa-regular fa-sun theme-icon"></i>';
      } else {
        document.body.classList.add(lightThemeClass);
        document.body.classList.remove(darkThemeClass);
        themeButton.innerHTML = '<i class="fa-regular fa-moon theme-icon"></i>';
      }
      
      localStorage.setItem('selected-theme', getCurrentTheme());
    });
  }

  /* ==========================================================================
     6. SHOW SCROLL TOP BUTTON
     ========================================================================== */
  const scrollTop = document.getElementById('scroll-top');
  const showScrollTop = () => {
    if (window.scrollY >= 350) {
      scrollTop.classList.add('show-scroll');
    } else {
      scrollTop.classList.remove('show-scroll');
    }
  };
  window.addEventListener('scroll', showScrollTop);

  /* ==========================================================================
     7. CONTACT FORM SUBMISSION FEEDBACK
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      // Temporary Sending UI feedback
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

      setTimeout(() => {
        submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fa-solid fa-check"></i>';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
          submitBtn.style.background = '';
        }, 3000);
      }, 1500);
    });
  }

});



/* ==========================================================================
   2. CHANGE BACKGROUND HEADER & AUTO-CLOSE MENU ON SCROLL
   ========================================================================== */
const header = document.getElementById('header');

const scrollHeader = () => {
  // Sticky header shadow on scroll
  if (window.scrollY >= 50) {
    header.classList.add('scroll-header');
  } else {
    header.classList.remove('scroll-header');
  }

  // Auto-close mobile menu drawer when scrolling
  if (navMenu && navMenu.classList.contains('show-menu')) {
    navMenu.classList.remove('show-menu');
  }
};

window.addEventListener('scroll', scrollHeader);
