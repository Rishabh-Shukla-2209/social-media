import passport from "../config/passport";

const protect = passport.authenticate("jwt", { session: false });
const googleAuth = passport.authenticate("google", {
  session: false,
  failureRedirect: "http://localhost:5173/login?error=google",
});

export { protect, googleAuth };
