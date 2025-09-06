const htttp = require('http');

const server = htttp.createServer((req, res) => {

    if (req.url === '/') {
        res.end("Welcome to our home")
    }

    if (req.url === '/about') {
        res.end('Welcome to about')
    }
    res.end(
        `<h1>Oops cant find the page youre looking for</h1>`
    )

})

server.listen(5000)