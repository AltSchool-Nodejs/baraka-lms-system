const jwt = require('../config/jwt');
const UserModel = require('../users/users.model');

const Authorize = async (req, res, next) => {
    const bearerToken = req.headers.authorization; // 'bearer eyklsjfklsdd.sdlkfjsdl.sdfhjkl'

    if (!bearerToken) {
        return res.status(401).json({ message: 'You cannot access this resource! '})
    }

    const token = bearerToken.split(' ')[1] // ['bearer', 'eyklsjfklsdd.sdlkfjsdl.sdfhjkl']
    
    const data = await jwt.decrypt(token)

    if (!data) {
        return res.status(401).json({ message: 'You cannot access this resource! '})
    }

    const user = await UserModel.findOne({ email: data.email })
    req.user = user

    next()
}


module.exports = { Authorize }
