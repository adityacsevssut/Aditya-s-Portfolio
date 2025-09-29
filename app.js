document.addEventListener('DOMContentLoaded', () => {
  // --- RESPONSIVE SIDE NAVIGATION MENU ---
  const navToggle = document.getElementById('nav-toggle');
  const sideNav = document.getElementById('side-nav');
  const navLinks = document.querySelectorAll('.nav-link, .header-nav-link, .hero-cta-button');

  navToggle.addEventListener('click', () => {
    sideNav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      sideNav.classList.remove('open');
      navToggle.classList.remove('open');
    });
  });

  // --- SMOOTH SCROLL & ACHIEVEMENTS TOGGLE ---
  navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') {
        event.preventDefault();
        const achievementsSection = document.getElementById('achievements');
        if (achievementsSection) {
          achievementsSection.classList.remove('hidden');
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = achievementsSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
        return;
      }
      
      event.preventDefault();
      const targetSection = document.querySelector(targetId);

      if (targetId === '#achievements' && targetSection) {
        targetSection.classList.remove('hidden');
      }

      if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- DYNAMIC TEXT ANIMATION ---
  const texts = ["Web Developer", "Competitive Programmer", "Tech Enthusiast", "Aspiring ML Engineer"];
  let index = 0;
  const span = document.querySelector(".hero-subtitle-highlight");

  if (span) {
    setInterval(() => {
      span.style.opacity = 0;
      setTimeout(() => {
        index = (index + 1) % texts.length;
        span.textContent = texts[index];
        span.style.opacity = 1;
      }, 500);
    }, 2500);
  }

  // --- INTERSECTION OBSERVER FOR SCROLL-IN EFFECTS ---
  const slideInElements = document.querySelectorAll('.slide-in-element');
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  slideInElements.forEach(element => {
    observer.observe(element);
  });

  // --- THEME TOGGLE FUNCTIONALITY ---
  const themeToggleBtn = document.querySelector('.theme-toggle-btn');
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
  }

  themeToggleBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
      body.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });

  // --- SCROLL-TO-TOP BUTTON ---
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });
  }

  // --- NEW FEATURE: SCROLL PROGRESS BAR ---
  const progressBarContainer = document.createElement('div');
  progressBarContainer.className = 'scroll-progress-bar';
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar-inner';
  progressBarContainer.appendChild(progressBar);
  document.body.prepend(progressBarContainer);

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${scrollProgress}%`;
  });

  // --- NEW FEATURE: ACTIVE NAVIGATION LINK ON SCROLL ---
  const sections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .header-nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        allNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -60% 0px' });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // --- NEW FEATURE: AJAX CONTACT FORM SUBMISSION ---
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = 'Sending...';
        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) {
                formMessage.textContent = 'Thank you! Your message has been sent successfully.';
                formMessage.style.color = 'var(--highlight-color)';
                contactForm.reset();
            } else {
                throw new Error('Network response was not ok.');
            }
        } catch (error) {
            formMessage.textContent = 'Oops! Something went wrong. Please try again later.';
            formMessage.style.color = '#ff6b6b';
        } finally {
            formMessage.style.display = 'block';
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 6000);
        }
    });
  }
});