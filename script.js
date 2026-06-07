// ===== GRAND HORIZON HOTEL - JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== LOADING SCREEN =====
  const loadingScreen = document.querySelector('.loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }, 1500);
  });

  // Fallback: force hide after 4s
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 4000);

  // ===== SCROLL PROGRESS BAR =====
  const scrollProgress = document.querySelector('.scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
  });

  // ===== STICKY HEADER =====
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ===== MOBILE MENU =====
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });

  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // ===== DARK MODE TOGGLE =====
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  // ===== HERO SLIDER =====
  const heroSlides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;

  function nextSlide() {
    heroSlides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add('active');
  }

  if (heroSlides.length > 1) {
    setInterval(nextSlide, 6000);
  }

  // ===== ANIMATED COUNTERS =====
  const counters = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      countersAnimated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = target / 80;
        const duration = 2000;
        const stepTime = duration / 80;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = Math.floor(current) + suffix;
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', animateCounters);

  // ===== ROOM SEARCH FILTER =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const roomCards = document.querySelectorAll('.room-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      roomCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ===== BOOKING FORM VALIDATION =====
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      bookingForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));

      // Validate check-in
      const checkin = document.getElementById('checkinDate');
      if (!checkin.value) {
        showError(checkin, 'Please select a check-in date');
        isValid = false;
      }

      // Validate check-out
      const checkout = document.getElementById('checkoutDate');
      if (!checkout.value) {
        showError(checkout, 'Please select a check-out date');
        isValid = false;
      } else if (checkin.value && new Date(checkout.value) <= new Date(checkin.value)) {
        showError(checkout, 'Check-out must be after check-in');
        isValid = false;
      }

      // Validate guests
      const guests = document.getElementById('numGuests');
      if (!guests.value || guests.value < 1) {
        showError(guests, 'Please enter number of guests');
        isValid = false;
      }

      // Validate room type
      const roomType = document.getElementById('roomType');
      if (!roomType.value) {
        showError(roomType, 'Please select a room type');
        isValid = false;
      }

      if (isValid) {
        showToast('Booking request submitted successfully! We\'ll confirm shortly.', 'success');
        bookingForm.reset();
        updateCostCalculator();
      }
    });
  }

  function showError(input, message) {
    const group = input.closest('.form-group');
    group.classList.add('has-error');
    const errorEl = group.querySelector('.error-message');
    if (errorEl) errorEl.textContent = message;
  }

  // ===== BOOKING COST CALCULATOR =====
  const roomPrices = {
    'deluxe': 250,
    'executive': 450,
    'family': 380,
    'presidential': 850
  };

  function updateCostCalculator() {
    const checkin = document.getElementById('checkinDate')?.value;
    const checkout = document.getElementById('checkoutDate')?.value;
    const roomType = document.getElementById('roomType')?.value;
    const guests = parseInt(document.getElementById('numGuests')?.value) || 1;

    const nightsEl = document.getElementById('calcNights');
    const rateEl = document.getElementById('calcRate');
    const subtotalEl = document.getElementById('calcSubtotal');
    const taxEl = document.getElementById('calcTax');
    const totalEl = document.getElementById('calcTotal');

    if (!nightsEl) return;

    if (checkin && checkout && roomType) {
      const nights = Math.max(1, Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24)));
      const rate = roomPrices[roomType] || 250;
      const extraGuest = guests > 2 ? (guests - 2) * 50 : 0;
      const subtotal = (rate + extraGuest) * nights;
      const tax = subtotal * 0.12;
      const total = subtotal + tax;

      nightsEl.textContent = nights + (nights === 1 ? ' Night' : ' Nights');
      rateEl.textContent = '$' + (rate + extraGuest).toLocaleString() + '/night';
      subtotalEl.textContent = '$' + subtotal.toLocaleString();
      taxEl.textContent = '$' + Math.round(tax).toLocaleString();
      totalEl.textContent = '$' + Math.round(total).toLocaleString();
    } else {
      nightsEl.textContent = '—';
      rateEl.textContent = '—';
      subtotalEl.textContent = '—';
      taxEl.textContent = '—';
      totalEl.textContent = '$0';
    }
  }

  document.getElementById('checkinDate')?.addEventListener('change', updateCostCalculator);
  document.getElementById('checkoutDate')?.addEventListener('change', updateCostCalculator);
  document.getElementById('roomType')?.addEventListener('change', updateCostCalculator);
  document.getElementById('numGuests')?.addEventListener('input', updateCostCalculator);

  // ===== GALLERY LIGHTBOX =====
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  let currentGalleryIndex = 0;

  const galleryImages = [];
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    if (img) galleryImages.push(img.src);

    item.addEventListener('click', () => {
      currentGalleryIndex = index;
      openLightbox(galleryImages[index]);
    });
  });

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
      lightboxImg.src = galleryImages[currentGalleryIndex];
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
      lightboxImg.src = galleryImages[currentGalleryIndex];
    });
  }

  // Keyboard nav for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev?.click();
    if (e.key === 'ArrowRight') lightboxNext?.click();
  });

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      contactForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));

      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const phone = document.getElementById('contactPhone');
      const message = document.getElementById('contactMessage');

      if (!name.value.trim()) {
        showError(name, 'Please enter your name');
        isValid = false;
      }

      if (!email.value.trim() || !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email');
        isValid = false;
      }

      if (!phone.value.trim()) {
        showError(phone, 'Please enter your phone number');
        isValid = false;
      }

      if (!message.value.trim()) {
        showError(message, 'Please enter your message');
        isValid = false;
      }

      if (isValid) {
        showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();
      }
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ===== NEWSLETTER FORM =====
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value.trim() && isValidEmail(input.value)) {
        showToast('Thank you for subscribing to our newsletter!', 'success');
        input.value = '';
      } else {
        showToast('Please enter a valid email address.', 'error');
      }
    });
  }

  // ===== TOAST NOTIFICATION =====
  function showToast(message, type = 'success') {
    const toast = document.querySelector('.toast');
    if (!toast) return;
    const icon = toast.querySelector('i');
    const text = toast.querySelector('span');

    toast.className = 'toast ' + type;
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    text.textContent = message;

    setTimeout(() => toast.classList.add('visible'), 50);
    setTimeout(() => toast.classList.remove('visible'), 4000);
  }

  // ===== BACK TO TOP =====
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  function revealOnScroll() {
    revealElements.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight * 0.85) {
        setTimeout(() => {
          el.classList.add('revealed');
        }, index * 50);
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run on load

  // ===== SET MIN DATE FOR BOOKING =====
  const today = new Date().toISOString().split('T')[0];
  const checkinInput = document.getElementById('checkinDate');
  const checkoutInput = document.getElementById('checkoutDate');

  if (checkinInput) checkinInput.setAttribute('min', today);
  if (checkoutInput) checkoutInput.setAttribute('min', today);

  if (checkinInput) {
    checkinInput.addEventListener('change', () => {
      if (checkoutInput) {
        const nextDay = new Date(checkinInput.value);
        nextDay.setDate(nextDay.getDate() + 1);
        checkoutInput.setAttribute('min', nextDay.toISOString().split('T')[0]);
        if (checkoutInput.value && new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
          checkoutInput.value = '';
        }
      }
    });
  }

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== PARALLAX EFFECT (subtle) =====
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
  });

});

// ===== CSS ANIMATION KEYFRAME (injected) =====
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
