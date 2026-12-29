
const assert = require("assert");

const {
    corrigerReponse,
    calculerNote20
} = require("../services/correction");

// Test 1 : QCM unique
const qcm = {
    type: "qcm_unique",
    choix: [
        { id: 1, estCorrect: true },
        { id: 2, estCorrect: false }
    ]
};

assert.strictEqual(
    corrigerReponse(qcm, { choixIds: [1] }, 2),
    2
);

// Test 2 : Vrai ou faux
const vf = {
    type: "vrai_faux",
    choix: [
        { id: 1, estCorrect: true },
        { id: 2, estCorrect: false }
    ]
};

assert.strictEqual(
    corrigerReponse(vf, { choixIds: [1] }, 1),
    1
);

// Test 3 : QCM multiple avec une mauvaise réponse
const multiple = {
    type: "qcm_multiple",
    choix: [
        { id: 1, estCorrect: true },
        { id: 2, estCorrect: true },
        { id: 3, estCorrect: false }
    ]
};

assert.strictEqual(
    corrigerReponse(multiple, { choixIds: [1, 2, 3] }, 4),
    2
);

// Test 4 : Réponse courte
const courte = {
    type: "reponse_courte",
    reponsesAcceptees: ["ecole reseau"]
};

assert.strictEqual(
    corrigerReponse(courte, { texte: "École Réseau" }, 3),
    3
);

// Test 5 : Note sur 20
assert.strictEqual(calculerNote20(7.13, 10), 14.25);

console.log("Tous les tests sont réussis !");

