import { Link, Form, useActionData, useNavigation } from "react-router-dom";

const LoginPage = () => {
  const actionData = useActionData();
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <Form method="post">
      <p>
        <label>Email: </label>
        <input type="email" name="email" placeholder="Enter your email" required />
        {actionData?.fieldErrors?.email && (
          <span className="text-red-500">{actionData.fieldErrors.email[0]}</span>
        )}
      </p>
      
      <p>
        <label>Password: </label>
        <input type="password" name="password" placeholder="Enter password" required />
        {actionData?.fieldErrors?.password && (
          <span className="text-red-500">{actionData.fieldErrors.password[0]}</span>
        )}
      </p>

      {actionData?.formError && (
        <span className="text-red-500">{actionData.formError}</span>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Login"}
      </button>

       <p className="text-center">
        New user?{" "}
        <Link to="/register" className="text-blue-700 cursor-pointer">
          Register
        </Link>
      </p>
    </Form>
  );
};

export default LoginPage;