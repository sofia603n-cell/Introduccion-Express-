const express = require('express') ;
require ('dotenv').config();  
const app = express();  
const port = process.env.PUERTO || 3000; 

app.get("/", (_, res) => { 
    res.send("Aprendicez ficha 3407182"); 
}); 
app.listen(port, () => { 
    console.log( `Servidor en funcionamiento en el puerto: ${port}`); 
}); 