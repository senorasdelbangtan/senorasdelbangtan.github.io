/* Avisos al celular (notificaciones push con OneSignal).
   Nunca pide permiso solo: únicamente cuando la Señora toca "Activar avisos" en Mi perfil.
   Cada celular queda ligado a su número de Señora (SdB-0001…) para mandarle avisos personales. */
(function () {
  var APP_ID = "77c3b4d3-39bc-4266-8e02-7126c25289c9";
  window.OneSignalDeferred = window.OneSignalDeferred || [];

  var s = document.createElement("script");
  s.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
  s.defer = true;
  document.head.appendChild(s);

  function numero() {
    try {
      var t = localStorage.getItem("sdb_senora") || "";
      var m = /^(SdB-\d+)\./.exec(t);
      return m ? m[1] : "";
    } catch (e) { return ""; }
  }

  var listo = new Promise(function (res) {
    OneSignalDeferred.push(async function (OneSignal) {
      try {
        await OneSignal.init({
          appId: APP_ID,
          safari_web_id: "web.onesignal.auto.1f4dfa09-73a7-4180-b8dc-d98896f4fb85",
          serviceWorkerPath: "sw.js",
          serviceWorkerParam: { scope: "/" }
        });
        var n = numero();
        if (n) { try { await OneSignal.login(n); } catch (e) {} }
        OneSignal.Notifications.addEventListener("permissionChange", function () {
          window.dispatchEvent(new Event("sdb-push"));
        });
        OneSignal.User.PushSubscription.addEventListener("change", function () {
          window.dispatchEvent(new Event("sdb-push"));
        });
      } catch (e) {}
      res(OneSignal);
      setTimeout(function () { window.dispatchEvent(new Event("sdb-push")); }, 0);
    });
  });

  window.sdbPush = {
    // "si" = activados, "no" = los bloqueó en el celular, "falta" = todavía no, "nada" = este navegador no puede
    estado: function () {
      return listo.then(function (O) {
        try {
          if (!O.Notifications.isPushSupported()) return "nada";
          if (O.User.PushSubscription.optedIn) return "si";
          if (O.Notifications.permissionNative === "denied") return "no";
          return "falta";
        } catch (e) { return "nada"; }
      });
    },
    activar: function () {
      return listo.then(async function (O) {
        try {
          var n = numero();
          if (n) { try { await O.login(n); } catch (e) {} }
          if (O.Notifications.permission) await O.User.PushSubscription.optIn();
          else await O.Notifications.requestPermission();
        } catch (e) {}
        return window.sdbPush.estado();
      });
    },
    apagar: function () {
      return listo.then(async function (O) {
        try { await O.User.PushSubscription.optOut(); } catch (e) {}
        return window.sdbPush.estado();
      });
    },
    salir: function () {
      return listo.then(function (O) { try { return O.logout(); } catch (e) {} });
    }
  };
})();
