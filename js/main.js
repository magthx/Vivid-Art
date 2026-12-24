const bars = document.getElementById("barras"),
  times = document.getElementById("equis");
function justdisplay() {
  let e = document.getElementById("make-menu");
  if ("none" === e.style.display || "" === e.style.display) {
    e.style.display = "block";
    let t = document.getElementById("three");
    (t.style.backgroundColor = "#bebebe"),
      (bars.style.display = "none"),
      (times.style.display = "flex");
  } else {
    e.style.display = "none";
    let l = document.getElementById("three");
    (l.style.backgroundColor = "#ecaf60"),
      (bars.style.display = "flex"),
      (times.style.display = "none");
  }
}
const contactoclick = document.getElementById("contacto-click");
contactoclick.addEventListener("click", (e) => {
  e.preventDefault();
  let t = document.getElementById("desplegar-contacto");
  "none" === t.style.display || "" === t.style.display
    ? (t.style.display = "block")
    : (t.style.display = "none");
});
const obtenerobjeto = document.getElementById("contacto-click");
obtenerobjeto.addEventListener("click", (e) => {
  e.preventDefault();
  let t = document.getElementById("change-or-show");
  if ("inline-block" === t.style.display || "" === t.style.display) {
    t.style.display = "none";
    let l = document.getElementById("show-or-change");
    l.style.display = "inline-block";
  } else {
    let n = document.getElementById("show-or-change");
    (t.style.display = "inline-block"), (n.style.display = "none");
  }
});
const tatto_obtain = document.getElementById("right-arrow-click");
tatto_obtain.addEventListener("click", (e) => {
  let t = document.getElementById("section1-image-content");
  if ("flex" === t.style.display || "" === t.style.display) {
    t.style.display = "none";
    let l = document.getElementById("section2-image-content");
    l.style.display = "flex";
  } else {
    let n = document.getElementById("section2-image-content");
    (n.style.display = "none"), (t.style.display = "flex");
  }
});
const obtener_left = document.getElementById("left-arrow-click");
function locate_window_not_gallery() {
  window.location.href = "gallery_session.html";
}
obtener_left.addEventListener("click", (e) => {
  let t = document.getElementById("section1-image-content");
  if ("flex" === t.style.display || "" === t.style.display) {
    t.style.display = "none";
    let l = document.getElementById("section2-image-content");
    l.style.display = "flex";
  } else {
    t.style.display = "flex";
    let n = document.getElementById("section2-image-content");
    n.style.display = "none";
  }
}),
  document.addEventListener("DOMContentLoaded", () => {
    let e = document.getElementById("oreja"),
      t = document.getElementById("cuerpo"),
      l = document.getElementById("boca"),
      n = document.getElementById("nariz"),
      s = document.getElementById("oreja-item-div"),
      a = document.getElementById("cuerpo-item-div"),
      o = document.getElementById("boca-item-div"),
      i = document.getElementById("nariz-item-div");
    e.addEventListener("click", (d) => {
      d.preventDefault(),
        (e.style.backgroundColor = "#ecaf60"),
        (s.style.display = "flex"),
        (t.style.backgroundColor = "transparent"),
        (a.style.display = "none"),
        (l.style.backgroundColor = "transparent"),
        (o.style.display = "none"),
        (n.style.backgroundColor = "transparent"),
        (i.style.display = "none");
    }),
      t.addEventListener("click", (d) => {
        d.preventDefault(),
          (t.style.backgroundColor = "#ecaf60"),
          (a.style.display = "flex"),
          (e.style.backgroundColor = "transparent"),
          (s.style.display = "none"),
          (l.style.backgroundColor = "transparent"),
          (o.style.display = "none"),
          (n.style.backgroundColor = "transparent"),
          (i.style.display = "none");
      }),
      l.addEventListener("click", (d) => {
        d.preventDefault(),
          (l.style.backgroundColor = "#ecaf60"),
          (o.style.display = "flex"),
          (e.style.backgroundColor = "transparent"),
          (s.style.display = "none"),
          (t.style.backgroundColor = "transparent"),
          (a.style.display = "none"),
          (n.style.backgroundColor = "transparent"),
          (i.style.display = "none");
      }),
      n.addEventListener("click", (d) => {
        d.preventDefault(),
          (n.style.backgroundColor = "#ecaf60"),
          (i.style.display = "flex"),
          (e.style.backgroundColor = "transparent"),
          (s.style.display = "none"),
          (t.style.backgroundColor = "transparent"),
          (a.style.display = "none"),
          (l.style.backgroundColor = "transparent"),
          (o.style.display = "none");
      });
  }),
  Swal.fire({
    icon: "info",
    title: "Aviso Importante",
    text: `Este sitio web ha sido creado como una demostración de
    las habilidades del desarrollador y su capacidad técnica. No se pretende, 
    de ninguna manera, hacer pasar este sitio por un proyecto real ni atribuirse 
    la identidad de ninguna persona o entidad. Todos los contenidos y diseños presentes
    son meramente ilustrativos y están destinados únicamente a fines demostrativos. 
    Agradecemos su comprensión y le invitamos a contactarnos para cualquier consulta 
    adicional.`,
  });
