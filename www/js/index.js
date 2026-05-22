// attendre le chargement complet de la page
document.addEventListener("DOMContentLoaded", function () {

    const bouton = document.getElementById("btnCalcul");

    bouton.addEventListener("click", calculerIMC);

});

function calculerIMC() {

    const taille = parseFloat(document.getElementById("taille").value);
    const poids = parseFloat(document.getElementById("poids").value);

    const resultat = document.getElementById("resultat");

    // vérification
    if (isNaN(taille) || isNaN(poids)) {

        resultat.innerHTML = `
            <p style="color:red;">
                Veuillez entrer une taille et un poids valides.
            </p>
        `;

        return;
    }

    // conversion cm -> m
    const tailleMetre = taille / 100;

    // calcul IMC
    const imc = poids / (tailleMetre * tailleMetre);

    let interpretation = "";

    if (imc < 18.5) {
        interpretation = "Insuffisance pondérale";
    }
    else if (imc < 25) {
        interpretation = "Poids normal";
    }
    else if (imc < 30) {
        interpretation = "Surpoids";
    }
    else {
        interpretation = "Obésité";
    }

    // affichage
    resultat.innerHTML = `
        <h2>Résultat</h2>
        <p>Votre IMC est :</p>
        <h3>${imc.toFixed(2)}</h3>
        <p>${interpretation}</p>
    `;
}