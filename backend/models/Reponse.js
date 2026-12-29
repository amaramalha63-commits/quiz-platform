
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Reponse = sequelize.define("Reponse", {
    tentativeId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    questionId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    choixIds: {
        type: DataTypes.JSON,
        allowNull: true
    },

    texte: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    pointsObtenus: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },

    ajusteeManuellement: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }

}, {
    tableName: "reponses",
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ["tentativeId", "questionId"]
        }
    ]
});

module.exports = Reponse;

