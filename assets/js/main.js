'use strict';

const menu = document.getElementById('menu');
const links = document.getElementById('links');
const narrow = matchMedia('(max-width: 64rem)');
function setMenu(open) {
  menu.hidden = !narrow.matches;
  menu.setAttribute('aria-expanded', String(open));
  links.hidden = narrow.matches && !open;
}
function resizeMenu() {
  const wasInside = links.contains(document.activeElement);
  const wasMenu = menu === document.activeElement;
  setMenu(false);
  if (wasInside && narrow.matches) menu.focus();
  if (wasMenu && !narrow.matches) links.querySelector('a').focus();
}
resizeMenu();
narrow.addEventListener('change', resizeMenu);
menu.addEventListener('click', () => setMenu(links.hidden));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && narrow.matches && !links.hidden) {
    setMenu(false);
    menu.focus();
  }
});
for (const event of ['focusin','click']) {
  document.addEventListener(event, e => {
    if (!e.target.closest('header')) setMenu(false);
  });
}
document.getElementById('main').addEventListener('focus', () => setMenu(false));
const printButton = document.getElementById('print');
if (printButton) {
  printButton.hidden = false;
  printButton.onclick = () => window.print();
}
const form = document.querySelector('form');
if (form) {
  const submit = form.querySelector('button');
  const status = document.getElementById('status');
  const fields = [...form.querySelectorAll('[required]')];
  const messages = {
    name: 'Enter your name.',
    email: 'Enter a work email such as name@example.com.',
    organisation: 'Enter your organisation.',
    count: 'Choose a range or select Not sure yet.',
    message: 'Describe your project.',
    consent: 'Select the checkbox to allow us to respond.'
  };
  function check(field) {
    const valid = field.validity.valid && field.value.trim().length > 0;
    document.getElementById(field.id + '-error').textContent = valid ? '' : messages[field.id];
    if (valid) field.removeAttribute('aria-invalid');
    else field.setAttribute('aria-invalid', 'true');
    return valid;
  }
  for (const f of fields) f.oninput = () => {
    if (f.hasAttribute('aria-invalid')) check(f);
    status.textContent = '';
  };
  form.noValidate = true;
  form.onsubmit = async e => {
    e.preventDefault();
    if (submit.disabled) return;
    const errors = fields.filter(field => !check(field));
    if (errors.length) {
      status.textContent = 'Please correct the marked fields.';
      errors[0].focus();
      return;
    }
    if (form.action.endsWith('/YOUR_FORM_ID')) {
      status.textContent = 'The form is not connected yet. No information was sent.';
      return;
    }
    const data = new FormData(form);
    submit.disabled = true;
    fields.forEach(f => f.disabled = true);
    status.textContent = 'Sending your request…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: data, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: {Accept: 'application/json'}, signal: controller.signal
      });
      if (!response.ok) throw new Error();
      form.reset();
      status.textContent = 'Thank you. Your request was sent. We will reply by email.';
    } catch {
      status.textContent = 'We could not confirm delivery. Your entries are still here. Check your connection and try again.';
    } finally {
      clearTimeout(timeout);
      fields.forEach(f => f.disabled = false);
      submit.disabled = false;
    }
  };
  submit.disabled = false;
}
