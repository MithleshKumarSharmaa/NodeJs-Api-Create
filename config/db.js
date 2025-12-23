const mongoose = require('mongoose');

// const connection = mongoose.connect('mongodb://0.0.0/mern').then(() => {
const connection = mongoose.connect('mongodb://localhost:27017/mern').then(() => {
    console.log("connected to data base")
})

module.exports = connection;