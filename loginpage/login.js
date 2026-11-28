const byId = (id) => document.getElementById(id);
const form = byId('account-form');
const password = byId('password');
const google = byId('google');
const statusMessage = byId('status');
const modes = {
  login: ['Welcome back', 'Sign in to track your orders and find your saved favourites.', 'Sign in'],
  register: ['Create an account', 'Save your favourites and keep track of your orders.', 'Create account'],
  reset: ['Reset your password', 'Enter the email address associated with your account.', 'Request reset link']
};
let mode = 'login';

function setPasswordVisibility(visible) {
  password.type = visible ? 'text' : 'password';
  byId('toggle').textContent = visible ? 'Hide' : 'Show';
}

function changeMode(nextMode) {
  mode = nextMode;
  const [heading, intro, action] = modes[mode];
  const isLogin = mode === 'login';
  const needsPassword = mode !== 'reset';
  byId('heading').textContent = heading;
  byId('intro').textContent = intro;
  byId('submit').textContent = action;
  byId('password-field').hidden = !needsPassword;
  byId('actions').hidden = !isLogin;
  byId('social').hidden = !needsPassword;
  password.required = needsPassword;
  password.disabled = !needsPassword;
  password.autocomplete = isLogin ? 'current-password' : 'new-password';
  password.placeholder = isLogin ? 'Enter your password' : 'Choose a password';
  password.value = '';
  setPasswordVisibility(false);
  byId('status').textContent = '';
  byId('switch-text').textContent = isLogin ? 'New to S&K Clothing?' : 'Remember your sign-in details?';
  if (mode === 'register') byId('switch-text').textContent = 'Already have an account?';
  byId('switch').textContent = isLogin ? 'Create an account' : 'Back to sign in';
  byId('heading').focus();
}

byId('toggle').addEventListener('click', () => setPasswordVisibility(password.type === 'password'));
byId('reset').addEventListener('click', () => changeMode('reset'));
byId('switch').addEventListener('click', () => changeMode(mode === 'login' ? 'register' : 'login'));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  password.value = '';
  setPasswordVisibility(false);
  byId('status').textContent = 'Account services will be available once this page is connected to the store.';
});
for (const link of document.querySelectorAll('[data-store]')) {
  link.addEventListener('click', (event) => {
    if (location.pathname.endsWith('/login.html')) return;
    event.preventDefault();
    byId('status').textContent = 'The shop link will work when this page is added to the store as login.html.';
    byId('status').scrollIntoView({ block: 'nearest' });
  });
}

google.addEventListener('click', async () => {
  if (typeof window.skGoogleSignIn !== 'function') {
    statusMessage.textContent = 'Google sign-in will be available once it is connected to the store.';
    return;
  }

  google.disabled = true;
  statusMessage.textContent = '';
  try {
    await window.skGoogleSignIn();
  } catch {
    statusMessage.textContent = 'Google sign-in could not be completed. Please try again.';
  } finally {
    google.disabled = false;
  }
});
