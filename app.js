const express = require('express');
var morgan = require('morgan');
const dbConnection = require('./config/db')
const userModel = require('./models/user');

const app = express() // tool box h express

/// second middlware 
app.use(morgan('dev')) // morgon use karne ka mletb konsa request aaya h or konsa response aaya h like(GET / 304 28.694 ms - -)


/// third middlware 
app.use(express.json()); // middleware in build in express
app.use(express.urlencoded({ extended: true })); // middleware in build in express


/// third middlware 
app.use(express.static("public"));

app.set('view engine', 'ejs');


/// first middlware 
app.use((req, res, next) => {
    console.log("this is middleware");
    // res.send("this is middleware for error hota hai")


    return next() // ues next() --> automaticaly didect route urls

})

app.get('/', (req, res, next) => {

    const a = 2;
    const b = 3;

    console.log(a + b)

    next(); // (next function ke aage jo laga h use lane ke liye usekarte h next()) 
    // ## response aane ke liye ise use kart h (nhi lagao ke to sirf request chahiye gi response nhi mile ga so)
}, (req, res) => {
    // res.endl('Hello World') // not use express the use this method
    // res.send('Home Page') // expres use this method
    // view karna h to ui 
    res.render('index')
})

app.get('/about', (req, res) => {
    res.send('About Page')
})

app.get('/profile', (req, res) => {
    res.send("Profile Page")
})


/// agar get use kae ge to o url me data dikhat h sab
// app.get('/get-from-data', (req, res) => {
// agar hm koi data send karte h to mujhe post use karna chaiye.
app.post('/get-from-data', (req, res) => {
    // console.log(req.query) // "get" use karte ho "query" me aaiye ga data 
    // data so karne ke liye 2 middleware use karna padta h 
    console.log(req.body) // post use karte ho "body" me aaiye ga data 
    res.send('data received')
})

// =========  CRUD OPERATION ==========

app.get('/register', (req, res) => {
    res.render('register');
})

app.post('/register', async (req, res) => {

    const { username, email, password } = req.body

    const newUser = await userModel.create({
        username: username,
        email: email,
        password: password
    });

    res.send(newUser);
})


// READ (2 ways)
app.get('/getUsers', (req, res) => {
    /// Find()
    // specific data get
    // userModel.find({username: 'mks'}).then((users)=>{
    // all data get
    userModel.find().then((users)=>{
        res.send(users)
    })

    // findOne()
    // userModel.findOne({
    //     username: "mks"
    // }).then((users) => {
    //     res.send(users);
    // })
})


// UPDATE 
app.get('/updateUser', async (req, res) => {
    await userModel.findOneAndUpdate({
        username: "mks"
    }, {
        email: "bye@gmail.com"
    })

    res.send("user updated")
})

// DELETE 
app.get('/deleteUser', async (req, res) => {
    await userModel.findOneAndDelete({
        username: "mks"
    })
    res.send("user deleted")
})




app.listen(3000)