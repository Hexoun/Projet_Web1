const express = require('express')
const mariadb = require('mariadb')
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
        const rows = await db.query("SELECT * FROM etudiant");
        console.log(rows);
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}
test().then(() => {
    pool.end();
});
console.log("Connection pool created.");

