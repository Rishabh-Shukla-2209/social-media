import { redirect } from "react-router-dom";
import { z } from "zod";
import axios from "axios";
import {registerSchema as baseRegisterSchema, loginSchema} from '../../../shared/validations/auth.schema';
import { loginSuccess } from '../store/authSlice'
import store from '../store/store'


const registerSchema = baseRegisterSchema
  .extend({
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });


export async function signupAction({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const result = registerSchema.safeParse(data);

  if (!result.success) {
    return { fieldErrors: result.error.flatten().fieldErrors };
  }

  try {
    await axios.post(
      "http://localhost:8000/auth/register",
      result.data
    );

    return redirect("/");
  } catch (error) {
    return {
      formError: error.response?.data?.message || "Registration failed.",
    };
  }
}

export async function loginAction({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const result = loginSchema.safeParse(data);

  if (!result.success) {
    return { fieldErrors: result.error.flatten().fieldErrors };
  }

  try {
    const response = await axios.post(
      "http://localhost:8000/auth/login",
      result.data
    );

    store.dispatch(loginSuccess(response.data));

    return redirect("/"); // will redirect to feed later on
  } catch (error) {
    return {
      formError: error.response?.data?.message || "Login failed.",
    };
  }
}
