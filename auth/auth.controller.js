const AuthService = require('./auth.service');

// response structure
// {
//  message: string,
//  code: number,
//  data: object || array || string
// }
//

// controller usually exposes information 
// in the the request and response object

const SignupController = async (req, res) => {
    const userData = req.body // extract info
    const name = userData.name;
    const email = userData.email;
    const password = userData.password;

    // call service 
    const response = await AuthService.SignUp({
        name,
        email,
        password,
    })

    // return response
    return res.status(response.code).json({ 
        message: response.message, 
        data: response.data, 
        token: response.token
    })
}


const LoginController = async (req, res) => {
    const userData = req.body // extract info
    const email = userData.email;
    const password = userData.password;

    // call service
    const response = await AuthService.Login({ email, password });


    // return response
    return res.status(response.code).json({ 
        message: response.message, 
        data: response.data, 
        token: response.token 
    })
}

module.exports = { SignupController, LoginController }
