
document.addEventListener("DOMContentLoaded", () => {
  initBuscadorLocales();
  initChatbot();
});

function normalizarTexto(texto) {
  return texto
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function initBuscadorLocales() {
  const buscador = document.getElementById("buscador-locales");
  const lista = document.getElementById("lista-locales");
  const zonas = document.querySelectorAll(".map-zone");

  if (!buscador || !lista) return;

  const locales = Array.from(lista.querySelectorAll(".local-card"));

  function limpiarDestacados() {
    locales.forEach((card) => card.classList.remove("highlighted"));
    zonas.forEach((zona) => zona.classList.remove("highlighted"));
  }

  function destacarZona(zonaId) {
    zonas.forEach((zona) => {
      if (zona.dataset.zona === zonaId) {
        zona.classList.add("highlighted");
      } else {
        zona.classList.remove("highlighted");
      }
    });
  }

  function filtrarLocales() {
    const termino = normalizarTexto(buscador.value);
    limpiarDestacados();
    let primerCoincidencia = null;

    locales.forEach((card) => {
      const nombre = normalizarTexto(card.dataset.nombre || "");
      const visible = !termino || nombre.includes(termino);
      card.style.display = visible ? "" : "none";
      if (visible && !primerCoincidencia) {
        primerCoincidencia = card;
      }
    });

    if (primerCoincidencia) {
      primerCoincidencia.classList.add("highlighted");
      const zona = primerCoincidencia.dataset.zona;
      if (zona) destacarZona(zona);
    } else {
      destacarZona("");
    }
  }

  buscador.addEventListener("input", filtrarLocales);

  locales.forEach((card) => {
    card.addEventListener("click", () => {
      limpiarDestacados();
      card.classList.add("highlighted");
      const zona = card.dataset.zona;
      if (zona) destacarZona(zona);
    });

    card.addEventListener("keypress", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
  });
}

function initChatbot() {
  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send-btn");
  const windowEl = document.getElementById("chat-window");

  if (!input || !sendBtn || !windowEl) return;

  function agregarMensaje(texto, tipo = "bot") {
    const msg = document.createElement("div");
    msg.className = "chat-message " + tipo;
    msg.innerHTML = texto;
    windowEl.appendChild(msg);
    windowEl.scrollTop = windowEl.scrollHeight;
    }

  function responder(textoUsuario) {
    const t = normalizarTexto(textoUsuario);
    let respuesta;

    if (!t.trim()) {
      respuesta = "Escribí una consulta breve, por ejemplo: horarios, estacionamiento, locales u ofertas.";
    } else if (t.includes("horario")) {
      respuesta = "Galería Jardín suele operar en horario comercial de lunes a sábados. Te recomendamos verificar en la web oficial o con el local específico (texto de ejemplo para el TP).";
    } else if (t.includes("estacionamiento") || t.includes("parking")) {
      respuesta = "La zona de Microcentro cuenta con estacionamientos cercanos a la galería. Consultá disponibilidad y tarifas según el día y horario.";
    } else if (t.includes("oferta") || t.includes("promo") || t.includes("promocion")) {
      respuesta = "Podés ver las promos de ejemplo en la sección Ofertas de este sitio demo. Para ofertas reales, revisá la web oficial o contactá a cada local.";
    } else if (t.includes("local") || t.includes("tienda") || t.includes("comercio")) {
      respuesta = "Para localizar un comercio por su nombre te recomendamos usar el buscador dinámico en la sección Locales.";
    } else if (t.includes("accesibilidad") || t.includes("discapacidad") || t.includes("rampa")) {
      respuesta = "La zona de la peatonal Florida es de fácil acceso peatonal. Este sitio sugiere buena señalización, información clara y opciones de contacto para consultas específicas.";
    } else {
      respuesta = "Gracias por tu consulta. Recordá que este es un bot de demostración pensado para el trabajo práctico; la versión real podría conectarse con un sistema de atención oficial.";
    }

    setTimeout(() => agregarMensaje(respuesta, "bot"), 350);
  }

  function enviarMensaje() {
    const texto = input.value;
    if (!texto.trim()) return;
    agregarMensaje(texto, "user");
    input.value = "";
    responder(texto);
  }

  sendBtn.addEventListener("click", enviarMensaje);
  input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      enviarMensaje();
    }
  });
}

// Scroll to top
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("scroll-top-btn");
  if(btn){
    window.addEventListener("scroll", ()=>{
      if(window.scrollY > 300){ btn.classList.add("show"); }
      else { btn.classList.remove("show"); }
    });
    btn.addEventListener("click", ()=> window.scrollTo({top:0, behavior:'smooth'}));
  }
});
