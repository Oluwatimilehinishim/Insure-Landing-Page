const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-right');
const navToggleIcon = navToggle?.querySelector('img');

if (navToggle && navMenu && navToggleIcon) {
    const setMenuState = (isOpen) => {
        navMenu.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        navToggleIcon.src = isOpen ? 'images/icon-close.svg' : 'images/icon-hamburger.svg';
    };

    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setMenuState(!isOpen);
    });

    navMenu.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                setMenuState(false);
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            setMenuState(false);
        }
    });
}
