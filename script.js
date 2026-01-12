/* MOBILE MENU */
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click",()=>{
  navLinks.classList.toggle("active");
});

/* NAVBAR SCROLL */
window.addEventListener("scroll",()=>{
  document.querySelector(".ai-navbar")
    .classList.toggle("scrolled",window.scrollY>50);
});

/* CAROUSEL */
const slides=document.querySelectorAll(".slide");
let index=0;

function showSlide(i){
  slides.forEach(slide=>slide.classList.remove("active"));
  slides[i].classList.add("active");
}

document.querySelector(".next").onclick=()=>{
  index=(index+1)%slides.length;
  showSlide(index);
};

document.querySelector(".prev").onclick=()=>{
  index=(index-1+slides.length)%slides.length;
  showSlide(index);
};

setInterval(()=>{
  index=(index+1)%slides.length;
  showSlide(index);
},5000);

/* AUTH */
const authBtn = document.getElementById("auth-btn");
const modal = document.getElementById("authModal");

authBtn.onclick = () => {
  if(authBtn.textContent === "Logout"){
    localStorage.removeItem("user");
    authBtn.textContent = "Login";
    alert("Logged out");
  }else{
    modal.style.display = "flex";
  }
};

window.onclick = (e) => {
  if(e.target === modal) modal.style.display = "none";
};

function showSignup(){
  loginBox.style.display="none";
  signupBox.style.display="block";
}

function showLogin(){
  signupBox.style.display="none";
  loginBox.style.display="block";
}

function signup(){
  const name = signupName.value;
  const email = signupEmail.value;
  const pass = signupPassword.value;

  if(!name || !email || !pass){
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({name,email,pass}));
  alert("Account created! Please login.");
  showLogin();
}

function login(){
  const email = loginEmail.value;
  const pass = loginPassword.value;

  const user = JSON.parse(localStorage.getItem("user"));

  if(!user || email !== user.email || pass !== user.pass){
    alert("Invalid credentials");
    return;
  }

  authBtn.textContent = "Logout";
  modal.style.display = "none";
  alert("Welcome " + user.name);
}