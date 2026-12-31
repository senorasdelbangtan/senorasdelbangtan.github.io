/* SITIO OCULTO mientras las admins lo aprueban. Para mostrarlo a todas: borra este bloque (hasta "FIN SITIO OCULTO"). */
(function () {
  var H = "9b233ba2496a928b0fce293cad73d6745186ba1a10c053cbbb62d4a661fc3b79";
  try { if (localStorage.getItem("sdb_pase") === H) return; } catch (e) {}
  document.documentElement.style.overflow = "hidden";
  var g = document.createElement("div");
  g.id = "sdbOculto";
  g.innerHTML = '<style>#sdbOculto{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:linear-gradient(160deg,#FCEBFF,#EEE4FF 55%,#E4DAFF);font-family:Manrope,system-ui,sans-serif;padding:20px}' +
    '#sdbOculto .t{background:#fff;border-radius:30px;box-shadow:0 24px 60px -24px #4A2A86AA;padding:26px 30px 28px;max-width:420px;width:100%;text-align:center}' +
    '#sdbOculto img{height:170px;width:auto}#sdbOculto h1{margin:8px 0 6px;font-size:34px;color:#4A2A86}#sdbOculto h1 span{font-family:"Gochi Hand",cursive;font-weight:400;color:#C2338A}' +
    '#sdbOculto p{margin:0 0 18px;color:#6B5A86;font-weight:600;line-height:1.45}' +
    '#sdbOculto form{display:flex;gap:8px}#sdbOculto input{flex:1;min-width:0;height:44px;border-radius:99px;border:2px solid #E2D2FF;padding:0 16px;font:600 15px Manrope,sans-serif}' +
    '#sdbOculto button{height:44px;border:0;border-radius:99px;padding:0 18px;font:800 15px Manrope,sans-serif;color:#fff;background:linear-gradient(135deg,#7B4BE8,#C24FB0);cursor:pointer}' +
    '#sdbOculto small{display:block;min-height:1.2em;margin-top:8px;color:#C2338A;font-weight:700}</style>' +
    '<div class="t"><img src="/assets/mascota/saludando.webp" alt="" width="215" height="400">' +
    '<h1>Muy <span>pronto</span> 💜</h1>' +
    '<p>El sitio de las Señoras del Bangtan ⟭⟬ todavía se está preparando. ¡Ya casi!</p>' +
    '<form><input type="password" placeholder="Clave de admins" autocomplete="off"><button>Entrar</button></form><small></small></div>';
  document.body.appendChild(g);
  var f = g.querySelector("form"), i = g.querySelector("input"), m = g.querySelector("small");
  f.onsubmit = function (e) {
    e.preventDefault();
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(i.value.trim().toLowerCase())).then(function (b) {
      var h = Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join("");
      if (h === H) { try { localStorage.setItem("sdb_pase", H); } catch (e) {} location.reload(); }
      else { m.textContent = "Esa no es ♡"; i.value = ""; }
    });
  };
})();
/* FIN SITIO OCULTO */
/* Menú y pie del sitio. Para agregar o quitar páginas, edita la lista PAGINAS. */
(function () {
  var PAGINAS = [
    { nombre: "Inicio",      url: "/" },
    { nombre: "Actividades", url: "/actividades/" },
    { nombre: "Reglas",      url: "/reglas/" },
    { nombre: "Juegos",      url: "/juegos/" },
    { nombre: "Nuestro Rincón", url: "/senoras/", privada: true },
    { nombre: "Admins", url: "/admin/", admins: true }
  ];

  var aqui = location.pathname.replace(/index\.html$/, "");
  var items = PAGINAS.map(function (p) {
    var actual = !p.privada && p.url === aqui ? ' aria-current="page"' : "";
    var candado = p.privada ? ' <iconify-icon class="candado" icon="solar:lock-keyhole-minimalistic-bold-duotone" title="Solo para Señoras"></iconify-icon>' : "";
    if (p.admins) candado = ' <iconify-icon class="candado" icon="solar:shield-user-bold-duotone" title="Solo para admins"></iconify-icon>';
    return '<li' + (p.admins ? ' class="admins"' : "") + '><a href="' + p.url + '"' + actual + ">" + p.nombre + candado + "</a></li>";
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
  var dentro = false;
  try { var tk = localStorage.getItem("sdb_senora") || localStorage.getItem("sdb_admin") || ""; dentro = +tk.split(".")[1] > Date.now(); } catch (e) {}
  footer.innerHTML = '<span class="pie-sdb">Señoras del Bangtan <span class="sym">⟭⟬</span></span><span class="pie-miia">Hecho con 💜 por Miia</span><span style="display:block;margin-top:8px;font-size:12px;font-weight:700">' + (dentro ? '<a href="/ayuda/" style="color:#8a7aa8">Ayuda</a> · ' : '') + '<a href="/privacidad/" style="color:#8a7aa8">Aviso de privacidad</a></span>';
  document.body.append(footer);

  // ---------- App (webapp): ícono en el celular, abre rápido y en pantalla completa
  var esApp = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
  // Avisos al celular (solo piden permiso desde Mi perfil)
  if (!document.querySelector('script[src="/assets/push.js"]')) { var pj = document.createElement("script"); pj.src = "/assets/push.js"; pj.defer = true; document.head.append(pj); }

  // Si abren la app y ya entraron con su PIN, va directo a Nuestro Rincón
  if (esApp && aqui === "/" && /[?&]app=1/.test(location.search)) {
    var tk = ""; try { tk = localStorage.getItem("sdb_senora") || ""; } catch (e) {}
    if (Number(tk.split(".")[1] || 0) > Date.now()) location.replace("/senoras/");
  }

  // Tarjeta "Instala la app" (se pone donde haya un <div id="instalarApp">)
  var pedido = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); pedido = e;
    var b = document.getElementById("appInstalar"); if (b) b.style.display = "";
  });
  function tarjetaApp() {
    var cont = document.getElementById("instalarApp");
    if (!cont || esApp) return;
    // Si tocó "Ahora no", se le vuelve a ofrecer a las 24 horas
    try { if (Date.now() - Number(localStorage.getItem("sdb_app_visto") || 0) < 864e5) return; } catch (e) {}
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var pasos = {
      ios: "<li>Abre esta página en <b>Safari</b>.</li><li>Toca <b>Compartir</b> (el cuadrito con la flecha ⬆️).</li><li>Elige <b>“Agregar a inicio”</b>.</li><li>Toca <b>Agregar</b> y listo 💜</li>",
      android: "<li>Si aquí abajo aparece el botón <b>Instalar</b>, tócalo y listo.</li><li>Si no aparece, abre el menú de tu navegador: los puntitos <b>⋮</b>, las rayitas <b>☰</b> o tu foto de perfil.</li><li>Elige <b>“Instalar app”</b> o <b>“Agregar”</b> / <b>“Añadir a pantalla de inicio”</b> (según tu navegador, puede estar dentro de <b>“Agregar a…”</b> o <b>“Añadir a…”</b>).</li><li>Si no te aparece el ícono, revisa en los <b>Ajustes</b> del celular → <b>Aplicaciones</b> → tu navegador, que tenga permiso de <b>crear accesos directos en la pantalla de inicio</b>.</li><li>¡Listo! 💜</li>"
    };
    cont.innerHTML =
      '<div class="app-tarjeta"><div class="app-cab"><img class="app-masc" src="/assets/mascota/celular.webp" alt=""><div><b>Instala la app de Señoras del Bangtan</b>' +
      "<small>Tenla en tu pantalla de inicio y entra a Nuestro Rincón con un toque.</small></div></div>" +
      '<div class="app-tabs"><button data-so="ios">iPhone</button><button data-so="android">Android</button></div>' +
      '<ol class="app-pasos"></ol>' +
      '<div class="app-acc"><button class="btn btn-rosa" id="appInstalar" style="display:none">Instalar</button><button class="btn btn-claro" id="appListo">Ahora no</button></div></div>';
    function so(x) {
      cont.querySelectorAll("[data-so]").forEach(function (b) { b.classList.toggle("on", b.dataset.so === x); });
      cont.querySelector(".app-pasos").innerHTML = pasos[x];
    }
    cont.querySelectorAll("[data-so]").forEach(function (b) { b.onclick = function () { so(b.dataset.so); }; });
    so(ios ? "ios" : "android");
    if (pedido) document.getElementById("appInstalar").style.display = "";
    document.getElementById("appInstalar").onclick = function () {
      if (!pedido) return;
      pedido.prompt();
      pedido.userChoice.then(function () { pedido = null; cont.innerHTML = ""; });
    };
    document.getElementById("appListo").onclick = function () {
      try { localStorage.setItem("sdb_app_visto", String(Date.now())); } catch (e) {}
      cont.innerHTML = "";
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tarjetaApp); else tarjetaApp();

  // 💬 En el celular, los enlaces de WhatsApp abren la app directo (sin la página intermedia)
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="api.whatsapp.com/send"], a[href*="wa.me/"]');
    if (!a || !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    try {
      var u = new URL(a.href), tel = u.searchParams.get("phone") || u.pathname.replace(/\D/g, ""), txt = u.searchParams.get("text") || "";
      e.preventDefault();
      location.href = "whatsapp://send?phone=" + encodeURIComponent(tel) + (txt ? "&text=" + encodeURIComponent(txt) : "");
    } catch (er) {}
  }, true);
})();
