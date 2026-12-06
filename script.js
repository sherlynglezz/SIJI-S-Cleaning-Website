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

// A service or area link can preselect a valid option in the preview form.
const quoteForm = document.querySelector('#quote-form');
if (quoteForm) {
  const requiredFields = [...quoteForm.querySelectorAll('select[required]')];
  const result = document.querySelector('#request-result');
  const preferences = new URLSearchParams(window.location.search);

  requiredFields.forEach(field => {
    const preferredValue = preferences.get(field.name);
    if ([...field.options].some(option => option.value === preferredValue)) {
      field.value = preferredValue;
    }
  });

  function validateField(field) {
    const error = document.getElementById(field.getAttribute('aria-describedby'));
    const invalid = !field.value;
    field.setAttribute('aria-invalid', String(invalid));
    error.textContent = invalid ? `Choose a ${field.name === 'area' ? 'service area' : 'cleaning service'}.` : '';
    error.hidden = !invalid;
    return !invalid;
  }

  requiredFields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
  });

  quoteForm.addEventListener('change', event => {
    result.hidden = true;
    if (event.target.required) validateField(event.target);
  });

  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    const firstInvalidField = requiredFields.filter(field => !validateField(field))[0];
    if (firstInvalidField) {
      result.hidden = true;
      firstInvalidField.focus();
      return;
    }

    for (const name of ['service', 'area', 'frequency']) {
      const selection = quoteForm.elements.namedItem(name).selectedOptions[0];
      document.getElementById(`summary-${name}`).textContent = selection.textContent;
    }
    result.hidden = false;
    result.focus();
  });

  quoteForm.hidden = false;
}
