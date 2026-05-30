// Respuestas simuladas del bot
const responses = {
  default: [
    "Entendido. Para ese trámite en el GAMLP necesitas: (1) Cédula de identidad vigente, (2) Formulario de solicitud llenado en plataforma, (3) Pago de aranceles municipales. ¿Quieres más detalle sobre alguno?",
    "Revisando la normativa vigente del GAMLP... Tu consulta corresponde a trámites de la Unidad de Recaudaciones. ¿Tienes ya el formulario F-101 completado?",
    "Según las resoluciones municipales actuales, ese documento debe ser presentado en original y fotocopia. ¿Tienes alguna duda adicional sobre los requisitos?",
    "Para esa gestión, el horario de atención es de 8:30 a 13:00 hrs en la Plataforma Central (Calle Mercado). Te recomiendo ir con todos los documentos validados primero aquí. 😊"
  ],
  licencia: "Para la **Licencia de Funcionamiento** necesitas: ✅ Cédula de identidad del propietario ✅ NIT activo (impreso) ✅ Contrato de alquiler o escritura del local ✅ Formulario municipal F-201 ✅ Certificado de uso de suelo. ¿Quieres que verifique si tu documentación está completa?",
  impuesto: "Para el pago del **Impuesto a la Transferencia de Inmuebles** debes presentar: ✅ Escritura de compra-venta notariada ✅ Minuta con reconocimiento de firmas ✅ Certificado de derechos reales ✅ CI de comprador y vendedor. El plazo legal es de 30 días hábiles desde la firma.",
  requisito: "Los requisitos varían según el tipo de trámite. ¿Me puedes indicar cuál es tu trámite específico? Por ejemplo: licencia de funcionamiento, transferencia de inmueble, registro de comercio, etc.",
  hola: "Hola 👋 ¡Bienvenido a Yatiña-Bot! Puedo ayudarte a conocer los requisitos para trámites del GAMLP, ahorrarte el viaje de consulta. ¿Sobre qué trámite tienes dudas?",
  gracias: "¡Con gusto! 😊 Recuerda que soy un asistente orientativo. La aprobación final siempre está a cargo del funcionario municipal. ¡Mucho éxito con tu trámite!"
};

function getReply(text) {
  const t = text.toLowerCase();
  if (t.match(/hola|buenos|buen d/)) return responses.hola;
  if (t.match(/licencia|funcionamiento|negocio/)) return responses.licencia;
  if (t.match(/impuesto|transferencia|inmueble|propiedad/)) return responses.impuesto;
  if (t.match(/requisito|necesito|que documentos|que doc/)) return responses.requisito;
  if (t.match(/gracias|thank|listo/)) return responses.gracias;
  const arr = responses.default;
  return arr[Math.floor(Math.random() * arr.length)];
}

function addMsg(text, who) {
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = `msg ${who}`;
  const b = document.createElement('div');
  b.className = 'bubble';
  b.textContent = text;
  div.appendChild(b);
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function addTyping() {
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.id = 'typing';
  div.innerHTML = '<div class="bubble" style="color:var(--text-muted);font-style:italic">Escribiendo…</div>';
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typing');
  if (t) t.remove();
}

function send() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addMsg(text, 'user');
  input.value = '';
  addTyping();
  setTimeout(() => {
    removeTyping();
    addMsg(getReply(text), 'bot');
  }, 900 + Math.random() * 600);
}

document.getElementById('sendBtn').addEventListener('click', send);
document.getElementById('chatInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') send();
});
