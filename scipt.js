const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");

let paso = 0;
let historia = {
  tipo: "",
  personajes: "",
  conflicto: "",
  tono: ""
};

function agregarMensaje(texto, clase) {
  const msg = document.createElement("div");
  msg.className = clase;
  msg.textContent = texto;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function siguientePregunta() {
  switch (paso) {
    case 0:
      agregarMensaje(
        "¡Hola! Soy tu Ayudante de Escritura Creativa.\n\n1️⃣ Primero: decime qué tipo de historia querés crear (aventura, misterio, magia, ciencia ficción…).",
        "bot-msg"
      );
      break;

    case 1:
      agregarMensaje(
        "2️⃣ Genial. Ahora contame los personajes y dónde pasa la historia.\nEjemplo: “Mi personaje principal se llama ___ y la historia pasa en ___”.",
        "bot-msg"
      );
      break;

    case 2:
      agregarMensaje(
        "3️⃣ Perfecto. Ahora decime qué va a pasar. ¿Cuál es el conflicto, aventura o misterio?\nEjemplo: “En la historia quiero que pase que…”",
        "bot-msg"
      );
      break;

    case 3:
      agregarMensaje(
        "4️⃣ Muy bien. Elegí un tono: divertido, misterioso, emocionante, tierno o un poco de miedo (suave).",
        "bot-msg"
      );
      break;

    case 4:
      const promptFinal = 
`📝 *Tu prompt final sería:*

“Ayudame a escribir una historia de tipo ${historia.tipo}.
El personaje principal se llama ${historia.personajes} y la historia sucede en ese lugar.
Quiero que pase que ${historia.conflicto}.
El tono debe ser ${historia.tono}.”`;

      agregarMensaje(promptFinal, "bot-msg");
      break;
  }
}

sendBtn.addEventListener("click", () => {
  const texto = userInput.value.trim();
  if (!texto) return;

  agregarMensaje(texto, "user-msg");

  if (paso === 0) historia.tipo = texto;
  if (paso === 1) historia.personajes = texto;
  if (paso === 2) historia.conflicto = texto;
  if (paso === 3) historia.tono = texto;

  paso++;

  userInput.value = "";

  setTimeout(() => {
    siguientePregunta();
  }, 500);
});

siguientePregunta();
