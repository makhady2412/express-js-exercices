const express = require('express');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const app = express();

// lire les données du formulaire
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// page HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Qrcode.html'));
});

// génération QR code
app.post('/qrcode', (req, res) => {
    const site = req.body.site;

    if (!site) {
        return res.send("Aucun site fourni");
    }

    const nomImage = Date.now() + ".png";
    const chemin = path.join(__dirname, 'image', nomImage);

    QRCode.toFile(chemin, site, (err) => {
        if (err) {
            return res.send("Erreur QR Code");
        }

        fs.appendFileSync("BD.txt", site + " / " + nomImage + "\n");

        res.send(`
            <h2>QR Code généré avec succès</h2>
            <img src="/image/${nomImage}" />
            <br><br>
            <a href="/">Retour</a>
        `);
    });
});

// rendre le dossier image public
app.use('/image', express.static(path.join(__dirname, 'image')));

app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});
