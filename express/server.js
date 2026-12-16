import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Serwer dziala');
});


app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`Serwer: http://localhost:${PORT}`);
});

app.get('/api/ping', (req, res) => {
    res.json({ ok: true, time: new Date().toISOString()});
});

app.get('/api/autor', (req, res) => {
    res.json({ ok: true, name: "Agnieszka", course: "Applied Computer Science" });
});