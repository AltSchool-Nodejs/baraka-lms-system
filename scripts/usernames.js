const UserModel = require('../users/users.model')

const updateUsername = async () => {
    const allUsers = await UserModel.find();

    for (const user in allUsers) {
        if (!user.username) {
            user.username = user.name.split(' ')[0] // first name
            await user.save()
        }
    }
}

updateUsername()
