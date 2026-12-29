
function normaliserTexte(texte) {
    return String(texte || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/\s+/g, " ");
}

function corrigerReponse(question, reponse, points) {
    const choix = question.choix || [];
    const choixCoches = reponse.choixIds || [];

    const bonnesReponses = choix.filter(
        choix => choix.estCorrect
    );

    switch (question.type) {

        // QCM à réponse unique
        case "qcm_unique": {
            const bonneReponse = bonnesReponses[0];

            if (
                bonneReponse &&
                choixCoches.length === 1 &&
                choixCoches[0] === bonneReponse.id
            ) {
                return points;
            }

            return 0;
        }

        // Vrai ou faux
        case "vrai_faux": {
            const bonneReponse = bonnesReponses[0];

            if (
                bonneReponse &&
                choixCoches.length === 1 &&
                choixCoches[0] === bonneReponse.id
            ) {
                return points;
            }

            return 0;
        }

        // QCM à réponses multiples
        case "qcm_multiple": {
            const nombreBonnes = bonnesReponses.length;

            if (nombreBonnes === 0) return 0;

            const bonnesCochees = bonnesReponses.filter(
                choix => choixCoches.includes(choix.id)
            ).length;

            const mauvaisesCochees = choixCoches.filter(
                id => !bonnesReponses.some(
                    choix => choix.id === id
                )
            ).length;

            const resultat = Math.max(
                0,
                (bonnesCochees - mauvaisesCochees) / nombreBonnes
            );

            return points * resultat;
        }

        // Réponse courte
        case "reponse_courte": {
            const saisie = normaliserTexte(reponse.texte);

            const reponsesAcceptees =
                question.reponsesAcceptees || [];

            const correcte = reponsesAcceptees.some(
                texte => normaliserTexte(texte) === saisie
            );

            return correcte ? points : 0;
        }

        default:
            throw new Error("Type de question inconnu");
    }
}

// Calcul de la note sur 20
function calculerNote20(score, total) {
    if (total <= 0) return 0;

    const note = (score / total) * 20;

    return Math.round(note * 4) / 4;
}

module.exports = {
    corrigerReponse,
    calculerNote20
};

