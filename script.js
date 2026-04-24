const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");

document.querySelector(".togglePass").onclick = () => {
  password.type = password.type === "password" ? "text" : "password";
};

const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

function setError(input, msg) {
  const field = input.parentElement;
  field.querySelector(".error").innerText = msg;
  field.classList.add("error");
}

function clearError(input) {
  const field = input.parentElement;
  field.querySelector(".error").innerText = "";
  field.classList.remove("error");
}

password.addEventListener("input", () => {
  const bar = document.querySelector(".strength");
  let val = password.value;

  if (val.length < 4) {
    bar.style.width = "30%";
    bar.style.background = "red";
  } else if (val.length < 8) {
    bar.style.width = "60%";
    bar.style.background = "orange";
  } else {
    bar.style.width = "100%";
    bar.style.background = "green";
  }
});

form.onsubmit = (e) => {
  e.preventDefault();
  let valid = true;

  if (name.value.length < 3) {
    setError(name, "Enter valid name");
    valid = false;
  } else clearError(name);

  if (!email.value.match(emailRegex)) {
    setError(email, "Invalid email");
    valid = false;
  } else clearError(email);

  if (password.value.length < 6) {
    setError(password, "Password too short");
    valid = false;
  } else clearError(password);

  if (confirm.value !== password.value) {
    setError(confirm, "Passwords do not match");
    valid = false;
  } else clearError(confirm);

  if (valid) {
    alert("Account Created Successfully 🚀");

    form.reset();

    document.querySelector(".strength").style.width = "0";
  }
};