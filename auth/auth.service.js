const UserModel = require('../users/users.model');
const jwt = require('../config/jwt');


const SignUp = async ({ name, email, password }) => {
    try {
        if (!name || !email || !password) {
            return {
                message: 'name, email or password must be provided',
                code: 400,
                data: null
            }
        }
    
        const user = {
            name,
            email: email.toLowerCase(),
            password // @Alt1234
        }
    
        const savedUser = await UserModel.create({
            name: user.name,
            email: user.email,
            password: user.password
        })

        // create token
        const token = await jwt.encrypt({
            id: savedUser._id,
            email: savedUser.email
        })

        const userInfo = { name: savedUser.name, email: savedUser.email }
    
        return { data: userInfo, message: 'Sign up successful', code: 201, token  }
    } catch (error) {
        console.log(error);
        return { data: null, message: error.message, code: 500  }
    }


}

const Login = async ({ email, password }) => {
    // find by the email
    const user = await UserModel.findOne({ email: email.toLowerCase() })

    if (!user) {
        return { message: 'email or password not correct', code: 400, data: null }
    }

    // compare password

    const isValidPassword = await user.checkPassword(password);

    if (!isValidPassword) {
        return { message: 'email or password not correct', code: 400, data: null }
    }

    // token
    const token = await jwt.encrypt({
        id: user._id,
        email: user.email
    })

    // grant access
    return { message: 'Login successful!', code: 200, data: null, token }
}

module.exports = { Login, SignUp }
