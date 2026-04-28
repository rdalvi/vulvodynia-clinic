/* VulvodyniaCare — Main JS */

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } }),
  { threshold: 0.12 }
);

document.querySelectorAll('.card, .treatment-card, .step, .provider-card, .faq-item').forEach(el => {
  el.setAttribute('data-reveal', '');
  observer.observe(el);
});

// Contact form — demo submission
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.innerHTML = `
        <div class="form-success visible">
          <h3>Request Received!</h3>
          <p>Thank you — a care coordinator will reach out within 1 business day to schedule your free consultation.</p>
        </div>`;
    }, 1200);
  });
}
