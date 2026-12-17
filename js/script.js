
// Mobile Navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');

  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close menu after clicking navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Dynamic Copyright Year
document.getElementById('year').textContent =
  new Date().getFullYear();

// WhatsApp Contact Form
document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const data = new FormData(this);

  const name = data.get('name');
  const phone = data.get('phone');
  const email = data.get('email');
  const message = data.get('message');

  const whatsappMessage =
    `Hello Cyber Shot Photography!

Name: ${name}
Phone: ${phone}
Email: ${email}
Enquiry: ${message}`;

  const whatsappURL =
    'https://wa.me/919149388973?text=' +
    encodeURIComponent(whatsappMessage);

  window.open(whatsappURL, '_blank', 'noopener');
});
