// create a user
// get all users
// get a user by id
// update a user by id
// delete a user by id

const UserService = require('./users.service');

// aware of the HTTP request and response
// aware of the HTTP status codes
// aware of the HTTP methods
// aware of the HTTP headers
// aware of the HTTP body
// aware of the HTTP query parameters
// aware of the HTTP path parameters
// aware of the HTTP request body
// aware of the HTTP request headers
// aware of the HTTP request query parameters
// aware of the HTTP request path parameters

const createUserController = async (req, res) => {
    const userData = req.body; // extract the user data from the request body
    const user = await UserService.createUser(userData); // create the user
    return res.status(201).json({ message: 'User created successfully', data: user });
}

const getAllUsersController = async (req, res) => {
    const users = await UserService.getAllUsers(); // get all users
    return res.status(200).json({ message: 'Users fetched successfully', data: users });
}

const getUserByIdController = async (req, res) => {
    const { id } = req.params; // extract the user id from the request path parameters
    const user = await UserService.getUserById(id); // get the user by id
    return res.status(200).json({ message: 'User fetched successfully', data: user });
}

const updateUserByIdController = async (req, res) => {
    const { id } = req.params; // extract the user id from the request path parameters
    const userData = req.body; // extract the user data from the request body
    const user = await UserService.updateUserById(id, userData); // update the user by id
    return res.status(200).json({ message: 'User updated successfully', data: user });
}

const deleteUserByIdController = async (req, res) => {
    const { id } = req.params; // extract the user id from the request path parameters
    const user = await UserService.deleteUserById(id); // delete the user by id
    return res.status(200).json({ message: 'User deleted successfully', data: user });
}

module.exports = {
    createUserController,
    getAllUsersController,
    getUserByIdController,
    updateUserByIdController,
    deleteUserByIdController
}