import { useState } from "react";
import API from "../services/api";

function Register() {
  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: ""
    });

  const submitHandler =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await API.post(
            "/auth/register",
            form
          );

        alert(
          "Registered Successfully"
        );

        console.log(res.data);
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Error"
        );
      }
    };

  return (
    <div>
      <h2>Register</h2>

      <form
        onSubmit={submitHandler}
      >
        <input
          placeholder="Name"
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
        />

        <br />
        <br />

        <input
          placeholder="Email"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({
              ...form,
              password:
                e.target.value
            })
          }
        />

        <br />
        <br />

        <button>
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;