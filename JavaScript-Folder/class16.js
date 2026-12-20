const submitButton = document.getElementById("submit");
const userName = document.getElementById("username");
const password = document.getElementById("password");
const email = document.getElementById("email");

const validate = () => {
  if (userName.value.trim() != "") {
    if (password.value.length >= 6) {
      if(email.value.includes("@gmail.com") == true){
        submit()
      }else{
        alert("Wrong Fields")
      }
    } else {
      alert("Wrong Fields");
    }
  } else {
    alert("Wrong Fields");
  }
};

const submit = () => {
  alert("Submit");
  console.log("Email" + email.value + "Password" + password.value + "Email" + email.value)
};

submitButton.addEventListener("click", validate);
