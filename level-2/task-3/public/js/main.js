document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.site-navbar');
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }

  const roleSelect = document.getElementById('role');
  const registerSection = document.getElementById('register');
  document.querySelectorAll('[data-select-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = btn.getAttribute('data-select-track');
      if (roleSelect && track) {
        roleSelect.value = track;
        roleSelect.dispatchEvent(new Event('change'));
      }
      if (registerSection) {
        registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const form = document.getElementById('registrationForm');
  const bioInput = document.getElementById('bio');
  const charCount = document.getElementById('charCount');
  const clientErrors = document.getElementById('clientErrors');
  const bypassClient = document.getElementById('bypassClient');

  if (bioInput && charCount) {
    const updateCharCount = () => {
      const length = bioInput.value.trim().length;
      charCount.textContent = `${length} / 200 characters`;
      charCount.classList.toggle('text-success', length >= 10 && length <= 200);
      charCount.classList.toggle('text-danger', length < 10 || length > 200);
    };
    bioInput.addEventListener('input', updateCharCount);
    updateCharCount();
  }

  if (form && clientErrors) {
    form.addEventListener('submit', (event) => {
      if (bypassClient && bypassClient.checked) {
        return;
      }

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const age = Number(document.getElementById('age').value);
      const phone = document.getElementById('phone').value.trim();
      const role = roleSelect ? roleSelect.value : '';
      const bio = bioInput ? bioInput.value.trim() : '';
      const terms = document.getElementById('terms').checked;
      const errors = [];

      if (name.length < 3) {
        errors.push('Full name must be at least 3 characters long.');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Please enter a valid email address.');
      }

      if (!Number.isInteger(age) || age < 16 || age > 100) {
        errors.push('Age must be a whole number between 16 and 100.');
      }

      if (!/^\d{10}$/.test(phone)) {
        errors.push('Phone number must be exactly 10 digits.');
      }

      if (!role) {
        errors.push('Please select a preferred internship track.');
      }

      if (bio.length < 10 || bio.length > 200) {
        errors.push('Short bio must be between 10 and 200 characters.');
      }

      if (!terms) {
        errors.push('You must agree to the internship guidelines.');
      }

      if (errors.length > 0) {
        event.preventDefault();
        const items = errors.map((err) => `<li>${err}</li>`).join('');
        clientErrors.classList.remove('d-none');
        clientErrors.innerHTML = `<strong>Client Validation Errors:</strong><ul class="mb-0 mt-2 ps-3">${items}</ul>`;
        if (registerSection) {
          registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        clientErrors.classList.add('d-none');
      }
    });
  }

  if (document.body.dataset.scrollForm === 'true' && registerSection) {
    registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
