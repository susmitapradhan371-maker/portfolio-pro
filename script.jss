const themeBtn = document.getElementById("theme");

let dark = true;

themeBtn.addEventListener("click", () => {

if(dark){

document.body.style.background =
"linear-gradient(135deg,#f8fafc,#dbeafe,#bfdbfe)";

document.body.style.color = "#111";

themeBtn.innerHTML = "☀️";

}else{

document.body.style.background =
"linear-gradient(135deg,#0f172a,#1e3a8a,#06b6d4)";

document.body.style.color = "#fff";

themeBtn.innerHTML = "🌙";

}

dark = !dark;

});