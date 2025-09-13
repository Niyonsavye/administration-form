const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware pour permettre les requêtes CORS
app.use(cors());

// Configuration de la connexion à la base de données
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'administration_db' // par exemple, 'burundi_db'
});

// Connexion à la base de données
db.connect(err => {
    if (err) {
        console.error('Erreur de connexion à la base de données :', err);
        return;
    }
    console.log('Connecté à la base de données MySQL !');
});

// Endpoint pour récupérer les provinces
app.get('/api/provinces', (req, res) => {
    const query = 'SELECT id, nom_province FROM provinces';
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).send('Erreur lors de la récupération des provinces');
            return;
        }
        res.json(results);
    });
});

// Endpoint pour récupérer les communes d'une province
app.get('/api/communes', (req, res) => {
    const provinceId = req.query.provinceId;
    if (!provinceId) {
        return res.status(400).send('ID de province manquant.');
    }
    const query = 'SELECT id, nom_commune FROM communes WHERE province_id = ?';
    db.query(query, [provinceId], (err, results) => {
        if (err) {
            res.status(500).send('Erreur lors de la récupération des communes');
            return;
        }
        res.json(results);
    });
});

// Endpoint pour récupérer les collines d'une commune
app.get('/api/collines', (req, res) => {
    const communeId = req.query.communeId;
    if (!communeId) {
        return res.status(400).send('ID de commune manquant.');
    }
    const query = 'SELECT id, nom_colline FROM collines WHERE commune_id = ?';
    db.query(query, [communeId], (err, results) => {
        if (err) {
            res.status(500).send('Erreur lors de la récupération des collines');
            return;
        }
        res.json(results);
    });
});

// Démarrage du serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});