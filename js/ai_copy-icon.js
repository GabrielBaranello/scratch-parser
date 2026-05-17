console.warn("Este Script Fue Generado Con IA, NO Es La Verción FINAL")

const iconCopy = '<svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4 a2 2 0 0 1 2-2h9 a2 2 0 0 1 2 2v1"/></svg>';
const iconCheck = '<svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>';

// Escuchamos los clics en todo el documento
 document.addEventListener("click", async (event) => {
// Buscamos si el clic fue en el botón o dentro de su SVG
 const btn = event.target.closest(".copy-btn");
            
// Si el clic no fue en un botón de copiado, ignoramos el evento
if (!btn) return;

console.log("debug: se hizo clic en un botón válido");

// Buscamos el contenedor .codeblock específico de ESTE botón
const container = btn.closest(".codeblock");
// Obtenemos el texto del <pre> que pertenece a este contenedor
const code = container.querySelector("pre").innerText;

try {
    await navigator.clipboard.writeText(code);
    // Cambiamos el icono solo del botón presionado
    btn.innerHTML = iconCheck;
    setTimeout(() => {
        btn.innerHTML = iconCopy;
    }, 1500);
} catch (err) {
    console.error("Error al copiar: ", err);
}
});