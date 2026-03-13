'use strict';

const form = document.getElementById('login-form');
const submitBtn = document.getElementById('submit-btn');
const errorMsg = document.getElementById('error-msg');
const successMsg = document.getElementById('success-msg');

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove('hidden');
  successMsg.classList.add('hidden');
}

function showSuccess(message) {
  successMsg.textContent = message;
  successMsg.classList.remove('hidden');
  errorMsg.classList.add('hidden');
}

function clearMessages() {
  errorMsg.classList.add('hidden');
  successMsg.classList.add('hidden');
}

async function handleLogin(event) {
  event.preventDefault();
  clearMessages();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  if (!username || !password) {
    showError('Please enter both username and password.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Logging in…';

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      showSuccess('Login successful! Redirecting…');
      const next = new URLSearchParams(window.location.search).get('next') || '/';
      setTimeout(() => { window.location.href = next; }, 800);
      return;
    }

    // Surface server-supplied error messages clearly
    const apiMessage = data?.error?.message || data?.message;

    if (response.status === 401) {
      showError('Invalid username or password. Please try again.');
    } else if (response.status === 403) {
      showError(
        apiMessage
          ? `Access denied: ${apiMessage}`
          : 'Access denied. You do not have permission to log in.'
      );
    } else if (response.status >= 500) {
      showError('A server error occurred. Please try again later.');
    } else {
      showError(apiMessage || `Authentication failed (HTTP ${response.status}).`);
    }
  } catch (err) {
    showError('Unable to reach the server. Check your connection and try again.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Log in';
  }
}

form.addEventListener('submit', handleLogin);
