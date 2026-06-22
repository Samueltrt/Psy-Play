const character = document.getElementById("character");
const block = document.getElementById("block");
const music = document.getElementById("bgMusic");
const scoreElement = document.getElementById("score");
let score = 0;
let isGameOver = false;

function jump() {
    if (!character.classList.contains("animate-jump")) {
        character.classList.add("animate-jump");
        if (music.paused) music.play(); // Inicia música no primeiro pulo
    }
    setTimeout(() => { character.classList.remove("animate-jump"); }, 500);
}

block.classList.add("animate-block");

let checkDead = setInterval(() => {
    let charTop = parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    let blockLeft = parseInt(window.getComputedStyle(block).getPropertyValue("left"));
    
    // Verifica colisão
    if (blockLeft < 90 && blockLeft > 40 && charTop >= 150) {
        block.style.animation = "none";
        block.style.display = "none";
        isGameOver = true;
        alert("Fim da Viagem! Você somou: " + Math.floor(score/100));
        location.reload(); // Reinicia o jogo
    } else {
        score++;
        scoreElement.innerText = "Pontos: " + Math.floor(score/100);
    }
}, 10);

document.addEventListener("keydown", (e) => { if (e.code === "Space") jump(); });
document.addEventListener("click", jump);