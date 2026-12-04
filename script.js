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
 
  modeLumiere.addEventListener("click", function() {
 })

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