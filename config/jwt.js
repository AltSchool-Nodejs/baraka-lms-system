const jwt = require('jsonwebtoken');

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY || 'super-secret';


const encrypt = async (data) => {
    const token = await jwt.sign(data, JWT_SECRET_KEY);
    return token;
}

const decrypt = async (token) => {
    try {
        const data = await jwt.verify(token, JWT_SECRET_KEY);
        return data;
    } catch (error) {
        console.log(error)
        return null;
    }
}

module.exports = { encrypt, decrypt }
