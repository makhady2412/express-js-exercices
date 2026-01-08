const express = require('express');
const app = express();

app.use(express.json());
let taches = [];

app.post('/taches', (req, res) => {
    const { nom, description, statut } = req.body;

    const nouvelleTache = {
        id: 1,
        nom: "Réviser Express",
        description: "Apprendre les routes",
        statut: "en cours"
    };

    taches.push(nouvelleTache);

    res.json({
        message: "Tâche ajoutée avec succès",
        tache: nouvelleTache
    });
});

app.get('/taches', (req, res) => {
    res.json(taches);
});

app.delete('/taches/:id', (req, res) => {
    const id = parseInt(req.params.id);

    taches = taches.filter(tache => tache.id !== id);

    res.json({
        message: "Tâche supprimée avec succès"
    });
});

app.put('/taches/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nom, description, statut } = req.body;

    const tache = taches.find(t => t.id === id);

    if (!tache) {
        return res.json({ message: "Tâche non trouvée" });
    }

    tache.nom = nom;
    tache.description = description;
    tache.statut = statut;

    res.json({
        message: "Tâche modifiée avec succès",
        tache: tache
    });
});

app.listen(3000, () => {
    console.log("Serveur lancé sur le port 3000");
});
