// Toggle password visibility
function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const button = input.parentElement.querySelector('.toggle-password i');
  
  if (input.type === 'password') {
    input.type = 'text';
    button.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    button.className = 'fas fa-eye';
  }
}

// Toggle forms
document.getElementById('showSignup').addEventListener('click', () => {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('signupForm').style.display = 'block';
});

document.getElementById('showLogin').addEventListener('click', () => {
  document.getElementById('signupForm').style.display = 'none';
  document.getElementById('loginForm').style.display = 'block';
});

// Simple Login / Signup Simulation
document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Login Successful!");
  window.location.href = "/dashboard";
});

document.getElementById('signupForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Signup Successful!");
  window.location.href = "/dashboard";
});
