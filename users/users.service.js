// create a user
// get all users
// get a user by id
// update a user by id
// delete a user by id

const UserModel = require('./users.model');

const createUser = async (userData) => {
    const user = await UserModel.create(userData); // function to create data in the db
    return user;
}

const getAllUsers = async () => {
    const users = await UserModel.find(); // function to get all records in the db
    return users;
}

const getUserById = async (id) => {
    const user = await UserModel.findById(id);

    if (!user.username) {
        user.username = user.name.split(' ')[0] // first name
    }
    
    return user;
}

const updateUserById = async (id, userData) => {
    const user = await UserModel.findByIdAndUpdate(id, userData, { new: true });
    return user;
}

const deleteUserById = async (id) => {
    const user = await UserModel.findByIdAndDelete(id);
    return user;
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUserById,
    deleteUserById
}