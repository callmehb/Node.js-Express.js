const http = require('http');
const fs = require('fs');

http
    .createServer(function (req, res) {
        const fileStream = fs.createReadStream('./folder/subfolder/big.txt', 'utf8');
        fileStream.on('open', () => {
            fileStream.pipe(res) // piping it into a writable stream
        })
        fileStream.on('error', (err) => {
            res.end(err);
        })
    })

    .listen(8000);