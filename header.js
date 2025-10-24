let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // scroll down → hide header
        header.style.top = "-80px";
    } else {
        // scroll up → show header
        header.style.top = "0";
    }

    lastScrollTop = scrollTop;
});



document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll("nav ul li a");

    links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "gold";  // Active page ka color gold
        } else {
            link.style.color = "white"; // Baaki sab white
        }
    });
});