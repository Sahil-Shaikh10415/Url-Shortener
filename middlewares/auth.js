const { getUser } = require('../service/auth');

async function restrictToLoginUsersOnly(req, res, next) {
    const userUid= req.cookies?.uid;
    if (!userUid) {
        return res.render('login');
    }

    const user = await getUser(userUid);
    if (!user) {
        return res.render('login');
    }

    req.user = user;
    next();
}

async function checkAuth(req, res, next) {
    const userUid = req.cookies?.uid;
    let user = null;

    try {
        user = await getUser(userUid);
    } catch (error) {
        user = null;
    }

    req.user = user;
    next();
}

module.exports = {
    restrictToLoginUsersOnly,
    checkAuth
};