
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo</title>

            <style>
                body {
                    margin: 0;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #d8b4fe, #312e81);
                    color: white;
                }

                .container {
                    text-align: center;
                    background: rgba(255, 255, 255, 0.15);
                    padding: 40px;
                    border-radius: 15px;
                }

                h1 {
                    font-size: 40px;
                }

                p {
                    font-size: 18px;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <h1>¡Hola Mundo! ♥ </h1>
            </div>
        </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});