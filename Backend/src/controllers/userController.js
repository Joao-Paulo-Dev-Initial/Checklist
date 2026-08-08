const database = require("../database/database.js")
const UserRepository = require("../repositories/userRepository.js")

const repository = new UserRepository(database);

async function getAllUsers(req, res) {
    const responseDB = await repository.getAllUsers();

    if(responseDB.error) return res.status(404).json(responseDB.error);

    res.json(responseDB);
}


module.exports = { getAllUsers };