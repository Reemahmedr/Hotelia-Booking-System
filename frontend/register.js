const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const adminCodeValue = document.getElementById("adminCode").value.trim();

  const newUser = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    password: document.getElementById("password").value,
    adminAccessCode: adminCodeValue || "" // Use the trimmed value or empty string
  };

  registerUser(newUser);
});