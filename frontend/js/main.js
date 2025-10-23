// 🌙 Theme toggle
const toggle = document.getElementById("themeToggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.textContent = "☀️";
  }
}

// ✅ Helper: Get user from localStorage
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

// 🧾 Register user
async function register(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("🎉 Registration successful!");
      window.location.href = "login.html";
    } else {
      alert(data.error || "Registration failed");
    }
  } catch (err) {
    alert("❌ Error: " + err.message);
  }
}

// 🔑 Login user
async function login(event) {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // 🎯 Redirect based on role
      if (data.user.role === "client") {
        window.location.href = "client-dashboard.html";
      } else if (data.user.role === "freelancer") {
        window.location.href = "freelancer-dashboard.html";
      } else {
        alert("Unknown user role");
      }
    } else {
      alert(data.error || "Login failed");
    }
  } catch (err) {
    alert("❌ Login Error: " + err.message);
  }
}

// 🚪 Logout
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// 💬 Chat Redirect
function openChat(roomId) {
  // Redirects to chat.html with unique room ID
  window.location.href = `chat.html?room=${roomId}`;
}

// 🧭 Optional: Protect routes if needed (for future pages)
function requireAuth() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("⚠️ Please log in first!");
    window.location.href = "login.html";
  }
}
