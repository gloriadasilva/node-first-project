const http = require('http');

const server = http.createServer((req, res)=>{
    if (req.url === '/'){
        res.end(<h1>"Welcome to our home page." </h1>)
    }
    if (req.url === '/about'){
        res.end("Welcome to our about page. Here is our short history.")
    }
    else{
        res.end("Does not exist...")
    }
})
server.listen(5000)
 