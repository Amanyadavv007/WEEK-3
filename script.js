// ===== Feature 1: Dark / Light mode =====
const themeBtn = document.getElementById('theme-toggle');

function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  themeBtn.textContent = mode === 'dark' ? 'Light Mode' : 'Dark Mode';
}

themeBtn.addEventListener('click', function () {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  setTheme(isDark ? 'light' : 'dark');
});

// ===== Feature 2: Contact form email check =====
const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', function (event) {
  event.preventDefault();                  // stop the page from reloading
  const email = emailInput.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // text@text.text

  successMsg.textContent = '';
  if (email === '') {
    emailError.textContent = 'Email is required.';
    emailInput.classList.add('invalid');
  } else if (!pattern.test(email)) {
    emailError.textContent = 'Please enter a valid email, like name@example.com.';
    emailInput.classList.add('invalid');
  } else {
    emailError.textContent = '';
    emailInput.classList.remove('invalid');
    successMsg.textContent = 'Thanks! Your message looks good.';
    form.reset();
  }
});

// ===== Feature 3: Back to top button =====
const topBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
