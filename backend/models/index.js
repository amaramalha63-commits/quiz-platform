
const sequelize = require("../config/database");

const Tentative = require("./Tentative");
const Reponse = require("./Reponse");

// Une tentative possède plusieurs réponses
Tentative.hasMany(Reponse, {
    foreignKey: "tentativeId",
    as: "reponses",
    onDelete: "CASCADE"
});

// Une réponse appartient à une tentative
Reponse.belongsTo(Tentative, {
    foreignKey: "tentativeId",
    as: "tentative"
});

module.exports = {
    sequelize,
    Tentative,
    Reponse
};

