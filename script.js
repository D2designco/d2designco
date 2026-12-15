
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        projects.forEach(project => {
            project.hidden =
                category !== "all" &&
                project.dataset.category !== category;
        });
    });
});
