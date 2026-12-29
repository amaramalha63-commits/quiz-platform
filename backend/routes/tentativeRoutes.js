
const express = require("express");
const router = express.Router();

const tentativeController = require("../controllers/tentativeController");

// Commencer un examen
router.post(
    "/examens/:id/tentatives",
    tentativeController.commencerTentative
);

// Récupérer une tentative
router.get(
    "/tentatives/:id",
    tentativeController.obtenirTentative
);

// Enregistrer une réponse
router.put(
    "/tentatives/:id/reponses/:questionId",
    tentativeController.enregistrerReponse
);

// Soumettre un examen
router.post(
    "/tentatives/:id/soumission",
    tentativeController.soumettreTentative
);

module.exports = router;

