import { Link, Form, useActionData, useNavigation } from "react-router-dom";

const SignupPage = () => {
  const actionData = useActionData();
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <Form method="post">
      <p>
        <label>Name: </label>
        <input type="text" name="name" placeholder="Enter your name" required />
        {actionData?.fieldErrors?.name && (
          <span className="text-red-500">{actionData.fieldErrors.name[0]}</span>
        )}
      </p>

      <p>
        <label>Username: </label>
        <input type="text" name="username" placeholder="Enter username" required />
        {actionData?.fieldErrors?.username && (
          <span className="text-red-500">{actionData.fieldErrors.username[0]}</span>
        )}
      </p>
      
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

      <p>
        <label>Confirm Password: </label>
        <input type="password" name="confirmPassword" placeholder="Enter password again" required />
        {actionData?.fieldErrors?.confirmPassword && (
          <span className="text-red-500">{actionData.fieldErrors.confirmPassword[0]}</span>
        )}
      </p>

      {actionData?.formError && (
        <span className="text-red-500">{actionData.formError}</span>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Register"}
      </button>

      <p className="text-center">
        Already have an account?{" "}
        <Link to="/" className="text-blue-700 cursor-pointer">
          Login
        </Link>
      </p>
    </Form>
  );
};

export default SignupPage;