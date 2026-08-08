const express = require('express');
const cors = require('cors');
const userController = require('../src/controllers/userController.js')

const server = express();
const PORT = 8080;

server.use(cors());
server.use(express.json());

server.get("/users", userController.getAllUsers);

server.listen(PORT, () => console.log("Server on"));