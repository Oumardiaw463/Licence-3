let etudiants = [];

// Charger les données
function charger() {
    let data = localStorage.getItem("etudiants");
    if (data) {
        etudiants = JSON.parse(data);
    }
    afficher();
}

// Sauvegarder
function sauvegarder() {
    localStorage.setItem("etudiants", JSON.stringify(etudiants));
}

// 1. Ajouter étudiant
function ajouterEtudiant() {
    let nom = document.getElementById("nom").value;

    let etudiant = {
        id: Date.now(),
        nom: nom,
        notes: []
    };

    etudiants.push(etudiant);
    sauvegarder();
    afficher();
}

// 2. Supprimer étudiant
function supprimerEtudiant(id) {
    etudiants = etudiants.filter(e => e.id !== id);
    sauvegarder();
    afficher();
}

// 3. Liste étudiants
function afficher() {
    let liste = document.getElementById("liste");
    liste.innerHTML = "";

    etudiants.forEach(e => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${e.nom}
            <button onclick="supprimerEtudiant(${e.id})">Supprimer</button>
            <button onclick="ajouterNote(${e.id})">Ajouter note</button>
            <button onclick="voirNotes(${e.id})">Voir notes</button>
        `;
        liste.appendChild(li);
    });
}

// 4. Ajouter note
function ajouterNote(id) {
    let note = prompt("Entrer la note :");

    let etudiant = etudiants.find(e => e.id === id);
    etudiant.notes.push(Number(note));

    sauvegarder();
}

// 5. Supprimer note
function supprimerNote(id, index) {
    let etudiant = etudiants.find(e => e.id === id);
    etudiant.notes.splice(index, 1);

    sauvegarder();
}

// 6 & 7. Liste des notes
function voirNotes(id) {
    let etudiant = etudiants.find(e => e.id === id);

    let notes = etudiant.notes.map((n, i) => 
        `${n} <button onclick="supprimerNote(${id}, ${i})">X</button>`
    ).join("<br>");

    alert("Notes de " + etudiant.nom + ":\n" + etudiant.notes.join(", "));
}

// 8. Moyenne d’un étudiant
function moyenne(etudiant) {
    if (etudiant.notes.length === 0) return 0;

    let somme = etudiant.notes.reduce((a, b) => a + b, 0);
    return (somme / etudiant.notes.length).toFixed(2);
}

// 9. Moyenne + affichage
function afficherMoyennes() {
    etudiants.forEach(e => {
        console.log(e.nom + " : " + moyenne(e));
    });
}

// 10. Classement
function classement() {
    let tri = [...etudiants].sort((a, b) => moyenne(b) - moyenne(a));

    console.log("Classement :");
    tri.forEach((e, i) => {
        console.log((i+1) + ". " + e.nom + " - " + moyenne(e));
    });
}

// Charger au démarrage
charger();

// Navigation entre sections
function showSection(section) {
    document.getElementById("home").style.display = "none";
    document.getElementById("ajouter").style.display = "none";
    document.getElementById("liste").style.display = "none";
    document.getElementById("classement").style.display = "none";

    document.getElementById(section).style.display = "block";

    if (section === "liste") afficher();
    if (section === "classement") afficherClassement();
}

function afficher() {
    let liste = document.getElementById("listeEtudiants");
    liste.innerHTML = "";

    etudiants.forEach(e => {
        let li = document.createElement("li");
        li.className = "list-group-item";

        li.innerHTML = `
            <b>${e.nom}</b>
            <br>
            Moyenne: ${moyenne(e)}
            <br>
            <button class="btn btn-sm btn-danger" onclick="supprimerEtudiant(${e.id})">Supprimer</button>
            <button class="btn btn-sm btn-success" onclick="ajouterNote(${e.id})">+ Note</button>
            <button class="btn btn-sm btn-info" onclick="voirNotes(${e.id})">Voir</button>
        `;

        liste.appendChild(li);
    });
}

function afficherClassement() {
    let liste = document.getElementById("classementListe");
    liste.innerHTML = "";

    let tri = [...etudiants].sort((a, b) => moyenne(b) - moyenne(a));

    tri.forEach((e, i) => {
        let li = document.createElement("li");
        li.className = "list-group-item";

        li.innerHTML = `
            ${i + 1}. ${e.nom} - Moyenne: ${moyenne(e)}
        `;

        liste.appendChild(li);
    });
}