function revelarCollage() {
    const inicio = document.getElementById('pantalla-inicio');
    const collage = document.getElementById('contenedor-collage');
    const musica = document.getElementById('musica');

    // 1. Desvanecer la pantalla del corazón
    inicio.style.opacity = '0';
    
    setTimeout(() => {
        // 2. Escondemos completamente el inicio
        inicio.style.display = 'none';
        
        // 3. Mostramos el collage (primero el bloque, luego la opacidad)
        collage.style.display = 'block';
        
        // Un pequeño delay para que la transición de opacidad funcione
        setTimeout(() => {
            collage.style.opacity = '1';
        }, 50);

        // 4. Play a la música
        musica.play().catch(e => console.log("Error de audio:", e));
    }, 800); 
}