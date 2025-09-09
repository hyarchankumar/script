document.getElementById("myForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Stop form from submitting

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Email regex pattern
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (username === "" || email === "" || password === "") {
    message.textContent = "All fields are required!";
    message.style.color = "red";
  } else if (!email.match(emailPattern)) {
    message.textContent = "Invalid email format!";
    message.style.color = "red";
  } else if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters!";
    message.style.color = "red";
  } else {
    message.textContent = "Form submitted successfully!";
    message.style.color = "green";
  }
});