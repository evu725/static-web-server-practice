const express = require('express');
const path = require('path');

const app = express();

const names = [
    { name: "Emily", id: 110},
    { name: "Celina", id: 111},
    { name: "Jociel", id: 112},
]


// the file path to the dist directory
const pathToFrontend = path.join(__dirname, '../frontend/dist');

// generate middleware using the file path
const serveStatic = express.static(pathToFrontend);

// Register the serveStatic middleware before the remaining controllers
app.use(serveStatic);

// other controllers 
// logRoutes (middleware)
// two apis path
const logRoutes = (req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next();
}

app.use(logRoutes);

const listNames = (req, res, next) => {
    res.send(names);
}

const greet = (req, res, next) => {
    const { name } = req.params;
    res.send({message: `welcome: ${name}`});
}

app.get('/api/listNames', listNames);
app.get('/api/greet', greet);

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});