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
