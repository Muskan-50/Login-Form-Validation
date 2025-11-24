function validateForm() {
  const username = document.getElementById("username");
  const password = document.getElementById("password");

  // Username
  if (username.value.trim() === "") {
    username.classList.add("error");
    setTimeout(() => username.classList.remove("error"), 500);

    Swal.fire("Username Required", "", "warning");
    return false;
  }



  if (password.value.trim() === "") {
    password.classList.add("error");
    setTimeout(() => password.classList.remove("error"), 500);

    Swal.fire("Password Required", "", "warning");
    return false;
  }

  const hasLetter = /[A-Za-z]/.test(password.value);
  const hasSymbol = /[^A-Za-z0-9]/.test(password.value);

  if (password.value.length < 8 || !hasLetter || !hasSymbol) {
    password.classList.add("error");
    setTimeout(() => password.classList.remove("error"), 500);

    Swal.fire("Weak Password", "Must include letters, symbols, and 8+ chars.", "error");
    return false;
  }

  Swal.fire({
    icon: "success",
    title: "Login Successful!",
    timer: 1500,
    showConfirmButton: false
  });

  return false;
}
