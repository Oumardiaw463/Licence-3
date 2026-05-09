

// Variable globale contenant le solde du compte
var soldeCompte = 10000;


// FONCTION PRINCIPALE : affiche le menu des services

function menu() {
  var choix = prompt(
    "=== MENU PRINCIPAL ===\n\n" +
    "1 - Consulter le solde\n" +
    "2 - Transfert d'argent\n" +
    "3 - Paiement de facture\n" +
    "4 - Recharge\n" +
    "5 - Quitter\n\n" +
    "Entrez le numéro du service souhaité :"
  );

  if (choix === null) {
    // L'utilisateur a annulé
    return;
  }

  choix = choix.trim();

  switch (choix) {
    case "1":
      afficherSolde();
      break;
    case "2":
      transfertArgent();
      break;
    case "3":
      paiementFacture();
      break;
    case "4":
      recharge();
      break;
    case "5":
      alert("Merci d'avoir utilisé SenPay. À bientôt !");
      break;
    default:
      alert("Choix invalide. Veuillez entrer un numéro entre 1 et 5.");
      menu(); // Retour au menu
  }
}


// FONCTION 1 : affiche le solde du compte

function afficherSolde() {
  var continuer = confirm(
    "💰 SOLDE DE VOTRE COMPTE\n\n" +
    "Solde disponible : " + soldeCompte.toLocaleString("fr-FR") + " FCFA\n\n" +
    "Cliquez sur OK pour retourner au menu\n" +
    "Cliquez sur Annuler pour quitter"
  );

  if (continuer) {
    menu(); // Retour au menu
  }
  // Si Annuler → on quitte simplement (rien ne se passe)
}

// FONCTION 2 : effectuer un transfert d'argent

function transfertArgent() {
  var numero = prompt("📤 TRANSFERT D'ARGENT\n\nEntrez le numéro de téléphone du destinataire :");

  if (numero === null) {
    menu();
    return;
  }

  if (numero.trim() === "") {
    alert("Numéro invalide !");
    menu();
    return;
  }

  var montant = prompt("Entrez le montant à envoyer (FCFA) :");

  if (montant === null) {
    menu();
    return;
  }

  montant = parseFloat(montant);

  if (isNaN(montant) || montant <= 0) {
    alert("Montant invalide !");
    menu();
    return;
  }

  if (montant > soldeCompte) {
    alert("❌ Solde insuffisant !\n\nSolde disponible : " + soldeCompte.toLocaleString("fr-FR") + " FCFA");
    menu();
    return;
  }

  var confirmation = confirm(
    "📤 CONFIRMATION DE TRANSFERT\n\n" +
    "Destinataire : " + numero + "\n" +
    "Montant : " + montant.toLocaleString("fr-FR") + " FCFA\n\n" +
    "Confirmer le transfert ?"
  );

  if (confirmation) {
    soldeCompte -= montant;
    var continuer = confirm(
      "✅ TRANSFERT EFFECTUÉ !\n\n" +
      numero + " a bien reçu " + montant.toLocaleString("fr-FR") + " FCFA\n" +
      "Nouveau solde : " + soldeCompte.toLocaleString("fr-FR") + " FCFA\n\n" +
      "OK → Retour au menu | Annuler → Quitter"
    );
    if (continuer) menu();
  } else {
    menu();
  }
}


// FONCTION 3 : paiement de facture

function paiementFacture() {
  var facture = prompt(
    "🧾 PAIEMENT DE FACTURE\n\n" +
    "1 - Électricité (SENELEC)\n" +
    "2 - Eau (SDE)\n" +
    "3 - Internet\n\n" +
    "Choisissez le type de facture :"
  );

  if (facture === null) {
    menu();
    return;
  }

  var services = { "1": "SENELEC", "2": "SDE", "3": "Internet" };
  var nomService = services[facture];

  if (!nomService) {
    alert("Choix invalide !");
    menu();
    return;
  }

  var montant = prompt("Montant à payer pour " + nomService + " (FCFA) :");

  if (montant === null) {
    menu();
    return;
  }

  montant = parseFloat(montant);

  if (isNaN(montant) || montant <= 0) {
    alert("Montant invalide !");
    menu();
    return;
  }

  if (montant > soldeCompte) {
    alert("❌ Solde insuffisant !\n\nSolde disponible : " + soldeCompte.toLocaleString("fr-FR") + " FCFA");
    menu();
    return;
  }

  soldeCompte -= montant;
  var continuer = confirm(
    "✅ PAIEMENT EFFECTUÉ !\n\n" +
    "Facture " + nomService + " : " + montant.toLocaleString("fr-FR") + " FCFA payés\n" +
    "Nouveau solde : " + soldeCompte.toLocaleString("fr-FR") + " FCFA\n\n" +
    "OK → Retour au menu | Annuler → Quitter"
  );

  if (continuer) menu();
}


// FONCTION 4 : recharge de crédit

function recharge() {
  var montant = prompt("📱 RECHARGE\n\nEntrez le montant à recharger (FCFA) :");

  if (montant === null) {
    menu();
    return;
  }

  montant = parseFloat(montant);

  if (isNaN(montant) || montant <= 0) {
    alert("Montant invalide !");
    menu();
    return;
  }

  if (montant > soldeCompte) {
    alert("❌ Solde insuffisant !\n\nSolde disponible : " + soldeCompte.toLocaleString("fr-FR") + " FCFA");
    menu();
    return;
  }

  soldeCompte -= montant;
  var continuer = confirm(
    "✅ RECHARGE EFFECTUÉE !\n\n" +
    "Montant rechargé : " + montant.toLocaleString("fr-FR") + " FCFA\n" +
    "Nouveau solde : " + soldeCompte.toLocaleString("fr-FR") + " FCFA\n\n" +
    "OK → Retour au menu | Annuler → Quitter"
  );

  if (continuer) menu();
}
