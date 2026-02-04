import express from 'express'
import mariadb from 'mariadb'
import bcrypt from 'bcrypt'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
const port = 3000
app.use(cors({
    origin: ["http://localhost:5173"]
})
);
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';





app.post('/login', async(req, res) => {
    let db;
    db = await pool.getConnection();
    console.log("dzqdzq");
    const data = req.body;
    try{
        const user = await auth_user(data.username, data.mdp);
        if(user){
            const token = jwt.sign(
            { 
                username: user.username, 
            },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        res.json({
            success: true,
            token,
            user: {
                username: user.username,
            }
        });
        }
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
        console.log(top[4]);
        return top;
    }catch(err){
        throw(err);
    }finally {
        if(db) db.end();
    }
}

classements()
    .then(result => {
        console.log(result);
    })
