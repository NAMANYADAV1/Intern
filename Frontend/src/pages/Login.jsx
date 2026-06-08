import { useState } from "react";

import API from "../services/api";

import {
  useNavigate
} from "react-router-dom";

function Login() {
  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword
  ] = useState("");

  const submitHandler =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await API.post(
            "/auth/login",
            {
              email,
              password
            }
          );

        localStorage.setItem(
          "token",
          res.data.token
        );

        localStorage.setItem(
          "role",
          res.data.role
        );

        navigate(
          "/dashboard"
        );
      } catch (error) {
        alert(
          "Invalid Credentials"
        );
      }
    };

  return (
    <div>
      <h2>Login</h2>

      <form
        onSubmit={submitHandler}
      >
        <input
          placeholder="Email"
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;