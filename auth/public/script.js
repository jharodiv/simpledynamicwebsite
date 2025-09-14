document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault(); // stop the form from refreshing the page

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (res.ok) {
      // login success
      window.location.href = "landing.html"; // go to landing page
    } else {
      // login failed
      errorMsg.textContent = data.message;
    }
  } catch (error) {
    errorMsg.textContent = "⚠️ Could not connect to server";
  }
});
