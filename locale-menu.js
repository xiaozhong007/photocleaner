const localePicker = document.querySelector('.locale-picker');

if (localePicker) {
  const trigger = localePicker.querySelector('summary');

  function closeLocaleMenu() {
    localePicker.open = false;
  }

  document.addEventListener('click', (event) => {
    if (!localePicker.open) return;
    if (!localePicker.contains(event.target) || event.target.closest('a[href]')) {
      closeLocaleMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && localePicker.open) {
      closeLocaleMenu();
      trigger.focus();
    }
  });

  localePicker.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !localePicker.contains(event.relatedTarget)) closeLocaleMenu();
  });

  window.addEventListener('pageshow', closeLocaleMenu);
}
