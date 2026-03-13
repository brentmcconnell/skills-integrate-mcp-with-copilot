document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const messageDiv = document.getElementById("message");

  const params = new URLSearchParams(window.location.search);
  if (params.get("error") === "unauthorized") {
    messageDiv.textContent = "You must sign in with the correct role to access that page.";
    messageDiv.className = "error";
    messageDiv.classList.remove("hidden");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (!email || !password || !role) {
      messageDiv.textContent = "Please provide email, password, and role.";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      return;
    }

    if (password.length < 6) {
      messageDiv.textContent = "Password must be at least 6 characters.";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      return;
    }

    window.saveSession(email, role);

    if (role === "admin") {
      window.location.href = "/static/admin.html";
      return;
    }

    window.location.href = "/static/index.html";
  });
});
