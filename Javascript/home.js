let nextButton = document.querySelector('.pagination-buttons .fa-chevron-right'),
    prevButton = document.querySelector('.pagination-buttons .fa-chevron-left'),
    slides = document.querySelectorAll('.home .slide-container .slide');

let index = 0;
let nextSlide = () => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
}

setInterval(() => {
    nextSlide()
}, 5000);

let filterButtons = document.querySelectorAll('.products .filter-buttons .filter-button');
let items = document.querySelectorAll('.products .box-container .box');

filterButtons.forEach(button => {
    button.onclick = () => {
        filterButtons.forEach(btn => { btn.classList.remove('selected') });
        button.classList.add('selected');

        let dataFilter = button.getAttribute('data-name');
        items.forEach(item => {
            let dataTarget = item.getAttribute('data-target');
            item.classList.remove('effect');
            item.classList.add('hide');
            if(dataFilter == dataTarget || dataFilter == "all") {
                item.classList.add('effect');
                item.classList.remove('hide');
            }
        });
    }
});

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.header .navbar a');

window.onscroll = () => {
    navbarMenu.classList.remove('toggle');

    sections.forEach(section => {
        let top = window.scrollY;
        let height = section.offsetHeight;
        let offset = section.offsetTop - 150;
        let id = section.getAttribute('id');
        if(top > offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('.header .navbar a[href*='+id+']').classList.add('active');
            });
        }
    });
}