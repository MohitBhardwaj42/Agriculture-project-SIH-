
function showForm(formType) {
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (formType === 'login') {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginBtn.classList.add('active');
    signupBtn.classList.remove('active');
  } else {
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    loginBtn.classList.remove('active');
    signupBtn.classList.add('active');
  }
}

function handleLogin() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  let isValid = true;

  document.getElementById("loginUserError").style.display = "none";
  document.getElementById("loginPassError").style.display = "none";

  if (username === "") {
    document.getElementById("loginUserError").style.display = "block";
    isValid = false;
  }

  if (password === "") {
    document.getElementById("loginPassError").style.display = "block";
    isValid = false;
  }

  if (isValid) {
    alert("Login successful! (Demo)");
  }

  return false; // Prevent actual form submission
}

function handleSignup() {
  const pass = document.getElementById("signupPassword").value.trim();
  const confirmPass = document.getElementById("signupConfirmPassword").value.trim();

  document.getElementById("signupError").style.display = "none";

  if (pass !== confirmPass) {
    document.getElementById("signupError").style.display = "block";
    return false;
  }

  alert("Signup successful! (Demo)");
  return false; // Prevent actual submission
}
