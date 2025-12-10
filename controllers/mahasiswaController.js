const express = require('express');
const router = express.Router();
const db = require('../models/db');

router.get('/', (req, res) => {
    db.query('SELECT * FROM mahasiswa', (error, results) => {
        if (error) {
            console.error('Error fetching mahasiswa:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }   else {
            res.json(results);
        }
    });
});

router.get('/:nim', (req, res) => {
    const mahasiswaId = req.params.nim;
    db.query('SELECT * FROM mahasiswa WHERE nim = ?', [mahasiswaId], (error, results) => {
        if (error) {
            console.error('Error fatching mahasiswa:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }   else if (results.length === 0) {
            res.status(400).json({ message: 'Mahasiswa not found' });
        }   else {
            res.json(results[0]);
        }
    });
});

router.put('/:nim', (req, res) => {
    const mahasiswaNim = req.params.nim;
    const {nama, gender, prodi, alamat} = req.body;
    db.query('UPDATE mahasiswa SET nama = ?,gender =?,prodi= ?,alamat= ? WHERE nim = ?', [nama, gender, prodi, alamat, mahasiswaNim], (error) => {
        if (error) {
            console.error('Error updating mahasiswa:', error);
            res.status(500).json({ massage: 'Internal Server Error'});
        }   else {
            res.json("Updating mahasiswa Successfullys");
        }
    });
});

router.post('/', (req, res) => {
    const {nim, nama, gender, prodi, alamat} = req.body;
    db.query('INSERT INTO mahasiswa (nim, nama, gender, prodi, alamat) VALUES (?, ?, ?, ?, ?)', [nim, nama, gender, prodi, alamat], (error, results) => {
        if (error) {
            console.error('Error creating mahasiswa:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        } else {
            res.json({ message: 'Mahasiswa created successfully' });
        }
    });
});

router.delete('/:nim', (req, res) => {
    const mahasiswaNim = req.params.nim;
    db.query('DELETE FROM mahasiswa WHERE nim = ?', [mahasiswaNim], (error, results) => {
        if (error) {
            console.error('Error deleting mahasiswa:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        } else {
            res.json({ message: 'Mahasiswa deleted successfully' });
        }
    });
});

module.exports = router;
