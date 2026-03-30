/* =========================================================
   FUNCIÓN: imgURL
   Esta función cambia la imagen principal del producto.

   Recibe 1 parámetro:
   - item: la ruta de la nueva imagen

   Ejemplo de uso en el HTML:
   onmouseover="imgURL('/img/shoes1.png')"
   onmouseover="imgURL('/img/shoes2.png')"
   onmouseover="imgURL('/img/shoes3.png')"
   ========================================================= */

function imgURL(item) {

    /* querySelector('.imgBox img')
       busca la primera etiqueta <img> que esté dentro
       del contenedor con clase ".imgBox"

       En este proyecto corresponde a:
       <div class="imgBox">
           <img src="/img/shoes1.png">
       </div>
    */
    document.querySelector('.imgBox img').src = item;

    /* .src cambia la ruta de la imagen principal.

       Entonces:
       - si item vale "/img/shoes1.png", muestra ese zapato
       - si item vale "/img/shoes2.png", cambia a ese otro
       - si item vale "/img/shoes3.png", muestra el tercero
    */
}

/* =========================================================
   EXPLICACIÓN GENERAL
   ========================================================= */

/* Esta función se activa cuando el usuario pasa el mouse
   sobre una miniatura del listado lateral.

   Gracias a eso, la imagen principal cambia dinámicamente
   sin necesidad de recargar la página.
*/