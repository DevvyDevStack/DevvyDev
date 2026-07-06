/*===== DEVVY DEV - MAIN JAVASCRIPT =====*/

/**
 * The Devvy Dev Landing Page JavaScript
 * Modern, clean code with ES6+ features
 * Implements smooth animations, mobile navigation, and form handling
 */

class DevvyDevSite {
  constructor() {
    this.init();
  }

  /**
   * Initialize all site functionality
   */
  init() {
    this.setupEventListeners();
    this.setupNavigation();
    this.setupScrollAnimations();
    this.setupContactForm();
    this.setupThemeHandling();
    this.setupPerformanceOptimizations();
  }

  /**
   * Set up all event listeners
   */
  setupEventListeners() {
    // DOM Content Loaded
    document.addEventListener('DOMContentLoaded', () => {
      this.onDOMContentLoaded();
    });

    // Window events
    window.addEventListener('scroll', this.throttle(this.onScroll.bind(this), 16));
    window.addEventListener('resize', this.debounce(this.onResize.bind(this), 250));
    window.addEventListener('load', this.onWindowLoad.bind(this));

    // Keyboard navigation
    document.addEventListener('keydown', this.onKeyDown.bind(this));
  }

  /**
   * Handle DOM content loaded
   */
  onDOMContentLoaded() {
    this.addLoadingClass();
    this.preloadCriticalAssets();
    
    // Remove loading class after a short delay
    setTimeout(() => {
      document.body.classList.add('loaded');
    }, 100);
  }

  /**
   * Add loading class for smooth transitions
   */
  addLoadingClass() {
    const animatedElements = document.querySelectorAll(
      '.hero__text, .hero__code, .service-card, .project-card, .about__content'
    );
    
    animatedElements.forEach(element => {
      element.classList.add('loading');
    });
  }

  /**
   * Preload critical assets
   */
  preloadCriticalAssets() {
    // Preload fonts
    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap'
    ];

    fontLinks.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = href;
      document.head.appendChild(link);
    });
  }

  /**
   * Set up mobile navigation
   */
  setupNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle mobile menu
    if (navToggle) {
      navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
        this.updateAriaExpanded(navToggle, navMenu.classList.contains('show-menu'));
      });
    }

    // Close mobile menu
    if (navClose) {
      navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        this.updateAriaExpanded(navToggle, false);
      });
    }

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        this.updateAriaExpanded(navToggle, false);
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu && navMenu.classList.contains('show-menu')) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
          navMenu.classList.remove('show-menu');
          this.updateAriaExpanded(navToggle, false);
        }
      }
    });

    // Set up smooth scrolling for navigation links
    this.setupSmoothScrolling();
    
    // Set up active navigation highlighting
    this.setupActiveNavigation();
  }

  /**
   * Update aria-expanded attribute for accessibility
   */
  updateAriaExpanded(toggle, isExpanded) {
    if (toggle) {
      toggle.setAttribute('aria-expanded', isExpanded.toString());
    }
  }

  /**
   * Set up smooth scrolling for anchor links
   */
  setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('.nav').offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /**
   * Set up active navigation highlighting
   */
  setupActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentSection = entry.target.getAttribute('id');
          this.updateActiveNavLink(currentSection, navLinks);
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }

  /**
   * Update active navigation link
   */
  updateActiveNavLink(currentSection, navLinks) {
    navLinks.forEach(link => {
      link.classList.remove('nav__link--active');
      
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('nav__link--active');
      }
    });
  }

  /**
   * Set up scroll animations using Intersection Observer
   */
  setupScrollAnimations() {
    const animatedElements = document.querySelectorAll(
      '.hero__text, .hero__code, .section__header, .service-card, .project-card, .about__content, .contact__content'
    );

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('loaded');
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    }, observerOptions);

    animatedElements.forEach(element => {
      observer.observe(element);
    });

    // Stagger animations for cards
    this.setupStaggeredAnimations();
  }

  /**
   * Set up staggered animations for card grids
   */
  setupStaggeredAnimations() {
    const cardGroups = [
      document.querySelectorAll('.service-card'),
      document.querySelectorAll('.project-card'),
      document.querySelectorAll('.skill-item')
    ];

    cardGroups.forEach(cards => {
      if (cards.length === 0) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('loaded');
              }, index * 100); // 100ms delay between each card
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      // Observe the first card to trigger the stagger
      if (cards[0]) {
        observer.observe(cards[0]);
      }
    });
  }

  /**
   * Set up contact form handling
   */
    setupContactForm() {
    const form = document.getElementById('contact-form');
    
    if (!form) {
      return;
    }

    // Add submit event listener
    form.addEventListener('submit', this.handleFormSubmit.bind(this));

    // Add real-time validation to form inputs
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  }

  /**
   * True when the site is served from Netlify (custom domain or *.netlify.app).
   */
  isNetlifyHost() {
    const host = window.location.hostname;
    return (
      host === 'thedevvydev.com' ||
      host === 'www.thedevvydev.com' ||
      host.endsWith('.netlify.app')
    );
  }

  /**
   * Contact field limits and allowed patterns (client-side; blocks junk/injection in submissions).
   */
  static CONTACT_LIMITS = {
    name: { min: 2, max: 100 },
    phone: { min: 10, max: 20 },
    email: { max: 254 },
    message: { min: 10, max: 5000 },
  };

  /**
   * Patterns that must not appear in user text (XSS/phishing in notification emails).
   */
  static UNSAFE_INPUT_PATTERNS = [
    /<script\b/i,
    /javascript:/i,
    /data:text\/html/i,
    /on\w+\s*=/i,
  ];

  /**
   * Strip control characters (including null bytes) sometimes used in bypass attempts.
   */
  stripControlChars(value) {
    return value.replace(/[\0-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  }

  containsUnsafeMarkup(value) {
    return DevvyDevSite.UNSAFE_INPUT_PATTERNS.some((pattern) => pattern.test(value));
  }

  /**
   * Normalize and validate contact fields before submit.
   * Returns sanitized values or { rejected: true, reason }.
   */
  sanitizeContactValues(raw) {
    const name = this.stripControlChars(raw.name).trim();
    const phone = this.stripControlChars(raw.phone).trim();
    const email = this.stripControlChars(raw.email).trim();
    const message = this.stripControlChars(raw.message).trim();
    const { name: n, phone: p, email: e, message: m } = DevvyDevSite.CONTACT_LIMITS;

    if (
      name.length < n.min ||
      name.length > n.max ||
      !/^[\p{L}\p{M}\s.'-]+$/u.test(name)
    ) {
      return { rejected: true, reason: 'Invalid name' };
    }

    if (!this.isValidPhone(phone) || phone.length > p.max) {
      return { rejected: true, reason: 'Invalid phone' };
    }

    if (!this.isValidEmail(email) || email.length > e.max) {
      return { rejected: true, reason: 'Invalid email' };
    }

    if (message.length < m.min || message.length > m.max) {
      return { rejected: true, reason: 'Invalid message length' };
    }

    if (this.containsUnsafeMarkup(name) || this.containsUnsafeMarkup(message)) {
      return { rejected: true, reason: 'Invalid characters in submission' };
    }

    return {
      rejected: false,
      values: { name, phone, email, message },
    };
  }

  /**
   * Returns trimmed contact field values or null if incomplete / spam.
   * Bots that POST directly to Netlify can bypass this — pair with Netlify spam
   * filtering or reCAPTCHA in the dashboard for full coverage.
   */
  getContactFormValues(form) {
    const honeypot = form.querySelector('[name="bot-field"]')?.value?.trim();
    if (honeypot) {
      return { spam: true };
    }

    const name = form.querySelector('[name="name"]')?.value?.trim() ?? '';
    const phone = form.querySelector('[name="phone"]')?.value?.trim() ?? '';
    const email = form.querySelector('[name="email"]')?.value?.trim() ?? '';
    const message = form.querySelector('[name="message"]')?.value?.trim() ?? '';

    return { name, phone, email, message, spam: false };
  }

  /**
   * POST form data to Netlify Forms. Required for SPAs: a native form POST is
   * swallowed by the /* → /index.html rewrite and arrives as an empty submission.
   */
  async submitNetlifyForm(form) {
    const values = this.getContactFormValues(form);

    // Honeypot tripped — pretend success so bots don't adapt
    if (values.spam) {
      return;
    }

    const sanitized = this.sanitizeContactValues(values);
    if (sanitized.rejected) {
      throw new Error(sanitized.reason);
    }

    const { name, phone, email, message } = sanitized.values;

    // Only send known fields — never forward extra DOM-injected or tampered inputs
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        'form-name': 'contact',
        name,
        phone,
        email,
        message,
      }).toString(),
    });

    if (!response.ok) {
      throw new Error(`Netlify form submission failed (${response.status})`);
    }
  }

  /**
   * Handle form submission
   */
  async handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitButton = form.querySelector('button[type="submit"]');

    const values = this.getContactFormValues(form);
    if (values.spam) {
      this.showFormMessage('success', 'Thank you! Your message has been sent successfully.');
      form.reset();
      return;
    }

    const isValid = this.validateForm(form);
    if (!isValid) {
      return;
    }

    this.setSubmitButtonState(submitButton, 'loading');

    try {
      if (this.isNetlifyHost()) {
        await this.submitNetlifyForm(form);
      } else {
        await this.simulateFormSubmission(new FormData(form));
      }

      this.showFormMessage('success', 'Thank you! Your message has been sent successfully.');
      form.reset();
    } catch (error) {
      this.showFormMessage('error', 'Sorry, there was an error sending your message. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      this.setSubmitButtonState(submitButton, 'default');
    }
  }

  /**
   * Validate entire form
   */
  validateForm(form) {
    const inputs = form.querySelectorAll('input:not([type="hidden"]), textarea');
    let isValid = true;

    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  /**
   * Validate individual field
   */
  validateField(input) {
    const value = input.value.trim();
    const type = input.type;
    let isValid = true;
    let errorMessage = '';

    if (input.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'This field is required.';
    } else if (type === 'email' && !this.isValidEmail(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address.';
    } else if (type === 'tel' && value && !this.isValidPhone(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid phone number.';
    } else if (input.hasAttribute('minlength')) {
      const minLength = parseInt(input.getAttribute('minlength'), 10);
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Minimum ${minLength} characters required.`;
      }
    }

    if (isValid && input.hasAttribute('maxlength')) {
      const maxLength = parseInt(input.getAttribute('maxlength'), 10);
      if (value.length > maxLength) {
        isValid = false;
        errorMessage = `Maximum ${maxLength} characters allowed.`;
      }
    }

    if (isValid && input.name === 'name' && value && !/^[\p{L}\p{M}\s.'-]+$/u.test(value)) {
      isValid = false;
      errorMessage = 'Name contains invalid characters.';
    }

    if (isValid && input.name === 'message' && value && this.containsUnsafeMarkup(value)) {
      isValid = false;
      errorMessage = 'Message contains invalid content.';
    }

    this.toggleFieldError(input, isValid, errorMessage);
    return isValid;
  }

  /**
   * Check if email is valid
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Check if phone number is valid
   */
  isValidPhone(phone) {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    // Check if it's a valid length (10-15 digits)
    return cleaned.length >= 10 && cleaned.length <= 15;
  }

  /**
   * Toggle field error display
   */
  toggleFieldError(input, isValid, errorMessage) {
    const formGroup = input.closest('.form__group');
    const existingError = formGroup.querySelector('.form__error');

    if (isValid) {
      input.classList.remove('form__input--error');
      if (existingError) {
        existingError.remove();
      }
    } else {
      input.classList.add('form__input--error');
      if (existingError) {
        existingError.textContent = errorMessage;
      } else {
        const errorElement = document.createElement('span');
        errorElement.className = 'form__error';
        errorElement.textContent = errorMessage;
        formGroup.appendChild(errorElement);
      }
    }
  }

  /**
   * Clear field error
   */
  clearFieldError(input) {
    const formGroup = input.closest('.form__group');
    const existingError = formGroup.querySelector('.form__error');
    
    input.classList.remove('form__input--error');
    if (existingError) {
      existingError.remove();
    }
  }

  /**
   * Set submit button state
   */
  setSubmitButtonState(button, state) {
    const originalText = button.textContent;
    
    switch (state) {
      case 'loading':
        button.disabled = true;
        button.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="animate-spin">
            <path d="M21 12a9 9 0 11-6.219-8.56"/>
          </svg>
          Sending...
        `;
        break;
      case 'default':
        button.disabled = false;
        button.innerHTML = `
          Send Message
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22,2 15,22 11,13 2,9 22,2"/>
          </svg>
        `;
        break;
    }
  }

  /**
   * Simulate form submission (replace with actual API call)
   */
  simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate success/failure
        const isSuccess = Math.random() > 0.1; // 90% success rate
        
        if (isSuccess) {
          resolve({ success: true });
        } else {
          reject(new Error('Simulated server error'));
        }
      }, 2000);
    });
  }

  /**
   * Show form message
   */
  showFormMessage(type, message) {
    const form = document.getElementById('contact-form');
    const existingMessage = form.querySelector('.form__message');
    
    // Remove existing message
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form__message form__message--${type}`;
    messageElement.textContent = message;
    
    // Insert at the top of the form
    form.insertBefore(messageElement, form.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
      messageElement.remove();
    }, 5000);
  }

  /**
   * Set up theme handling (for future dark mode implementation)
   */
  setupThemeHandling() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('devvy-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('devvy-theme')) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    });
  }

  /**
   * Set up performance optimizations
   */
  setupPerformanceOptimizations() {
    // Lazy load images when implemented
    this.setupLazyLoading();
    
    // Optimize scroll performance
    this.optimizeScrollPerformance();
    
    // Preload critical resources
    this.preloadCriticalResources();
  }

  /**
   * Set up lazy loading for images
   */
  setupLazyLoading() {
    if ('IntersectionObserver' in window) {
      const images = document.querySelectorAll('img[data-src]');
      
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }
  }

  /**
   * Optimize scroll performance
   */
  optimizeScrollPerformance() {
    let isScrolling = false;
    
    window.addEventListener('scroll', () => {
      if (!isScrolling) {
        window.requestAnimationFrame(() => {
          this.handleScroll();
          isScrolling = false;
        });
        isScrolling = true;
      }
    });
  }

  /**
   * Handle scroll events
   */
  handleScroll() {
    const scrollY = window.pageYOffset;
    const nav = document.querySelector('.nav');
    
    // Add/remove nav background on scroll
    if (scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  /**
   * Preload critical resources
   */
  preloadCriticalResources() {
    // Preload hero assets
    const criticalAssets = [
      // Add any critical images or assets here
    ];

    criticalAssets.forEach(asset => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = asset;
      link.as = 'image';
      document.head.appendChild(link);
    });
  }

  /**
   * Handle window scroll
   */
  onScroll() {
    this.handleScroll();
  }

  /**
   * Handle window resize
   */
  onResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
      const navMenu = document.getElementById('nav-menu');
      const navToggle = document.getElementById('nav-toggle');
      
      if (navMenu && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
        this.updateAriaExpanded(navToggle, false);
      }
    }
  }

  /**
   * Handle window load
   */
  onWindowLoad() {
    // Remove any loading states
    document.body.classList.add('page-loaded');
    
    // Initialize any load-dependent features
    this.initializeLoadDependentFeatures();
  }

  /**
   * Initialize features that depend on full page load
   */
  initializeLoadDependentFeatures() {
    // Add any features that need the full page to be loaded
    this.setupParallaxEffects();
  }

  /**
   * Set up subtle parallax effects
   */
  setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero');
    
    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', this.throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      parallaxElements.forEach(element => {
        element.style.transform = `translateY(${rate}px)`;
      });
    }, 16));
  }

  /**
   * Handle keyboard navigation
   */
  onKeyDown(e) {
    // Handle escape key for closing modals/menus
    if (e.key === 'Escape') {
      const navMenu = document.getElementById('nav-menu');
      const navToggle = document.getElementById('nav-toggle');
      
      if (navMenu && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
        this.updateAriaExpanded(navToggle, false);
        navToggle.focus();
      }
    }
  }

  /**
   * Utility: Throttle function
   */
  throttle(func, delay) {
    let timeoutId;
    let lastExecTime = 0;
    
    return function (...args) {
      const currentTime = Date.now();
      
      if (currentTime - lastExecTime > delay) {
        func.apply(this, args);
        lastExecTime = currentTime;
      } else {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          func.apply(this, args);
          lastExecTime = Date.now();
        }, delay - (currentTime - lastExecTime));
      }
    };
  }

  /**
   * Utility: Debounce function
   */
  debounce(func, delay) {
    let timeoutId;
    
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
  }
}

// Initialize the site when the script loads
const devvyDevSite = new DevvyDevSite();

// Add some CSS for form validation and animations
const additionalStyles = `
<style>
  .form__input--error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
  }
  
  .form__error {
    display: block;
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
    font-weight: 500;
  }
  
  .form__message {
    padding: 1rem;
    border-radius: 0.5rem;
    margin-bottom: 1.5rem;
    font-weight: 500;
  }
  
  .form__message--success {
    background: #d1fae5;
    color: #065f46;
    border: 1px solid #a7f3d0;
  }
  
  .form__message--error {
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid #fca5a5;
  }
  
  .nav--scrolled {
    background: rgba(255, 255, 255, 0.98) !important;
    backdrop-filter: blur(20px);
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  }
  
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  .loading {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out;
  }
  
  .loaded {
    opacity: 1;
    transform: translateY(0);
  }
  
  /* Stagger delay for multiple elements */
  .service-card:nth-child(1) { transition-delay: 0.1s; }
  .service-card:nth-child(2) { transition-delay: 0.2s; }
  .service-card:nth-child(3) { transition-delay: 0.3s; }
  
  .project-card:nth-child(1) { transition-delay: 0.1s; }
  .project-card:nth-child(2) { transition-delay: 0.2s; }
  .project-card:nth-child(3) { transition-delay: 0.3s; }
  
  /* Smooth scroll for browsers that don't support scroll-behavior */
  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DevvyDevSite;
}
