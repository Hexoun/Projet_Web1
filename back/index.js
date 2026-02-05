import express from 'express'
import mariadb from 'mariadb'
import bcrypt from 'bcrypt'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
const port = process.env.PORT
app.use(cors({
    origin: ["http://localhost:5173"]
})
);
app.use(express.json());



app.post('/login', async(req, res) => {
    let db;
    db = await pool.getConnection();
    const data = req.body;
    try{
        const user = await auth_user(data.username, data.mdp);
    }catch(err){
        throw(err);
    }finally {
    }

})



app.post('/register', async(req, res) => {
    const data = req.body;
    try{
        const user = await creation_user(data.username, data.email, data.mdp);
        console.log(user);
    }catch(err){
        throw(err);
    }finally {
    }

})

app.get('/classement',async(req, res) => {
    try{
        const user = await classements();
        console.log(user);
        res.send(user);
    }catch(err){
        throw(err);
    }finally {
    }

})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})


const pool = mariadb.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});


async function creation_user(username, email, mdp){
    let db;
    try{

        db = await pool.getConnection();
        const hash = process.env.hash ||10;
        const mdp_hash = await bcrypt.hash(mdp,hash);
        const email_hash = await bcrypt.hash(email,hash);
        const resultat = await db.query("INSERT INTO users (username, email, mdp) VALUES (?, ?, ?)", [username, email_hash, mdp_hash]);
        console.log('creation user');
        return resultat;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}

async function auth_user(username, mdp){
    let db;
    try{
        db = await pool.getConnection();
        
        const [user] = await db.query("SELECT username FROM users WHERE username = ?", [username]);
        if(!user){
            return false;
        }
        const [mdp_user] = await db.query("SELECT mdp FROM users WHERE username = ?", [username]);
        const verif = await bcrypt.compare(mdp, mdp_user.mdp);
        console.log(mdp_user.mdp);
        console.log(mdp);
        console.log(verif);
        return verif;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}


async function classements(){
    let db;
    try{
        db = await pool.getConnection();
        const top = await db.query("SELECT username, total_point FROM users ORDER BY total_point DESC LIMIT 10" );
        return top;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}

