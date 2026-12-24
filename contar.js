// Avisa a GoatCounter de dos cosas:
// - app-instalada: alguien acaba de instalar la app (Android y Chrome; Apple no avisa de las instalaciones).
// - abierta-desde-icono: la app se ha abierto desde su icono (Android, iPad y iPhone), una vez por apertura.
// Los nombres llevan delante la dirección, como las visitas, porque la cuenta de GoatCounter es común a varias apps.
(function () {
  function contar(nombre, hecho) {
    var intentos = 0;
    (function probar() {
      var g = window.goatcounter;
      if (g && g.count) {
        g.count({ path: location.host + "/" + nombre, title: nombre, event: true });
        if (hecho) hecho();
      } else if (intentos++ < 20) {
        setTimeout(probar, 500); // espera a que cargue GoatCounter
      }
    })();
  }

  addEventListener("appinstalled", function () { contar("app-instalada"); });

  // En Android la app se abre en modo «fullscreen» (manifest.json).
  // En ordenador ese modo también sale con F11, así que ahí no se mira.
  function modo(m) { return matchMedia("(display-mode: " + m + ")").matches; }
  var desdeIcono = navigator.standalone === true || modo("standalone") || modo("minimal-ui") ||
    (/Android/i.test(navigator.userAgent) && modo("fullscreen"));

  // Se apunta al contarla, para no repetir al recargar o cambiar de página.
  var CLAVE = "icono-contado", contada = false;
  try { contada = sessionStorage.getItem(CLAVE) === "1"; } catch (e) {}
  if (desdeIcono && !contada) {
    contar("abierta-desde-icono", function () {
      try { sessionStorage.setItem(CLAVE, "1"); } catch (e) {}
    });
  }
})();
