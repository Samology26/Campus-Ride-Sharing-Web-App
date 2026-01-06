// Sample JavaScript to simulate dynamic behavior (replace with real data integrations later)
document.addEventListener('DOMContentLoaded', () => {
  const etaBadge = document.querySelector('.badge');
  const notifications = [
    'Bus 4 on Engineering Loop arriving in 2 min',
    'Delay reported on North Loop – expect 6 min extra',
    'Driver Sam sent a reminder: please queue inside shelter'
  ];

  // Rotate ETA text every 6 seconds
  let etaOptions = ['2 min', '4 min', '6 min', '8 min'];
  let etaIndex = 0;
  setInterval(() => {
    etaBadge.textContent = etaOptions[etaIndex % etaOptions.length];
    etaIndex += 1;
  }, 6000);

  // Populate notification list
  const alertList = document.querySelector('.notification-list');
  alertList.innerHTML = '';
  notifications.forEach(msg => {
    const li = document.createElement('li');
    li.textContent = msg;
    alertList.appendChild(li);
  });

  // Simple messaging simulation
  const sendBtn = document.querySelector('.message-panel button');
  const textarea = document.querySelector('.message-panel textarea');
  sendBtn.addEventListener('click', (event) => {
    event.preventDefault();
    if (!textarea.value.trim()) return;
    const li = document.createElement('li');
    li.textContent = `You: ${textarea.value.trim()}`;
    alertList.prepend(li);
    textarea.value = '';
  });
});