// FADE IN
const fades =
document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {

fades.forEach((element) => {

const top =
element.getBoundingClientRect().top;

const visible =
window.innerHeight - 100;

if(top < visible){

element.style.opacity = "1";
element.style.transform =
"translateY(0px)";

}

});

});

// SERVICES
function toggleService(id){

const content =
document.getElementById(id);

if(content.style.display === "block"){

content.style.display = "none";

}else{

content.style.display = "block";

}

}

// MOBILE MENU TOGGLE
const menuToggle =
document.getElementById("menu-toggle");

const navMenu =
document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {

navMenu.classList.toggle("active");

});