const btn = document.getElementById("mobile_menu_btn");
const mobileMenu = document.querySelector(".mobile_list");

btn.addEventListener("click", () => {
	btn.classList.toggle('active');
	mobileMenu.classList.toggle('active');
});