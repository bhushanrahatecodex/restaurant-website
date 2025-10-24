///header scroll animation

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