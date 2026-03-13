document.addEventListener("DOMContentLoaded", async () => {
  if (!window.requireRole || !window.requireRole("admin")) {
    return;
  }

  const list = document.getElementById("admin-activities-list");
  const logoutButton = document.getElementById("logout-btn");
  const sessionInfo = document.getElementById("session-info");

  if (logoutButton) {
    logoutButton.addEventListener("click", window.logout);
  }

  if (sessionInfo && window.getSession) {
    const session = window.getSession();
    sessionInfo.textContent = session
      ? `Signed in as ${session.email} (${session.role})`
      : "";
  }

  try {
    const response = await fetch("/activities");
    const activities = await response.json();

    list.innerHTML = "";

    Object.entries(activities).forEach(([name, details]) => {
      const card = document.createElement("div");
      card.className = "activity-card";
      const total = details.participants.length;
      const available = details.max_participants - total;

      card.innerHTML = `
        <h4>${name}</h4>
        <p>${details.description}</p>
        <p><strong>Schedule:</strong> ${details.schedule}</p>
        <p><strong>Participants:</strong> ${total} / ${details.max_participants}</p>
        <p><strong>Availability:</strong> ${available} spots left</p>
      `;

      list.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to load activities for admin:", error);
    list.innerHTML = "<p>Failed to load activities. Please try again.</p>";
  }
});
