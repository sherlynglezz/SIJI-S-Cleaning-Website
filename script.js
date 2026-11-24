// The navigation stays visible when JavaScript is unavailable.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const mobileLayout = window.matchMedia('(max-width: 700px)');

function updateNavigation() {
  menuButton.hidden = !mobileLayout.matches;
  navigation.hidden = mobileLayout.matches;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
  if (navigation.hidden && navigation.contains(document.activeElement)) {
    menuButton.focus();
  }
}

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.hidden = expanded;
  menuButton.textContent = expanded ? 'Menu' : 'Close menu';
});

navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileLayout.matches) {
    updateNavigation();
    menuButton.focus();
  }
});

mobileLayout.addEventListener('change', updateNavigation);
updateNavigation();

// Build an in-browser request preview. No network request or storage is used.
const quoteForm = document.querySelector('#quote-form');
if (quoteForm) {
  quoteForm.hidden = false;
  const fields = [...quoteForm.querySelectorAll('input, select')];
  const result = document.querySelector('#request-result');
  const summary = document.querySelector('#request-summary');
  function validateField(field) {
    const error = document.getElementById(field.getAttribute('aria-describedby'));
    let message = '';
    if (!field.value.trim()) message = 'Please complete this field.';
    else if (field.validity.typeMismatch) message = 'Enter an email address such as name@example.com.';
    field.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    error.hidden = !message;
    return !message;
  }
  fields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      result.hidden = true;
      summary.textContent = '';
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
    field.addEventListener('change', () => { result.hidden = true; validateField(field); });
  });
  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    const valid = fields.map(validateField);
    if (valid.includes(false)) {
      result.hidden = true;
      fields[valid.indexOf(false)].focus();
      return;
    }
    const data = new FormData(quoteForm);
    summary.textContent = `${data.get('firstName').trim()}, your preview is for ${data.get('service')} in ${data.get('area')}. Example contact email: ${data.get('email').trim()}.`;
    result.hidden = false;
    result.focus();
  });
}
