
const { Tentative, Reponse } = require("../models");

// Créer une nouvelle tentative d'examen
exports.commencerTentative = async (req, res) => {
    try {
        const examenId = req.params.id;
        const etudiantId = req.user.id;

        const debut = new Date();

        // Récupérer les informations de l'examen
        const examen = await require("../models/Examen").findByPk(examenId);

        if (!examen) {
            return res.status(404).json({
                message: "Examen introuvable"
            });
        }

        const finPrevue = new Date(
            debut.getTime() + examen.duree * 60000
        );

        const tentative = await Tentative.create({
            examenId,
            etudiantId,
            numero: 1,
            debut,
            finPrevue,
            statut: "en_cours"
        });

        return res.status(201).json({
            message: "Tentative créée avec succès",
            tentative
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Erreur lors du démarrage de l'examen"
        });
    }
};



// Récupérer une tentative et ses réponses
exports.obtenirTentative = async (req, res) => {
    try {
        const tentative = await Tentative.findByPk(req.params.id, {
            include: [
                {
                    model: Reponse,
                    as: "reponses"
                }
            ]
        });

        if (!tentative) {
            return res.status(404).json({
                message: "Tentative introuvable"
            });
        }

        if (tentative.etudiantId !== req.user.id) {
            return res.status(403).json({
                message: "Accès interdit"
            });
        }

        const maintenant = new Date();

        const secondesRestantes = Math.max(
            0,
            Math.floor(
                (new Date(tentative.finPrevue) - maintenant) / 1000
            )
        );

        return res.status(200).json({
            tentative,
            secondesRestantes
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Erreur lors de la récupération de la tentative"
        });
    }
};


// Enregistrer une réponse à une question
exports.enregistrerReponse = async (req, res) => {
    try {
        const { id, questionId } = req.params;
        const { choixIds, texte } = req.body;

        const tentative = await Tentative.findByPk(id);

        if (!tentative) {
            return res.status(404).json({
                message: "Tentative introuvable"
            });
        }

        if (tentative.etudiantId !== req.user.id) {
            return res.status(403).json({
                message: "Accès interdit"
            });
        }

        if (tentative.statut !== "en_cours") {
            return res.status(409).json({
                message: "Cette tentative n'est plus active"
            });
        }

        if (new Date() > new Date(tentative.finPrevue)) {
            return res.status(409).json({
                message: "Le temps de l'examen est terminé"
            });
        }

        const [reponse, created] = await Reponse.findOrCreate({
            where: {
                tentativeId: id,
                questionId
            },
            defaults: {
                choixIds: choixIds || [],
                texte: texte || null
            }
        });

        if (!created) {
            await reponse.update({
                choixIds: choixIds || [],
                texte: texte || null
            });
        }

        return res.status(200).json({
            message: "Réponse enregistrée avec succès",
            reponse
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Erreur lors de l'enregistrement de la réponse"
        });
    }

};

const { corrigerReponse, calculerNote20 } = require("../services/correction");

// Soumettre et corriger un examen
exports.soumettreTentative = async (req, res) => {
    try {
        const tentative = await Tentative.findByPk(req.params.id);

        if (!tentative) {
            return res.status(404).json({
                message: "Tentative introuvable"
            });
        }

        if (tentative.etudiantId !== req.user.id) {
            return res.status(403).json({
                message: "Accès interdit"
            });
        }

        if (tentative.statut !== "en_cours") {
            return res.status(409).json({
                message: "Examen déjà soumis"
            });
        }

        const maintenant = new Date();

        if (
            maintenant.getTime() >
            new Date(tentative.finPrevue).getTime() + 30000
        ) {
            tentative.statut = "expiree";
            await tentative.save();

            return res.status(409).json({
                message: "Délai de soumission dépassé"
            });
        }

        const reponses = await Reponse.findAll({
            where: { tentativeId: tentative.id }
        });

        let score = 0;
        let total = 0;

        for (const reponse of reponses) {
            // La récupération des questions sera reliée
            // au modèle Question de votre groupe.
        }

        const note20 = calculerNote20(score, total);

        tentative.score = score;
        tentative.note20 = note20;
        tentative.soumiseLe = maintenant;
        tentative.statut = "soumise";

        await tentative.save();

        return res.status(200).json({
            message: "Examen soumis avec succès",
            score,
            note20
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Erreur lors de la soumission de l'examen"
        });
    }
};

