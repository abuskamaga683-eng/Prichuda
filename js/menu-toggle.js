document.querySelectorAll(".menu-toggle").forEach(button => {
    button.addEventListener("click", function () {
        const section = this.closest(".menu-section");
        const rows = section.querySelectorAll(".menu-row");
        const secondRow = rows[1];

        if (!secondRow) return;

        secondRow.classList.toggle("menu-hidden");

        this.textContent = secondRow.classList.contains("menu-hidden")
            ? "Показать больше"
            : "Скрыть";
    });
});