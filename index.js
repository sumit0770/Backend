const express = require('express')
// Fs libarary purpos is to read write files on system 
// Express library used to create web servers in nodejs
// Private network   we will be able to handle http server 
// Aws is a cloud provider 


const app = express()
const port = 3000
// create todo app that lets user store todos on the server 
// try to create a http server from strach in cpp
// create an http server in rust using actix-web 
// create http server in golang using gurrrial framwork 
// spring boot java 

app.get('//', function(req, res) {
// dp call generally one sec 
// JS is single thereded 
// db call takes time increasing execution time

  res.send('Hello World!')
})



app.listen(port)
