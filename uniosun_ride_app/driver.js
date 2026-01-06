// driver.js - mock driver behavior
const availability = document.getElementById('availability');
const reqList = document.getElementById('reqList');
availability.addEventListener('change', () => {
  if(availability.checked){
    startReceiving();
  } else {
    stopReceiving();
  }
});

function startReceiving(){
  // In a real app, open WebSocket to backend to receive real-time ride requests.
  // Here we simulate by reading passenger 'rides' in localStorage.
  renderRequests();
  window.reqInterval = setInterval(renderRequests, 5000);
}
function stopReceiving(){
  clearInterval(window.reqInterval);
  reqList.innerHTML = '<li class="w3-padding">Not available</li>';
}
function renderRequests(){
  const rides = JSON.parse(localStorage.getItem('rides') || '[]');
  const pending = rides.filter(r => r.status === 'requested');
  if(!pending.length){ reqList.innerHTML = '<li class="w3-padding">No pending requests</li>'; return; }
  reqList.innerHTML = '';
  pending.forEach((r, idx) => {
    const li = document.createElement('li');
    li.className = 'w3-padding';
    li.innerHTML = `<strong>${r.pickup} → ${r.dropoff}</strong><br><small>${r.time} • ₦${r.fare}</small>
      <p><button class="w3-button w3-green" data-idx="${idx}" onclick="accept(${idx})">Accept</button>
      <button class="w3-button w3-light-grey" data-idx="${idx}" onclick="decline(${idx})">Decline</button></p>`;
    reqList.appendChild(li);
  });
}
function accept(index){
  const rides = JSON.parse(localStorage.getItem('rides') || '[]');
  if(!rides[index]) return alert('Request not found');
  rides[index].status = 'accepted';
  localStorage.setItem('rides', JSON.stringify(rides));
  alert('Accepted. In production you would call backend to assign and notify passenger.');
}
function decline(index){
  const rides = JSON.parse(localStorage.getItem('rides') || '[]');
  if(!rides[index]) rides.splice(index,1);
  else rides[index].status = 'declined';
  localStorage.setItem('rides', JSON.stringify(rides));
  renderRequests();
}
// init
stopReceiving();
