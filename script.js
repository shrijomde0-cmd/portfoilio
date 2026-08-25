/* =========================================================
   Designers Hero — script.js
   Vanilla JS: nav, hero, store, filters, search, form, faq, etc.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Loading screen ---------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 400);
  });

  /* ---------------- Custom cursor ---------------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if (window.matchMedia('(hover: hover)').matches) {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, input, select, textarea, .product-card, .service-card').forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('cursor-active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('cursor-active'));
    });
  }

  /* ---------------- Scroll progress bar ---------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
  }

  /* ---------------- Sticky navbar + back to top ---------------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  function handleScrollUI() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
    updateScrollProgress();
  }
  window.addEventListener('scroll', handleScrollUI);
  handleScrollUI();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- Mobile nav toggle ---------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- Scroll reveal animation ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------------- Animated counters ---------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const duration = 1600;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNumbers.forEach((el) => counterObserver.observe(el));

  /* ---------------- Button ripple effect ---------------- */
  document.querySelectorAll('.ripple').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.classList.add('ripple-circle');
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* =========================================================
     DESIGN STORE — product data, render, filter, search
     ========================================================= */
  const products = [
    { id: 1, name: 'Neon Gaming Logo', price: 25, rating: 4.9, category: 'logo', img: 'logo1' },
    { id: 2, name: 'MrBeast-Style Thumbnail', price: 18, rating: 5.0, category: 'thumbnail', img: 'thumb2' },
    { id: 3, name: 'Twitch Channel Banner', price: 16, rating: 4.7, category: 'banner', img: 'banner2' },
    { id: 4, name: 'Minimal Business Card Set', price: 22, rating: 4.8, category: 'business-card', img: 'biz2' },
    { id: 5, name: 'Esports Team Logo', price: 35, rating: 4.9, category: 'gaming', img: 'gaming1' },
    { id: 6, name: 'Instagram Carousel Pack', price: 14, rating: 4.6, category: 'social', img: 'social2' },
    { id: 7, name: 'Vlog Channel Logo', price: 20, rating: 4.7, category: 'logo', img: 'logo2' },
    { id: 8, name: 'Reaction Video Thumbnail', price: 15, rating: 4.8, category: 'thumbnail', img: 'thumb3' },
    { id: 9, name: 'YouTube Banner Pack', price: 17, rating: 4.5, category: 'banner', img: 'banner3' },
    { id: 10, name: 'Modern Business Card', price: 24, rating: 4.9, category: 'business-card', img: 'biz3' },
    { id: 11, name: 'Streamer Webcam Frame', price: 19, rating: 4.6, category: 'gaming', img: 'gaming2' },
    { id: 12, name: 'TikTok Cover Template', price: 12, rating: 4.7, category: 'social', img: 'social3' },
  ];

  const productGrid = document.getElementById('productGrid');
  const noResults = document.getElementById('noResults');
  const searchInput = document.getElementById('searchInput');
  const filterButtons = document.querySelectorAll('.filter-btn');

  let activeFilter = 'all';
  let searchTerm = '';

  function categoryLabel(cat) {
    return cat.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
  }

  function renderProducts() {
    const filtered = products.filter((p) => {
      const matchesFilter = activeFilter === 'all' || p.category === activeFilter;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm) ||
        categoryLabel(p.category).toLowerCase().includes(searchTerm);
      return matchesFilter && matchesSearch;
    });

    productGrid.innerHTML = filtered.map((p) => `
      <article class="product-card">
        <div class="product-img">
          <img src="https://picsum.photos/seed/${p.img}/500/375" alt="${p.name} preview" loading="lazy">
          <span class="product-category">${categoryLabel(p.category)}</span>
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <div class="product-meta">
            <span class="price">$${p.price}</span>
            <span class="product-rating">★ ${p.rating.toFixed(1)}</span>
          </div>
          <div class="product-foot">
            <span></span>
            <button class="btn btn-mini ripple" type="button" data-buy="${p.name}">Buy Now</button>
          </div>
        </div>
      </article>
    `).join('');

    noResults.hidden = filtered.length !== 0;

    // Re-bind ripple to newly created buttons
    productGrid.querySelectorAll('.ripple').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const circle = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        circle.classList.add('ripple-circle');
        circle.style.width = circle.style.height = `${size}px`;
        circle.style.left = `${e.clientX - rect.left - size / 2}px`;
        circle.style.top = `${e.clientY - rect.top - size / 2}px`;
        this.appendChild(circle);
        setTimeout(() => circle.remove(), 650);
      });
    });

    productGrid.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const original = btn.textContent;
        btn.textContent = 'Added ✓';
        setTimeout(() => { btn.textContent = original; }, 1400);
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      renderProducts();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  renderProducts();

  /* =========================================================
     CUSTOM DESIGN REQUEST FORM
     ========================================================= */
  const requestForm = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');
  const fileInput = document.getElementById('fileUpload');
  const fileLabel = document.getElementById('fileUploadLabel');

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length === 0) {
      fileLabel.textContent = 'Click to upload or drag files here';
    } else if (fileInput.files.length === 1) {
      fileLabel.textContent = fileInput.files[0].name;
    } else {
      fileLabel.textContent = `${fileInput.files.length} files selected`;
    }
  });

  requestForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!requestForm.checkValidity()) {
      requestForm.reportValidity();
      return;
    }
    formSuccess.hidden = false;
    requestForm.reset();
    fileLabel.textContent = 'Click to upload or drag files here';
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------------- Newsletter ---------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = newsletterForm.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Subscribed ✓';
    newsletterForm.reset();
    setTimeout(() => { btn.textContent = original; }, 2200);
  });

  /* =========================================================
     FAQ ACCORDION
     ========================================================= */
  document.querySelectorAll('.accordion-header').forEach((header) => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.accordion-item').forEach((el) => {
        el.classList.remove('open');
        el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------- Footer year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
