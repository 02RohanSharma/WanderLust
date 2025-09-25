const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.signUp = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email });
        const registerdUser = await User.register(newUser, password);
        console.log(registerdUser);

        //Auto login when signup
        req.login(registerdUser, (error) => {
            if (error) {
                return next();
            }
            req.flash("success", "Welcome to WanderLust");
            res.redirect("/listings");
        });

    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.logIn = async (req, res) => {
    req.flash("success", "Welcome back to WanderLust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.userLogout = (req, res, next) => {
    req.logout((error) => {
        if (error) {
            return next();
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    })
};