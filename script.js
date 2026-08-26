// LOGIN
function login() {
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password")?.value;

  if (!username || !password) {
    alert("Please enter both username and password!");
    return;
  }

  localStorage.setItem("username", username);

  if (username.includes("doctor")) {
    window.location.href = "doctor.html";
  } else if (username.includes("patient")) {
    window.location.href = "patient.html";
  } else {
    alert("Invalid user type! Use doctor1 or patient1.");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}

// PATIENT DASHBOARD GREETING
if (window.location.pathname.includes("patient.html")) {
  const username = localStorage.getItem("username");
  if (!username) window.location.href = "index.html";
  document.getElementById("patientName").textContent = `Welcome, ${username}`;
}
