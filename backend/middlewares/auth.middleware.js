import passport from "../config/passport.js";

const protect = passport.authenticate("jwt", { session: false });
const googleAuth = passport.authenticate("google", {
  session: false,
  failureRedirect: "http://localhost:8000/auth/login",
});

export { protect, googleAuth };
