const express = require('express');
const app = express();
const path = require('path');
const routes = require('./routes/infoRoutes');
const logger = require('./middleware/logger');
const infoRoutes = require('./routes/infoRoutes');

app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, 'views')));

app.use('/api/info', infoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => 
{
    console.log(`Servidor iniciado y escuchando en http://localhost:${PORT}`);
    console.log(`Tu página web está disponible en http://localhost:${PORT}/index.html`);
});