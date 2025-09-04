const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware untuk parsing JSON
app.use(cors());
app.use(express.json());

let movie = [
    { id: 1, title: "spongebob", director: "steven hillenburg"},
    { id: 2, title: "upin ipin", director: "wahid"},
    { id: 3, title: "shaun the sheep", director: "aardman" },
];
// console.log(movie);

app.get('/status', (req, res) => {
    res.json({
        ok: true,
        service:'film-api',
        time: new Date().toISOString()
    });
});

// Route sederhana
app.get('/movie', (req, res) => {
    res.json(movie);
});

app.get('/', (req, res) => {
    res.send('Selamat datang di Rest API pertamamu!');
});

app.get('/movie/:id', (req, res) => {
    const movies = movie.find(m => m.id === parseInt(req.params.id));
    if (movies) {
        res.json(movies);
    } else {
        res.status(404).send('Movie tidak ditemukan');
    }
});

app.post('/movie', (req, res) => {
    const { title, director } = req.body || {};
    if (!title || !director) {
    return res.status(400).json({ error: 'title, director wajib diisi' });
    }
    const newMovie = { id: movie.length + 1, title, director };
    movie.push(newMovie);
    res.status(201).json(newMovie);
});

app.put('/movie/:id', (req, res) => {
    const id = Number(req.params.id);
    const moviesIndex = movie.findIndex(m => m.id === parseInt(req.params.id));
    if (moviesIndex === -1) {
        return res.status(404).json({ error: 'Movie tidak ditemukan' });
    }
    const { title, director } = req.body || {};
    const updatedMovies = { id, title, director };
    movie[moviesIndex] = updatedMovies;
    res.json(updatedMovies);
});

app.delete('/movie/:id', (req, res) => {
    const id = Number(req.params.id);
    const moviesIndex = movie.findIndex(m => m.id === parseInt(req.params.id));
    if (moviesIndex === -1) {
        return res.status(404).json({ error: 'Movie tidak ditemukan' });
    }   
    movie.splice(moviesIndex, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost: ${port}`);
});


// Tugas Praktikum
let directors = [
    { id: 1, name: "steven hillenburg", birthYear: 1961 },
    { id: 2, name: "wahid", birthYear: 1974 },
    { id: 3, name: "aardman", birthYear: 1950 },
];

// Route sederhana
app.get('/directors', (req, res) => {
    res.json(directors);
});

app.get('/directors/:id', (req, res) => {
    const director = directors.find(m => m.id === parseInt(req.params.id));
    if (director) {
        res.json(director);
    } else {
        res.status(404).send('Sutradara tidak ditemukan');
    }
});

app.post('/directors', (req, res) => {
    const { name, birthYear } = req.body || {};
    if (!name || !birthYear) {
        return res.status(400).json({ error: 'name, birthYear wajib diisi' });
    }
    const newDirectors = { id: directors.length + 1, name, birthYear };
    directors.push(newDirectors);
    res.status(201).json(newDirectors);
});

app.put('/directors/:id', (req, res) => {
    const id = Number(req.params.id);
    const directorIndex = directors.findIndex(m => m.id === parseInt(req.params.id));
    if (directorIndex === -1) {
        return res.status(404).json({ error: 'sutradara tidak ditemukan' });
    }
    const { name, birthYear } = req.body || {};
    const updatedDirector = { id, name, birthYear };
    directors[directorIndex] = updatedDirector;
    res.json(updatedDirector);
});

app.delete('/directors/:id', (req, res) => {
    const id = Number(req.params.id);
    const directorIndex = directors.findIndex(m => m.id === parseInt(req.params.id));
    if (directorIndex === -1) {
        return res.status(404).json({ error: 'sutradara tidak ditemukan' });
    }   
    directors.splice(directorIndex, 1);
    res.status(204).send();
});