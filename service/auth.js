const jwt = require('jsonwebtoken');
const screatKey = 'sahil';

function setUser(user) {
    return jwt.sign( 
        {email: user.email, id: user._id}, 
        screatKey
    );
}

function getUser(token){
    if(!token) return null;

    return jwt.verify(token, screatKey);
}

module.exports = {
    setUser,
    getUser
};