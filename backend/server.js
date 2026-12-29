
const express = require("express");
require("dotenv").config();

const sequelize = require("./config/database");

const app = express();

app.use(express.json());
const tentativeRoutes = require("./routes/tentativeRoutes");

app.use("/api", tentativeRoutes);

app.get("/", (req, res) => {
    res.send("Quiz Platform Backend fonctionne !");
});

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log("Connexion à MySQL réussie !");

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur le port ${PORT}`);
        });
    } catch (error) {
        console.error("Erreur de connexion à MySQL :", error.message);
    }
}

startServer();

