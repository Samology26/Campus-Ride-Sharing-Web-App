// profile.js - simple user profile read from localStorage
function renderProfile(){
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users[0] || { email: 'demo@uniosun.edu', role: 'passenger' };
  document.getElementById('profileInfo').innerHTML = `
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Role:</strong> ${user.role}</p>
  `;
  const rides = JSON.parse(localStorage.getItem('rides') || '[]');
  const ul = document.getElementById('history');
  ul.innerHTML = '';
  rides.forEach(r => {
    const li = document.createElement('li');
    li.className = 'w3-padding';
    li.innerHTML = `<strong>${r.pickup} → ${r.dropoff}</strong><br><small>${r.time} • ₦${r.fare} • ${r.status}</small>`;
    ul.appendChild(li);
  });
}
renderProfile();
