document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop form from submitting automatically

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (username === "" || password === "" || email === "") {
    alert("No field should be empty!");
    return;
  }

  if (password.length < 6) {
    alert("Password should be more than 6 characters!");
    return;
  }

  // If everything is valid
  alert("Login successful!");
});