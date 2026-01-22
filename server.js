const express = require('express');
const pool = require('./db');
const PORT = 3000;

const app = express();
app.use(express.json());


//ROUTES
app.get('/', async(req, res) => {
    try {
        const data =  await pool.query('SELECT * FROM schools')
        res.status(200).send(data.rows);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
})

app.post('/', async(req, res) => {
    try {
        const {name, location} = req.body;
        await pool.query('INSERT INTO schools (name, address) VALUES ($1, $2)', [name, location]);
        res.status(200).send({
            message: "Successfully added child"
        })
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
})

app.get('/setup', async(req, res) => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS schools (
            id SERIAL PRIMARY KEY, 
            name VARCHAR (100), 
            address VARCHAR(100))
            `)
        res.status(200).send({
            message: "Success created table"
        })
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
})

app.listen(PORT, '0.0.0.0',() => console.log(`Server started at PORT:${PORT}`));