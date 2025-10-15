import express from 'express';
import { Databases } from "./databases.js";
const app = express();
app.use(express.json());
const database = new Databases

app.get('/', (req, res) => {
    return res.send('c ta na pagina principal');
});


app.get('/usuarios', (req, res) => {
    const data = database.select('usuarios');
    res.status(200).json(data);
});


app.post('/', (req, res) => {
    const { nome, idade, email } = req.body;
    if (nome, idade, email) {
        database.insert('usuarios', { nome, idade, email });
        return res.status(201).send('usuario criado');
    }
    return res(400).send('informações invalidas');

});

app.listen(3333, () => {
    console.log('servidor rodando na porta http://localhost:3333');
});