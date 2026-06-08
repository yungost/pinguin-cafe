const btnChangeTheme = document.querySelector(".theme");
const body = document.querySelector(".body");
const burger_btn = document.getElementById("mobile_menu_btn");
const mobileMenu = document.querySelector(".mobile_list");

let theme = localStorage.getItem("theme")

if (theme === "dark"){
	body.classList.add("dark");
}

burger_btn.addEventListener("click", () => {
	burger_btn.classList.toggle("active");
	mobileMenu.classList.toggle("active");
});

btnChangeTheme.addEventListener("click", ()=>{
	if (body.classList.contains("dark")){
		localStorage.removeItem("theme");
	}else{
		localStorage.setItem("theme", "dark");
	}
	body.classList.toggle("dark");
})