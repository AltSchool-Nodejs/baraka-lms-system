const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const { Schema } = mongoose;

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
})

// hook
// when creating a user, i want to encrypt the users password
// this happens before saving
userSchema.pre('save', async function(next){
    if (!this.isModified('password')) {
        return next();
    }

    this.password = await bcrypt.hash(this.password, 10);
})

// decrypting of the password, 
// plain text compare with encrypted text
// @Femi123 == ghsjgfdfjskf
// schema methods
userSchema.methods.checkPassword = async function (password) {
    const isValidPassword = await bcrypt.compare(password, this.password);
    return isValidPassword;
}

const User = mongoose.model('User', userSchema);

module.exports = User;
