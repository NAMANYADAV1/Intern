import {
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/Protected";

function App() {
  return (
    <>
      <nav>
        <Link to="/">
          Login
        </Link>

        {" | "}

        <Link to="/register">
          Register
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={
            <Register />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;