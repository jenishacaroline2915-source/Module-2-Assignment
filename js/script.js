// Run JS only after page loads
document.addEventListener("DOMContentLoaded", function () {

  // Show / Hide Password
  window.togglePassword = function (id) {
    const field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
  };

  // SIGNUP FORM
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let valid = true;

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const phone = document.getElementById("phone");
      const city = document.getElementById("city");
      const password = document.getElementById("password");
      const confirmPassword = document.getElementById("confirmPassword");

      document.querySelectorAll(".error").forEach(e => e.textContent = "");

      if (!/^[A-Za-z ]+$/.test(name.value)) {
        document.getElementById("nameErr").textContent = "Only alphabets allowed";
        valid = false;
      }

      if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        document.getElementById("emailErr").textContent = "Invalid email format";
        valid = false;
      }

      if (!/^\d{10}$/.test(phone.value)) {
        document.getElementById("phoneErr").textContent = "Phone must be 10 digits";
        valid = false;
      }

      if (!/^[A-Za-z ]+$/.test(city.value)) {
        document.getElementById("cityErr").textContent = "City must contain only letters";
        valid = false;
      }

      if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password.value)) {
        document.getElementById("passErr").textContent =
          "Minimum 8 characters with letters & numbers";
        valid = false;
      }

      if (password.value !== confirmPassword.value) {
        document.getElementById("confirmErr").textContent = "Passwords do not match";
        valid = false;
      }

      if (valid) {
        localStorage.setItem("userEmail", email.value);
        localStorage.setItem("userPassword", password.value);
        alert("Signup Successful!");
        window.location.href = "SignIn.html";
      }
    });
  }

  // SIGNIN FORM
  const signinForm = document.getElementById("signinForm");

  if (signinForm) {
    signinForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");

      document.querySelectorAll(".error").forEach(e => e.textContent = "");

      if (
        email.value === localStorage.getItem("userEmail") &&
        password.value === localStorage.getItem("userPassword")
      ) {
        window.location.href = "index.html";
      } else {
        document.getElementById("loginPassErr").textContent =
          "Invalid login credentials";
      }
    });
  }

});
