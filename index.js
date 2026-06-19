import express from 'express';
import dotenv from 'dotenv';

const config = dotenv.config();

const app = express();


app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use(express.json());
let registeredName = '';

app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});

app.post('/register', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing Fields' });
    registeredName = name;
    res.status(201).json({ message: 'User Registered', name, email });
    console.log(`Registered user: ${name}, email: ${email}`);
});

app.get('/name/:id', (req, res) => {
    if (!registeredName) return res.status(404).json({ error: 'No name saved yet' });
    const { id } = req.params;
    res.json({ id, name: registeredName });
    console.log(`Retrieved name for id ${id}: ${registeredName}`);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on port ${port}...`));