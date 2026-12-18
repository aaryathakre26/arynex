const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.querySelectorAll('#year, .year').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const contactEmail = 'enquiry@arynexpharma.com';
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    const fields = new FormData(contactForm);
    const subject = fields.get('subject').trim() || 'Arynexpharma website enquiry';
    const body = [
      `Full name: ${fields.get('name')}`,
      `Email: ${fields.get('email')}`,
      `Phone no.: ${fields.get('phone') || 'Not provided'}`,
      '',
      'Message:',
      fields.get('message'),
    ].join('\n');
    status.textContent = 'Opening your email app with your enquiry.';
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
