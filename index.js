import express from 'express'
import mariadb from 'mariadb'
import bcrypt from 'bcrypt'
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.post('/', (req, res) => {
    res.send('Hello Wozzzzrld!')
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})


const pool = mariadb.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'UnMot2P@sse',
    database: 'campusplus',
});

async function test(){
    let db;
    try{
        db = await pool.getConnection();
        const rows = await db.query("SELECT prenom FROM etudiant");
        const prenoms = rows.map(r => r.prenom);
        const hash = await bcrypt.hash(prenoms[0],10);
        return hash;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}

console.log(await test());

