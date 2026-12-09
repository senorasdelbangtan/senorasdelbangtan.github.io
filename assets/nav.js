/* Menú y pie del sitio. Para agregar o quitar páginas, edita la lista PAGINAS. */
(function () {
  var PAGINAS = [
    { nombre: "Inicio",      url: "/" },
    { nombre: "Juegos",      url: "/juegos/" },
    { nombre: "Actividades", url: "/actividades/" },
    { nombre: "Reglas",      url: "/reglas/" },
    { nombre: "Nuestro rincón", url: "/senoras/", privada: true }
  ];

  var aqui = location.pathname.replace(/index\.html$/, "");
  var items = PAGINAS.map(function (p) {
    var actual = !p.privada && p.url === aqui ? ' aria-current="page"' : "";
    var candado = p.privada ? ' <iconify-icon class="candado" icon="solar:lock-keyhole-minimalistic-bold-duotone" title="Solo para Señoras"></iconify-icon>' : "";
    return '<li><a href="' + p.url + '"' + actual + ">" + p.nombre + candado + "</a></li>";
  }).join("");

  var header = document.createElement("header");
  header.className = "top";
  header.innerHTML =
    '<div class="top-in">' +
      '<a class="marca" href="/">' +
        '<img src="/assets/logo.png" alt="" onerror="this.remove()">' +
        '<span>Señoras del Bangtan <span class="sym">⟭⟬</span></span>' +
      "</a>" +
      '<button class="burger" aria-label="Abrir menú" aria-expanded="false">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      "</button>" +
      '<ul class="menu">' + items + "</ul>" +
    "</div>";
  document.body.prepend(header);

  var boton = header.querySelector(".burger");
  var menu = header.querySelector(".menu");
  boton.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
  });
  menu.addEventListener("click", function () { menu.classList.remove("abierto"); });

  var footer = document.createElement("footer");
  footer.innerHTML = 'Hecho con 💜 por y para las Señoras del Bangtan <span class="sym">⟭⟬</span> · Borahae';
  document.body.append(footer);
})();
 /* Menú y pie del sitio. Para agregar o quitar páginas, edita la lista PAGINAS. */
(function () {
  var PAGINAS = [
    { nombre: "Inicio",      url: "/" },
    { nombre: "Juegos",      url: "/juegos/" },
    { nombre: "Actividades", url: "/actividades/" },
    { nombre: "Reglas",      url: "/reglas/" },
    { nombre: "Cumpleaños",  url: "/senoras/#cumples", privada: true },
    { nombre: "Mapa",        url: "/senoras/#mapa", privada: true }
  ];

  var aqui = location.pathname.replace(/index\.html$/, "");
  var items = PAGINAS.map(function (p) {
    var actual = !p.privada && p.url === aqui ? ' aria-current="page"' : "";
    var candado = p.privada ? ' <iconify-icon class="candado" icon="solar:lock-keyhole-minimalistic-bold-duotone" title="Solo para Señoras"></iconify-icon>' : "";
    return '<li><a href="' + p.url + '"' + actual + ">" + p.nombre + candado + "</a></li>";
  }).join("");

  var header = document.createElement("header");
  header.className = "top";
  header.innerHTML =
    '<div class="top-in">' +
      '<a class="marca" href="/">' +
        '<img src="/assets/logo.png" alt="" onerror="this.remove()">' +
        '<span>Señoras del Bangtan <span class="sym">⟭⟬</span></span>' +
      "</a>" +
      '<button class="burger" aria-label="Abrir menú" aria-expanded="false">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      "</button>" +
      '<ul class="menu">' + items + "</ul>" +
    "</div>";
  document.body.prepend(header);

  var boton = header.querySelector(".burger");
  var menu = header.querySelector(".menu");
  boton.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
  });
  menu.addEventListener("click", function () { menu.classList.remove("abierto"); });

  var footer = document.createElement("footer");
  footer.innerHTML = 'Hecho con 💜 por y para las Señoras del Bangtan <span class="sym">⟭⟬</span> · Borahae';
  document.body.append(footer);
})();
