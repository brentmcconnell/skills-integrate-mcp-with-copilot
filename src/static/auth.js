const SESSION_KEY = "mhs_session";

function saveSession(email, role) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email, role }));
}

function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Failed to parse session:", error);
    return null;
  }
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

function logout() {
  clearSession();
  window.location.href = "/static/login.html";
}

function requireRole(requiredRole) {
  const session = getSession();

  if (!session || !session.role || session.role !== requiredRole) {
    window.location.href = "/static/login.html?error=unauthorized";
    return false;
  }

  return true;
}

window.saveSession = saveSession;
window.getSession = getSession;
window.clearSession = clearSession;
window.logout = logout;
window.requireRole = requireRole;
