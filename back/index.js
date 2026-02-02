import express from 'express'
import mariadb from 'mariadb'
import bcrypt from 'bcrypt'
import cors from 'cors'

const app = express()
const port = 3000
app.use(cors({
    origin: ["http://localhost:5173"]
})
);
app.use(express.json());


app.post('/login', async(req, res) => {
    const data = req.body;
    try{
        const user = await auth_user(data.pseudo, data.mdp);
        console.log(user);
    }catch(err){
        throw(err);
    }finally {
    }

})

app.post('/register', async(req, res) => {
    const data = req.body;
    try{
        const user = await creation_user(data.pseudo, data.email, data.mdp);
        console.log(user);
    }catch(err){
        throw(err);
    }finally {
    }

})

app.get('/hello/:name', (req, res) => {
    const name = req.params.name;
    res.send(`Hello ${name}!`);
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})


const pool = mariadb.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'UnMot2P@sse',
    database: 'codearena',
});

async function creation_user(pseudo, email, mdp){
    let db;
    try{
        db = await pool.getConnection();
        const hash = await bcrypt.hash(mdp,10);
        const hash2 = await bcrypt.hash(email,10);
        const resultat = await db.query("INSERT INTO users (pseudo, email, mdp) VALUES (?, ?, ?)", [pseudo, email, hash]);
        console.log('creation user');
        return resultat;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}

async function auth_user(pseudo, mdp){
    let db;
    try{
        db = await pool.getConnection();
        const [mdp_user] = await db.query("SELECT mdp FROM users WHERE pseudo = ?", [pseudo]);
        const verif = await bcrypt.compare(mdp, mdp_user.mdp);
        console.log(mdp_user.mdp);
        console.log(mdp);
        return verif;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}


