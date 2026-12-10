
const header = document.querySelector('.header-container');

let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {

    const currentScrollY = window.scrollY;

    // Se estiver no início da página
    if (currentScrollY < 80) {
        header.classList.remove('header-hidden');
    }

    // Se estiver descendo
    else if (currentScrollY > lastScrollY + 5) {
        header.classList.add('header-hidden');
    }

    // Se estiver subindo
    else if (currentScrollY < lastScrollY - 5) {
        header.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY;

}, { passive: true });
