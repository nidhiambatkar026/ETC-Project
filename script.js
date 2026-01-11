/* Mobile Menu */
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click",()=>{
  navLinks.classList.toggle("active");
});

/* Navbar scroll */
window.addEventListener("scroll",()=>{
  document.querySelector(".ai-navbar")
    .classList.toggle("scrolled",window.scrollY>50);
});

/* Carousel */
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