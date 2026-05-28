// =========================
// EFEITO DIGITANDO
// =========================

const textos = [

    "Full Stack Developer",
    "Software Engineer",
    "Backend & Frontend Developer",
    "Java • Node • Python • PHP"

];

let contador = 0;
let indice = 0;
let textoAtual = "";
let estaApagando = false;

const typing = document.getElementById("typing");

function efeitoDigitando() {

    const textoCompleto = textos[contador];

    if (estaApagando) {

        textoAtual = textoCompleto.substring(0, indice--);

    } else {

        textoAtual = textoCompleto.substring(0, indice++);

    }

    typing.textContent = textoAtual;

    let velocidade = 100;

    if (estaApagando) {

        velocidade = 50;

    }

    if (!estaApagando && indice === textoCompleto.length) {

        velocidade = 1800;

        estaApagando = true;

    } else if (estaApagando && indice === 0) {

        estaApagando = false;

        contador++;

        if (contador >= textos.length) {

            contador = 0;

        }

    }

    setTimeout(efeitoDigitando, velocidade);

}

efeitoDigitando();

// =========================
// MODAL MENSAGEM ENVIADA
// =========================

const formulario = document.getElementById("formulario");

const modal = document.getElementById("modal");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    modal.classList.add("ativo");

    formulario.reset();

    setTimeout(() => {

        modal.classList.remove("ativo");

    }, 3000);

});

// =========================
// ANIMAÇÃO AO SCROLL
// =========================

const elementos = document.querySelectorAll(

    ".card, .skill-card, .sobre-box"

);

function animarScroll() {

    elementos.forEach((elemento) => {

        const topo = elemento.getBoundingClientRect().top;

        const visivel = window.innerHeight - 100;

        if (topo < visivel) {

            elemento.style.opacity = "1";

            elemento.style.transform = "translateY(0)";

        }

    });

}

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";

    elemento.style.transform = "translateY(50px)";

    elemento.style.transition = "0.8s";

});

window.addEventListener("scroll", animarScroll);

animarScroll();

// =========================
// EFEITO HEADER AO ROLAR
// =========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5, 1, 13, 0.95)";

        header.style.boxShadow = "0px 0px 20px rgba(147, 51, 234, 0.2)";

    } else {

        header.style.background = "rgba(5, 1, 13, 0.7)";

        header.style.boxShadow = "none";

    }

});

// =========================
// EFEITO PARALLAX SUAVE
// =========================

window.addEventListener("mousemove", (e) => {

    const imagem = document.querySelector(".hero-imagem img");

    const x = (window.innerWidth / 2 - e.pageX) / 40;

    const y = (window.innerHeight / 2 - e.pageY) / 40;

    imagem.style.transform = `translate(${x}px, ${y}px)`;

});

// =========================
// BOTÃO WHATSAPP FLUTUANTE
// =========================

const whatsapp = document.createElement("a");

whatsapp.href = "https://wa.me/5531992650353";

whatsapp.target = "_blank";

whatsapp.innerHTML =
    '<i class="fa-brands fa-whatsapp"></i>';

whatsapp.classList.add("whatsapp-float");

document.body.appendChild(whatsapp);