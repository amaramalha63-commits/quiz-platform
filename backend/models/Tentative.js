
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Tentative = sequelize.define("Tentative", {
    examenId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    etudiantId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    numero: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    debut: {
        type: DataTypes.DATE,
        allowNull: false
    },

    finPrevue: {
        type: DataTypes.DATE,
        allowNull: false
    },

    soumiseLe: {
        type: DataTypes.DATE,
        allowNull: true
    },

    ordreQuestions: {
        type: DataTypes.JSON,
        allowNull: true
    },

    score: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },

    note20: {
        type: DataTypes.FLOAT,
        allowNull: true
    },

    statut: {
        type: DataTypes.ENUM("en_cours", "soumise", "expiree"),
        defaultValue: "en_cours"
    }

}, {
    tableName: "tentatives",
    timestamps: true
});

module.exports = Tentative;

