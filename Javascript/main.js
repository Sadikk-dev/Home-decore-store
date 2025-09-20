let navbarMenu = document.querySelector('.header .navbar'),
    dropdownButton = document.getElementById('navbar-dropdown');

dropdownButton.addEventListener('click', () => {
    navbarMenu.classList.toggle('toggle');
    dropdownButton.classList.toggle('fa-times');
})