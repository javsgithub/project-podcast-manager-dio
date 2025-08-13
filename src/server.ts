import * as http from 'http';//criando um servidor http

import { app } from './app';

const server = http.createServer(app) //servidor http criado

const port = process.env.PORT

server.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${port}`);
})