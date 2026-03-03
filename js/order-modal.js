// Все кнопки "Заказать" + кнопка на главной
const orderButtons = document.querySelectorAll(".menu-info .btn, .hero .btn");
const modal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModal");
const orderForm = document.getElementById("orderForm");
const successMessage = document.getElementById("successMessage");
const dessertInput = document.getElementById("dessert");

orderButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        if (e.target.closest(".menu-card")) {
            const dessertName = e.target.closest(".menu-card").querySelector("h4").textContent;
            dessertInput.value = dessertName;
        } else {
            dessertInput.value = "";
        }

        modal.classList.add("active");
        successMessage.style.display = "none";
    });
});

closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal__overlay")) {
        modal.classList.remove("active");
    }
});

orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    orderForm.reset();
    successMessage.style.display = "block";
});