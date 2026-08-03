import express from "express";

import {configDotenv} from 'dotenv';
configDotenv();

const app = express();
const port = process.env.PUERTO || 3000;

app.get("/", (_, res) => {
    res.send("Aprendicex ficha 3407182, Tecnologo ADSO,     3/8/26");
});

app.listen(port, () => {
    console.log(`Servidor en funcionamiento en el puerto: ${port}`);
});      


app.get("/ruta1", (req, res) => {
    res.send(`<h1>Pagina Web</h1>
        <h2> Hola mundo </h2>`);});

app.get("/ruta2", (req, res) => {
    res.json({
        nombre: "Aprendicex",
        ficha: 3407182,
        institucion: "SENA"
    });});



app.get("/ruta3", (req, res) => {
    res.json({"DatosPersonales": {
        nombre: "Nicol Sofia",
        Apellido: "Dcucuara Nocua",
        identificacion: "10311301XXX",
        edad: 17
    },

    "InformacionPrograma": {
        "programa": "Tecnologo ADSO",
        "ficha": 3407182,
        "Sede": "SENA"
    }
});});