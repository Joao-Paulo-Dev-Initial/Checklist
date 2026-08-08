class UserRepository{
    constructor(database) {
        this.database = database;
    }

    async getAllUsers() {
        try {
            const sql = "SELECT * FROM users";
            const responseDB = await this.database.query(sql);

            return responseDB.rows;
        } catch (error) {
            return { error: error.message };
        }   
    }

}

module.exports = UserRepository;