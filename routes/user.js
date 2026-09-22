const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

// router.get("/signup", (req, res) => {
//     res.render("users/signup.ejs");
// });

// router.get("/signup", async(req, res) => {
//     let {username, email, password} = req.body;
//     const newUser = new User({email, username});
//     const registeredUser = await User.register(newUser, password);
//     console.log(registerdUser);
//     req.flash("success", "Welcome to Wanderlust")
//     res.redirect("/listings");
// });


// Chat gpt
router.get("/signup", (req, res) => {
    res.render("users/signup.ejs");
});

router.post("/signup", async (req, res) => {
    try {
        let { username, email, password } = req.body;

        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser); // fixed spelling
        req.login(registeredUser, (err) => {
            if (err) {
              return next(err);  
            }
           req.flash("success", "Welcome to Wanderlust");
           res.redirect("/listings");

        })
        
    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
});

router.get("/login", (req,res) => {
    res.render("users/login.ejs");
});

router.post("/login", saveRedirectUrl, passport.authenticate("local", { failureRedirect: '/login', failureFlash: true}),async(req, res) => {
     req.flash("Welcome back to Wanderlust!");
     //not working redirect url for new listings and edit url after login
     let redirectUrl = res.locals.redirectUrl || "/listings"
     res.redirect(redirectUrl);
})

router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if(err) {
          return next(err);
        }
        req.flash("success", "you are logged out!");
        res.redirect("/listings");
    })
})

module.exports = router;
