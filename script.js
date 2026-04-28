// SCROLL SUAVE MENU
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

// BOTÃO HERO
function irPara(secao) {
    document.getElementById(secao).scrollIntoView({
        behavior: 'smooth'
    });
}

function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("show");
}


// SCROLL SUAVE + FECHAR MENU
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const section = document.querySelector(this.getAttribute('href'));

        // rolagem suave
        section.scrollIntoView({
            behavior: 'smooth'
        });

        // FECHA MENU automaticamente (mobile)
        const menu = document.getElementById("menu");
        menu.classList.remove("show");
    });
});

// BOTÃO HERO
function irPara(secao) {
    document.getElementById(secao).scrollIntoView({
        behavior: 'smooth'
    });

    // garante que o menu também feche
    const menu = document.getElementById("menu");
    menu.classList.remove("show");
}

// ABRIR/FECHAR MENU
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("show");
}