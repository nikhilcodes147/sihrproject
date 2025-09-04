const express = require("express");
const router = express.Router({ mergeParams: true });
//const userrev = require("../routes/user.js");
const ExpressError = require("../expresserror.js")
const wrapasync = require("../wrapasync.js");
const user = require("../models/user");
const passport=require("passport")

router.get("/signup", async (req, res) => {
    res.render("signup.ejs")
})

router.post("/signup", wrapasync(async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newuser = new user({ email, username })
        const reguser = await user.register(newuser, password)
        console.log(reguser)
        req.flash("success", "new user was registerd");
        res.redirect("/listing")
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup")
    }


}))

router.get("/login", wrapasync(async (req, res) => {
    res.render('./login.ejs')

}))
router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  async (req, res) => {
   // req.flash("success", "Welcome back to Wanderlust!");
  res.redirect("/listing") 
  }
);
module.exports = router;