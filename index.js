const mahasiswaNim = '20220718';
const updateData = {
    nama: 'Ruby',
    gender: 'P',
    prodi: 'SI',
    alamat: 'Bogor'
};

fetch(`http://localhost:3000/mahasiswa/${mahasiswaNim}`, {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(updateData)
})
.then(response => respone.json())
.then(data => console.log(data))
.catch(error = console.log('Error:', error));