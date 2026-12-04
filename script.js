/*--Boutton Zoom--*/
const boutonDiminuer = document.querySelector("#bouton-diminuer");
const boutonAgrandir = document.querySelector("#bouton-agrandir");


let niveauTaille = 0;
function appliquerTaille () {
    document.body.dataset.taille = niveauTaille;
}
boutonDiminuer.addEventListener("click", function () {
  niveauTaille = Math.max(-1, niveauTaille - 1);
  appliquerTaille();
});

boutonAgrandir.addEventListener("click", function  () {
 niveauTaille = Math.min(2, niveauTaille + 1);
 appliquerTaille();
});

/*--Boutton mode lumière la page--*/
const modeLumiere = document.querySelector("#modeLumiere");
 

if (localStorage.getItem("mode")==="sombre") {
  document.body.classList.add("mode-sombre");
  modeLumiere.textContent="clair"
}

modeLumiere.addEventListener("click", function () {
  document.body.classList.toggle("mode-sombre");


const estSombre = document.body.classList.contains("mode-sombre");
localStorage.setItem("mode", estSombre ? "sombre" : "clair");
modeLumiere.textContent=estSombre ? "clair" : "sombre"
})


/*--Animation sur toute les pages--*/
document.querySelectorAll("section h1, section article, section figure").forEach((el) => {
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) {
      el.animate([{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], 700);
      obs.connect();
    }
  }).observe(el);
});


