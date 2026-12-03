const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

function obtenerMensaje() {
    return 'Hola Mundo - Practica Final DevOps';
}

app.get('/', (req, res) => {
    res.send(obtenerMensaje());
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Servidor ejecutandose en puerto ${PORT}`);
    });
}

module.exports = { app, obtenerMensaje };