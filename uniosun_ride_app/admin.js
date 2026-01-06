// admin.js - simple stats from localStorage
function renderStats(){
  const rides = JSON.parse(localStorage.getItem('rides') || '[]');
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  document.getElementById('stats').innerHTML = `
    <ul class="w3-ul">
      <li>Total Users: ${users.length}</li>
      <li>Total Rides: ${rides.length}</li>
      <li>Requested: ${rides.filter(r=>r.status==='requested').length}</li>
      <li>Accepted: ${rides.filter(r=>r.status==='accepted').length}</li>
    </ul>
  `;
}
renderStats();


// ADMIN.JS

document.addEventListener("DOMContentLoaded", () => {

    const driverForm = document.getElementById("driverForm");
    const driverMsg = document.getElementById("driverMsg");

    driverForm.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("driverEmail").value.trim();
        const password = document.getElementById("driverPassword").value.trim();

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // check if email is already used
        if (users.some(u => u.email === email)) {
            driverMsg.textContent = "Error: Email already exists!";
            driverMsg.style.color = "red";
            return;
        }

        // create driver account
        const newDriver = {
            email,
            password,
            role: "driver"
        };

        users.push(newDriver);
        localStorage.setItem("users", JSON.stringify(users));

        driverMsg.textContent = "Driver account created successfully!";
        driverMsg.style.color = "green";

        driverForm.reset();
    });

});


// ADMIN.JS

document.addEventListener("DOMContentLoaded", () => {

    loadDrivers(); // Load drivers on page load

    const driverForm = document.getElementById("driverForm");
    const driverMsg = document.getElementById("driverMsg");

    // CREATE DRIVER ACCOUNT
    driverForm.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("driverEmail").value.trim();
        const password = document.getElementById("driverPassword").value.trim();

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (users.some(u => u.email === email)) {
            driverMsg.textContent = "Error: Email already exists!";
            driverMsg.style.color = "red";
            return;
        }

        const newDriver = {
            email,
            password,
            role: "driver"
        };

        users.push(newDriver);
        localStorage.setItem("users", JSON.stringify(users));

        driverMsg.textContent = "Driver account created successfully!";
        driverMsg.style.color = "green";

        driverForm.reset();
        loadDrivers(); // Refresh table
    });
});


// ===============================================
// LOAD DRIVER TABLE
// ===============================================
function loadDrivers() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const driverList = document.getElementById("driverList");
    const driverCount = document.getElementById("driverCount");

    driverList.innerHTML = "";

    const drivers = users.filter(u => u.role === "driver");
    driverCount.textContent = drivers.length;

    drivers.forEach((driver, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${driver.email}</td>
            <td>${driver.role}</td>
            <td>
                <button class="w3-button w3-red w3-small" onclick="deleteDriver(${index})">
                    Delete
                </button>
            </td>
        `;

        driverList.appendChild(tr);
    });
}


// ===============================================
// DELETE DRIVER
// ===============================================
function deleteDriver(index) {
    if (!confirm("Are you sure you want to delete this driver?")) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Remove only from drivers list, not all users
    const drivers = users.filter(u => u.role === "driver");

    const driverToDelete = drivers[index];

    users = users.filter(u => u.email !== driverToDelete.email);

    localStorage.setItem("users", JSON.stringify(users));

    loadDrivers();
}
