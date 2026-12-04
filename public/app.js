const button = document.querySelector('#hello-button');
const message = document.querySelector('#message');

button.addEventListener('click', async () => {
  button.disabled = true;
  message.textContent = 'Loading…';

  try {
    const response = await fetch('/api/hello');
    if (!response.ok) throw new Error('The server returned an error.');
    const data = await response.json();
    message.textContent = data.message;
  } catch (error) {
    message.textContent = error.message || 'Could not reach the backend.';
  } finally {
    button.disabled = false;
  }
});
