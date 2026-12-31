// Tema claro (por defecto) u oscuro (opcional). La elección se recuerda en el navegador con
// localStorage: no es un dato personal y no sale del dispositivo.

export const CLAVE_TEMA = "fesapy-tema";

// Script que corre en el <head> ANTES de que se pinte la página (ver layout.tsx): si la persona
// eligió el modo oscuro, se aplica de una vez y no hay parpadeo. El try/catch cubre navegadores
// con el almacenamiento bloqueado (se queda en claro).
// Es código nuestro y fijo: no lleva nada escrito por personas.
export const SCRIPT_TEMA = `try{if(localStorage.getItem("${CLAVE_TEMA}")==="oscuro")document.documentElement.setAttribute("data-tema","oscuro")}catch(e){}`;
