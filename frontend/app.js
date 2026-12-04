const button = document.querySelector('#hello-button');
const message = document.querySelector('#message');

button.addEventListener('click', async () => {
  button.disabled = true;
  message.textContent = 'Loading…';

  try {
    const response = await fetch('http://localhost:3001/api/hello');
    if (!response.ok) throw new Error('The backend returned an error.');

    const data = await response.json();
    message.textContent = data.message;
  } catch (error) {
    message.textContent = 'Could not reach the backend. Make sure it is running.';
  } finally {
    button.disabled = false;
  }
});
