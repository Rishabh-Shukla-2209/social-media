import { Router } from "express";
import {
  registerController,
  loginController,
} from "../controllers/auth.controller.js";
import asyncHandler from "../utils/asyncHandler.js";
import { googleAuth } from "../middlewares/auth.middleware.js";
import passport from "../config/passport.js";
import generateToken from "../utils/generateToken.js";
import { validate } from '../utils/validate.js'
import { loginSchema, registerSchema } from "../../shared/validations/auth.schema.js";

const router = Router();

router.post("/login", validate(loginSchema), asyncHandler(loginController));
router.post("/register", validate(registerSchema),asyncHandler(registerController));
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get("/google/callback", googleAuth, (req, res) => {
  const token = generateToken(req.user._id);
  const tokenData = { token, id: req.user._id };
  res.send(`
      <script>
        window.opener.postMessage(${JSON.stringify(
          tokenData
        )}, "http://localhost:5173");
        window.close();
      </script>
    `);
});

export default router;
