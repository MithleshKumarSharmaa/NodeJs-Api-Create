const catMe = require('cat-me')

console.log(catMe())

//// http

const http = require('http')

// server create code
const server = http.createServer((req, res) => {
    // console.log(req.url)
    // res.end('Hello World')
    if (req.url == "/about") {
        res.end("The about page")
    }

    if (req.url == "/profile") {
        res.end("The profile page")
    }

    if (req.url == "/") {
        res.end("The home page")
    }
})

// server run code
server.listen(3000)

// ==================== middlewar

const express = require('express');
var morgan = require('morgan');

const app = express() // tool box h express

app.use(morgan('dev')) // morgon use karne ka mletb konsa request aaya h or konsa response aaya h like(GET / 304 28.694 ms - -)

app.set('view engine', 'ejs');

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

app.listen(3000)