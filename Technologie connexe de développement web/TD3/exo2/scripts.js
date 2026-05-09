

// ------------------------------------------------------------
// QUESTION 1 : Données JSON donneesSenMoney
// Chaque numéro (tel1..tel5) contient : Numero, Solde, Code
// + une propriété "transactions" avec le tableau des opérations
// ------------------------------------------------------------
var donneesSenMoney = {

  tel1: {
    Numero: "77 100 00 01",
    Solde: 50000,
    Code: "1234"
  },

  tel2: {
    Numero: "77 100 00 02",
    Solde: 30000,
    Code: "2222"
  },

  tel3: {
    Numero: "78 100 00 03",
    Solde: 75000,
    Code: "3333"
  },

  tel4: {
    Numero: "76 100 00 04",
    Solde: 15000,
    Code: "4444"
  },

  tel5: {
    Numero: "70 100 00 05",
    Solde: 120000,
    Code: "5555"
  },

  // ------------------------------------------------------------
  // QUESTION 4 : tableau des transactions dans donneesSenMoney
  // Chaque objet : Nom, Numero, Montant, Date
  // ------------------------------------------------------------
  transactions: [
    {
      Nom: "Transfert reçu",
      Numero: "77 100 00 01",
      Montant: 10000,
      Date: "2025-01-10"
    },
    {
      Nom: "Paiement facture",
      Numero: "77 100 00 02",
      Montant: -5000,
      Date: "2025-01-12"
    },
    {
      Nom: "Recharge téléphone",
      Numero: "78 100 00 03",
      Montant: -2000,
      Date: "2025-01-15"
    },
    {
      Nom: "Transfert envoyé",
      Numero: "76 100 00 04",
      Montant: -8000,
      Date: "2025-01-18"
    },
    {
      Nom: "Transfert reçu",
      Numero: "70 100 00 05",
      Montant: 25000,
      Date: "2025-01-20"
    },
    {
      Nom: "Paiement SENELEC",
      Numero: "77 100 00 01",
      Montant: -15000,
      Date: "2025-01-22"
    }
  ]
};

// ------------------------------------------------------------
// Variable globale : clé du numéro connecté (ex: "tel1")
// ------------------------------------------------------------
var utilisateurConnecte = null;

// ============================================================
// INITIALISATION : remplir les listes déroulantes au chargement
// ============================================================
window.onload = function () {
  var selectLogin = document.getElementById("select-numero");
  var selectDest  = document.getElementById("dest-numero");

  // Parcourir les propriétés de donneesSenMoney (hors transactions)
  for (var cle in donneesSenMoney) {
    if (cle === "transactions") continue; // sauter le tableau

    var num = donneesSenMoney[cle].Numero;

    // Ajouter dans le select de la page login
    var opt1 = document.createElement("option");
    opt1.value = cle;
    opt1.textContent = num;
    selectLogin.appendChild(opt1);

    // Ajouter dans le select du transfert
    var opt2 = document.createElement("option");
    opt2.value = cle;
    opt2.textContent = num;
    selectDest.appendChild(opt2);
  }
};

// ============================================================
// NAVIGATION : afficher / masquer les pages
// ============================================================
function afficherPage(id) {
  var pages = document.querySelectorAll(".page");
  pages.forEach(function (p) { p.classList.remove("active"); });
  document.getElementById(id).classList.add("active");
}

// ============================================================
// QUESTION 2 : Connexion avec sélection du numéro + code
// ============================================================
function seConnecter() {
  var cleChoisie = document.getElementById("select-numero").value;
  var codeEntré  = document.getElementById("input-code").value.trim();
  var msgEl      = document.getElementById("msg-login");

  // Vérifications
  if (!cleChoisie) {
    msgEl.textContent = "Veuillez sélectionner un numéro de téléphone.";
    return;
  }

  if (codeEntré === "") {
    msgEl.textContent = "Veuillez entrer votre code de sécurité.";
    return;
  }

  var compte = donneesSenMoney[cleChoisie];

  if (codeEntré !== compte.Code) {
    msgEl.textContent = "❌ Code de sécurité incorrect. Réessayez.";
    document.getElementById("input-code").value = "";
    return;
  }

  // Connexion réussie
  msgEl.textContent = "";
  utilisateurConnecte = cleChoisie;

  // Mettre à jour le select destinataire (exclure l'utilisateur connecté)
  var selectDest = document.getElementById("dest-numero");
  for (var i = 0; i < selectDest.options.length; i++) {
    if (selectDest.options[i].value === cleChoisie) {
      selectDest.options[i].disabled = true;
    } else {
      selectDest.options[i].disabled = false;
    }
  }

  afficherMenu();
}

// ============================================================
// MENU : rafraîchir et afficher
// ============================================================
function afficherMenu() {
  var compte = donneesSenMoney[utilisateurConnecte];
  document.getElementById("menu-numero").textContent = compte.Numero;
  document.getElementById("menu-solde").textContent =
    "Solde : " + compte.Solde.toLocaleString("fr-FR") + " FCFA";

  // Réinitialiser les messages des autres pages
  document.getElementById("msg-transfert").textContent = "";
  document.getElementById("input-code").value = "";

  afficherPage("page-menu");
}

// ============================================================
// AFFICHER LE SOLDE (depuis le menu)
// ============================================================
function afficherSolde() {
  var compte = donneesSenMoney[utilisateurConnecte];
  alert(
    "💰 SOLDE DE VOTRE COMPTE\n\n" +
    "Numéro : " + compte.Numero + "\n" +
    "Solde disponible : " + compte.Solde.toLocaleString("fr-FR") + " FCFA"
  );
}

// ============================================================
// QUESTION 3 : Transfert d'argent entre numéros
// ============================================================
function afficherPageTransfert() {
  document.getElementById("montant-transfert").value = "";
  document.getElementById("dest-numero").value = "";
  document.getElementById("msg-transfert").textContent = "";
  afficherPage("page-transfert");
}

function effectuerTransfert() {
  var cleDest  = document.getElementById("dest-numero").value;
  var montant  = parseFloat(document.getElementById("montant-transfert").value);
  var msgEl    = document.getElementById("msg-transfert");

  var expediteur  = donneesSenMoney[utilisateurConnecte];

  // Validations
  if (!cleDest) {
    msgEl.textContent = "Veuillez choisir un destinataire.";
    msgEl.className   = "msg-error";
    return;
  }

  if (isNaN(montant) || montant <= 0) {
    msgEl.textContent = "Veuillez entrer un montant valide.";
    msgEl.className   = "msg-error";
    return;
  }

  if (montant > expediteur.Solde) {
    msgEl.textContent = "❌ Solde insuffisant ! Solde actuel : " +
      expediteur.Solde.toLocaleString("fr-FR") + " FCFA";
    msgEl.className = "msg-error";
    return;
  }

  var destinataire = donneesSenMoney[cleDest];

  // Effectuer le transfert
  expediteur.Solde  -= montant;
  destinataire.Solde += montant;

  // Enregistrer les deux transactions dans l'historique
  var dateAujourdhui = new Date().toISOString().split("T")[0];

  donneesSenMoney.transactions.push({
    Nom:     "Transfert envoyé → " + destinataire.Numero,
    Numero:  expediteur.Numero,
    Montant: -montant,
    Date:    dateAujourdhui
  });

  donneesSenMoney.transactions.push({
    Nom:     "Transfert reçu ← " + expediteur.Numero,
    Numero:  destinataire.Numero,
    Montant: montant,
    Date:    dateAujourdhui
  });

  // Mettre à jour le solde affiché dans le menu
  document.getElementById("menu-solde").textContent =
    "Solde : " + expediteur.Solde.toLocaleString("fr-FR") + " FCFA";

  msgEl.textContent = "✅ " + montant.toLocaleString("fr-FR") +
    " FCFA envoyés à " + destinataire.Numero +
    " ! Nouveau solde : " + expediteur.Solde.toLocaleString("fr-FR") + " FCFA";
  msgEl.className = "msg-success";

  // Vider le formulaire
  document.getElementById("montant-transfert").value = "";
  document.getElementById("dest-numero").value = "";
}

// ============================================================
// QUESTION 5 : Afficher l'historique des transactions
// ============================================================
function afficherHistorique() {
  var compteConnecte = donneesSenMoney[utilisateurConnecte];
  var numeroConnecte = compteConnecte.Numero;

  var conteneur = document.getElementById("liste-transactions");
  conteneur.innerHTML = ""; // Vider avant d'afficher

  // Filtrer les transactions pour le numéro connecté
  var mesTransactions = donneesSenMoney.transactions.filter(function (t) {
    return t.Numero === numeroConnecte;
  });

  if (mesTransactions.length === 0) {
    conteneur.innerHTML = "<p class='vide'>Aucune transaction trouvée.</p>";
    afficherPage("page-historique");
    return;
  }

  // Construire les cartes de transaction
  mesTransactions.forEach(function (t) {
    var card = document.createElement("div");
    card.className = "transaction-card " + (t.Montant >= 0 ? "credit" : "debit");

    var signe   = t.Montant >= 0 ? "+" : "";
    var icone   = t.Montant >= 0 ? "📥" : "📤";

    card.innerHTML =
      "<div class='t-left'>" +
        "<span class='t-icon'>" + icone + "</span>" +
        "<div>" +
          "<p class='t-nom'>" + t.Nom + "</p>" +
          "<p class='t-date'>" + t.Date + "</p>" +
        "</div>" +
      "</div>" +
      "<p class='t-montant'>" + signe + t.Montant.toLocaleString("fr-FR") + " FCFA</p>";

    conteneur.appendChild(card);
  });

  afficherPage("page-historique");
}

// ============================================================
// DÉCONNEXION
// ============================================================
function seDeconnecter() {
  utilisateurConnecte = null;
  document.getElementById("select-numero").value = "";
  document.getElementById("msg-login").textContent = "";
  afficherPage("page-login");
}
