/* ===== REGISTRO DE CAPÍTULOS =====
   Para agregar un capítulo nuevo: crea su carpeta (ej. "sanvalentin/index.html")
   y añade un objeto aquí. El menú principal se actualiza solo.
   - pasos: cuántas páginas/puertas tiene (para la barra de progreso)
   - url: null = aparece como "Próximamente"                          */
window.CAPITULOS = [
  { id:'cumpleanos', num:1, icono:'🎂', titulo:'Feliz Cumpleaños', frase:'25 vueltas, recuerdos y una carrera llena de buenos momentos.',
    url:'cumpleanos/inicio.html', portada:'Jos/wp12860796.jpg', color:'#f5c451', pasos:6, unidad:'páginas' },
  { id:'navidad', num:2, icono:'🎄', titulo:'Navidad', frase:'Un calendario de adviento con una sorpresa para cada día.',
    url:'navidad/index.html', portada:null, color:'#ef4f63', pasos:25, unidad:'puertas' },
  { id:'proximo', num:3, icono:'✨', titulo:'Próximamente', frase:'Un nuevo capítulo está en camino…',
    url:null, portada:null, color:'#8fa3c4', pasos:0 }
];
