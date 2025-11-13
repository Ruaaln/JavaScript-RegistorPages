


const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");
const toggleBtn = document.getElementById("toggleBtn");

let showingSignIn = true;

toggleBtn.addEventListener("click", () => {
  if (showingSignIn) {
    signInForm.classList.remove("active");
    signUpForm.classList.add("active");
    toggleBtn.textContent = "Go to Sign In";
  } else {
    signUpForm.classList.remove("active");
    signInForm.classList.add("active");
    toggleBtn.textContent = "Go to Sign Up";
  }
  showingSignIn = !showingSignIn;
});






let users = {
  "username@gmail.com": {
    "name": "Ruslan",
    "Surname": "Quliyev",
    "Password": "123123"
  }
};

function ControlLogin(Email, password) {
  const user = users[Email.toLowerCase()];
  if (!user) return false;
  return user.Password === password;
}

const SingInBtn = document.getElementById("SingInBtn");

SingInBtn.addEventListener("click", (e) => {
  e.preventDefault()
  const emailInput = document.getElementById("signInEmail");
  const passInput = document.getElementById("signInPassword");
  const email = emailInput.value.trim().toLowerCase();
  const password = passInput.value.trim();

  if (ControlLogin(email, password)) {
    const name = users[email].name; // düzgün açar
    MessageShow(`Xoş gəldin, ${name}!`);
  } else {
    MessageShow("Email və ya şifrə yalnışdır", false);
  }
});

// Sing up 



function checkEmail(email) {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailPattern.test(email.trim());
}


const SingUpBtn = document.getElementById("SingUpBtn");

SingUpBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let station = true;

  const isChecked = document.getElementById("signUpTerms").checked;
  if (!isChecked){
    MessageShow("Geydiyat üçün əvəl şərtləri gəbul et!", false)
    return
  }

  const NameInput = document.getElementById("signUpName").value.trim();
  const SurnameInput = document.getElementById("signUpSurname").value.trim();
  const EmailInput = document.getElementById("signUpEmail").value.trim();
  const PasswordInput = document.getElementById("signUpPassword").value;
  const RepeatInput = document.getElementById("signUpRepeat").value;

  if (!checkEmail(EmailInput)) 
    station = false;

  if (PasswordInput !== RepeatInput)
    station = false;

  if (!station) {
    MessageShow("Daxil etdiyiniz mılumatlar səhfdir!", false);
  } else {
    const data = {
      Email: EmailInput,
      Name: NameInput,
      Surname: SurnameInput,
      Password: PasswordInput
    };
    SaveNewUser(data);
  }
});


function UserExists(email) {
  return users.hasOwnProperty(email.toLowerCase());
}

function SaveNewUser(userData) {
  const { Email, Name, Surname, Password } = userData;
  const emailKey = Email.toLowerCase();

  if (UserExists(emailKey)) {
    MessageShow("Daxil etdiyiniz email artığ sistemdə mövcudur", false);
    return false;
  }

  users[emailKey] = {
    name: Name,
    Surname: Surname,
    Password: Password
  };

  MessageShow("Qeydiyat ugurla nəticıləndi");
  console.log(users);
  return true;
}




function MessageShow(message, success = true, duration = 3000) {
  const box = document.getElementById("messageBox");

  const msgDiv = document.createElement("div");
  msgDiv.classList.add("msg");
  msgDiv.classList.add(success ? "success" : "error");
  msgDiv.textContent = message;

  box.appendChild(msgDiv);

  // Kiçik gecikmə ilə görünmə animasiyası
  requestAnimationFrame(() => {
    msgDiv.style.opacity = "1";
    msgDiv.style.transform = "translateY(0)";
  });

  // Mesajı yox etmək
  setTimeout(() => {
    msgDiv.style.opacity = "0";
    msgDiv.style.transform = "translateY(-20px)";
    // tamamlandıqdan sonra DOM-dan sil
    setTimeout(() => {
      if (box.contains(msgDiv)) box.removeChild(msgDiv);
    }, 500);
  }, duration);
}




