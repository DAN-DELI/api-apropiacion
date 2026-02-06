// ==================================================
// ============ EJECUCIÓN PARTE #4 ==================
// ==================================================
// Finalizado

// COMENTARIO: Este metodo permite eliminar posts que no esten asociados a comentarios.

import { 
    eliminarPost
 } from "../funciones/funcion4.js";

async function ejecutarParte4() {

    // cambia el ID para probar
    const postId = 10;

    const resultado = await eliminarPost(postId);

    if (!resultado.ok) {
        console.log(resultado.mensaje);
        return;
    }

    console.log(resultado.mensaje);
}

ejecutarParte4();
