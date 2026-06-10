const music = document.getElementById("music");
const start = document.getElementById("start");
const app = document.getElementById("app");
const portada = document.getElementById("portada");

let index = 0;
let score = 0;

/* 💖 QUIZ MÁS GRACIOSO */
const quiz = [
    {
        silent: true,
        q: "IQ: Si 5 + 3 = 8, ¿cuánto es 10 + 2?",
        a: ["12", "11", "10", "Depende"]
    },
    {
        silent: true,
        q: "IQ: ¿Cuál número sigue? 1, 2, 3, 4, ?",
        a: ["5", "6", "7", "8"]
    },
    {
        silent: true,
        q: "IQ: ¿Cuántos días tiene una semana?",
        a: ["7", "5", "10", "Depende del país"]
    },
    {
        silent: true,
        q: "IQ: ¿Qué es más grande?",
        a: ["100", "99", "Todos son iguales", "No lo sé"]
    },



    
    {
        silent: true,
        q: "IQ: Si tienes 2 manos, ¿cuántas tienes en total?",
        a: ["2", "4", "1", "Depende"]
    },
    {
        img: "img/q1.jpg",
        q: "Si te llamo ahora mismo, tú…",
        a: ["Me lo coges", "Me cuelgas", "Me dices 'espera'", "Me ignoras"]
    },
    {
        img: "img/q2.jpg",
        q: "En una pelea, tú probablemente…",
        a: ["Ganas fácil", "Te ríes y pierdes", "Me convences", "Te enfadas y no hablas"]
    },
    {
        img: "img/q3.webp",
        q: "¿Qué harías si desaparezco 5 minutos?",
        a: ["Entrar en pánico", "Dormir", "Espiarme por el buscar", "Decir “por fin paz”"]
    },
    {
        img: "img/q4.gif",
        q: "¿Qué soy para ti?",
        a: ["Un problema", "Tu persona de confi", "Un payaso", "Un error bonito"]
    },
    {
        img: "img/q5.jpeg",
        q: "¿Qué hacemos a las 3AM?",
        a: ["Dormir (mentira)", "Hablar de la vida", "Decir tonterías", "BEBER"]
    },
    {
        img: "img/q6.gif",
        q: "¿Cuál es tu plan perfecto si te doy a elegir?",
        a: ["Ver el internado", "Viaje a Puerto Rico", "Dormir 12h", "Reírte de mis tiktoks"]
    },
    {
        img: "img/q7.jpg",
        q: "¿Quién es más guapo/a aquí?",
        a: ["Yo claramente", "Tú sin duda", "Los dos", "Shrek"]
    },
    {
        img: "img/q8.gif",
        q: "Cúal es el helado favorito de Melissa",
        a: ["Vainilla y chocolate", "Oreo y kinder", "Happy Hippo y chocolate", "Calipo"]
    },
    {
        img: "img/q9.jpg",
        q: "Última pregunta: ¿me quieres un poco aunque sea?",
        a: ["Sí", "Mucho", "Demasiado", "Obvio"]
    }
];

/* 📸 GALERÍA (pon tus fotos aquí) */
const fotos = [
    "img/foto1.jpg",
    "img/foto2.jpg",
    "img/foto3.jpg"
];

/* 🎬 EMPEZAR */
start.onclick = async () => {

    try {
        await music.play();
    } catch (e) { }

    portada.classList.add("oculto");
    document.body.classList.add("quiz-bg");

    setTimeout(() => {
        portada.style.display = "none";
        app.style.display = "block";
        render();
    }, 1000);
};

function heart() {
    const h = document.createElement("div");
    h.className = "heart";
    h.innerText = "❤️";

    h.style.left = Math.random() * 100 + "vw";
    h.style.top = "80vh";

    document.body.appendChild(h);

    setTimeout(() => h.remove(), 3000);
}

function randomMessage() {
    const msgs = [
        "Eres un desastre adorable 😂❤️",
        "Eso ha sido muy tú 😏",
        "No esperaba menos de ti",
        "Esa respuesta ha sido peligrosa 😏",
        "Te estás ganando puntos sin saberlo 😏"

    ];

    const m = document.createElement("div");
    m.innerText = msgs[Math.floor(Math.random() * msgs.length)];

    m.style.position = "fixed";
    m.style.bottom = "20px";
    m.style.left = "50%";
    m.style.transform = "translateX(-50%)";
    m.style.background = "#222";
    m.style.padding = "10px 20px";
    m.style.borderRadius = "20px";
    m.style.color = "white";
    m.style.zIndex = 9999;

    document.body.appendChild(m);

    setTimeout(() => m.remove(), 1700);
}



/* 📄 RENDER */
function render() {

    const item = quiz[index];

    if (!item) {
        app.innerHTML = `
  <h1>⚠️ Última sorpresa ⚠️</h1>

  <div id="gift">🎁</div>

  <p id="hintGift" style="opacity:0.7;">Toca el regalo…</p>

  <div id="finalMessage" style="display:none;">

  <h2 style="color:blue;">Melissa</h2>

  <p style="color:black;">
    Esto no es un cuestionario.<br><br>
    Es solo una excusa para decirte que me gustas.<br><br>
    Espero que no sientas que voy rápido ni nada,<br><br>
    pero hago estas cosas porque me nacen y espero que te gusten.<br><br>
    Con cariño JD 🫶
  </p>
`;

        launchConfetti();

        return;
    }

    app.innerHTML = `
  <div class="card">

    ${item.img && !item.silent ? `<img src="${item.img}">` : ""}

    <h2>${item.q}</h2>

    ${item.a.map(r => `
      <button onclick="next()">${r}</button>
    `).join("")}

  </div>
`;
}

/* ➡️ SIGUIENTE */
function next() {

  const item = quiz[index];

  // ❌ si es IQ, no hay efectos
  if (!item.silent) {
    heart();
    randomMessage();
  }

  index++;
  render();
}



function launchConfetti() {
    const colors = ["🎉", "✨", "💖", "🎊", "❤️"];

    for (let i = 0; i < 150; i++) {

        const c = document.createElement("div");

        c.innerText = colors[Math.floor(Math.random() * colors.length)];

        c.style.position = "fixed";

        // 🌍 toda la anchura
        c.style.left = Math.random() * 100 + "vw";

        // 🌍 empieza en diferentes alturas también
        c.style.top = Math.random() * -100 + "px";

        c.style.fontSize = (15 + Math.random() * 15) + "px";

        c.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;

        c.style.zIndex = 9999;

        document.body.appendChild(c);

        setTimeout(() => c.remove(), 5000);
    }
}

document.addEventListener("click", function (e) {

  if (e.target.id === "gift") {

    document.getElementById("hintGift").style.display = "none";

    document.getElementById("gift").style.transform = "scale(0)";
    document.getElementById("gift").style.transition = "0.5s";

    setTimeout(() => {
      document.getElementById("gift").style.display = "none";
      document.getElementById("finalMessage").style.display = "block";
    }, 500);
  }
});