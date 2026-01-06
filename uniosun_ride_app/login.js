// login.js - local mock login/register
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const u = users.find((x) => x.email === email && x.password === password);
  if (u) {
    alert("Login success (mock).");
    window.location = "index.html";
  } else alert("Invalid credentials (mock). Try registering.");
});
document.getElementById("registerBtn").addEventListener("click", () => {
  const email = prompt("Enter email to register:");
  const password = prompt("Enter password:");

  if (!email || !password) return alert("Cancelled");
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  users.push({
    email,
    password,
    role: "passenger",
    created: new Date().toLocaleString(),
  });
  
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered (mock). You can now login.");
});


// LOGIN.JS
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid email or password!");
        return;
    }

    // Store current user
    localStorage.setItem("currentUser", JSON.stringify(user));

    // REDIRECT BASED ON ROLE
    if (user.role === "admin") {
        window.location.href = "admin.html";
    } else if (user.role === "driver") {
        window.location.href = "driver.html";
    } else {
        // default is passenger
        window.location.href = "index.html";
    }
});
