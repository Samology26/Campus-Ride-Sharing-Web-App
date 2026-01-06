// index.js - passenger page
document.getElementById('rideForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const pickup = document.getElementById('pickup').value.trim();
  const dropoff = document.getElementById('dropoff').value.trim();
  const stops = document.getElementById('stops').value.trim();
  // Simple fare estimation logic (placeholder)
  function estimateFare(pickup, dropoff, stops) {
    // This is a dummy estimator: base fare + per-stop
    const base = 100;
    const perStop = 50;
    const stopCount = stops ? stops.split(',').filter(s=>s.trim()).length : 0;
    return base + perStop * stopCount;
  }
  const fare = estimateFare(pickup, dropoff, stops);
  document.getElementById('estimate').innerHTML = `<div class="w3-panel w3-pale-green w3-leftbar w3-border-green">
    <strong>Estimated Fare:</strong> ₦${fare} <br><small>Tap Request to send ride request to nearby drivers (stub).</small>
    <p><button class="w3-button w3-green" id="confirmReq">Request Ride</button></p>
  </div>`;

  document.getElementById('confirmReq').addEventListener('click', () => {
    // Post to backend: /api/rides - not implemented in scaffold
    const ride = { pickup, dropoff, stops, fare, status: 'requested', time: new Date().toLocaleString() };
    // Save locally as mock history
    const rides = JSON.parse(localStorage.getItem('rides') || '[]');
    rides.unshift(ride);
    localStorage.setItem('rides', JSON.stringify(rides));
    renderHistory();
    alert('Ride requested (this is a frontend demo). Implement backend to send to drivers.');
  });
});

function renderHistory(){
  const ul = document.getElementById('rideHistory');
  ul.innerHTML = '';
  const rides = JSON.parse(localStorage.getItem('rides') || '[]');
  if(!rides.length) { ul.innerHTML = '<li class="w3-padding">No rides yet.</li>'; return; }
  rides.forEach(r => {
    const li = document.createElement('li');
    li.className = 'w3-padding';
    li.innerHTML = `<strong>${r.pickup} → ${r.dropoff}</strong><br><small>${r.time} • ₦${r.fare} • ${r.status}</small>`;
    ul.appendChild(li);
  });
}

renderHistory();
