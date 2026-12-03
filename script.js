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