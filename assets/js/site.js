const navbarMenu = document.getElementById('navbarNav');

navbarMenu.addEventListener('click', (event) => {
    if (event.target.closest('a') && navbarMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navbarMenu, { toggle: false }).hide();
    }
});

document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((link) => {
    bootstrap.Tooltip.getOrCreateInstance(link);
});
