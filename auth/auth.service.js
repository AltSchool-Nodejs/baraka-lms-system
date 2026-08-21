const UserModel = require('../users/users.model');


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
    
        return { data: savedUser, message: 'Sign up successful', code: 201  }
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

    // grant access
    return { message: 'Login successful!', code: 200, data: null }
}

module.exports = { Login, SignUp }
