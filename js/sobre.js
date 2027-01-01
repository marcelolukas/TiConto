// Os rabiscos já aparecem sem JavaScript. A animação só acontece na abertura.
const rabiscos = document.querySelector(".rabiscos");
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  rabiscos.animate(
    [{ transform: "scale(0.9)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
    { duration: 550, easing: "ease-out" }
  );
}
