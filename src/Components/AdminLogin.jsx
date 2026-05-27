import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style/AdminLogin.css";

function AdminLogin() {

  // =========================================
  // NAVIGATION
  // =========================================

  const navigate = useNavigate();

  // =========================================
  // STATES
  // =========================================

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // =========================================
  // HANDLE INPUT CHANGE
  // =========================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  };

  // =========================================
  // HANDLE LOGIN
  // =========================================

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    // =========================================
    // VALIDATION
    // =========================================

    if (
      form.email.trim() === "" ||
      form.password.trim() === ""
    ) {

      setError(
        "Please Fill All Fields"
      );

      return;

    }

    try {

      setLoading(true);

      // =========================================
      // API REQUEST
      // =========================================

      const response = await fetch(
        "http://127.0.0.1:5000/api/admin/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email: form.email,
            password: form.password
          })
        }
      );

      // =========================================
      // CHECK RESPONSE
      // =========================================

      if (!response.ok) {

        const errorData =
          await response.json();

        throw new Error(
          errorData.message ||
          `HTTP Error : ${response.status}`
        );

      }

      // =========================================
      // JSON RESPONSE
      // =========================================

      const data =
        await response.json();

      console.log(
        "LOGIN RESPONSE :",
        data
      );

      // =========================================
      // LOGIN SUCCESS
      // =========================================

      if (
        data.status === "success"
      ) {

        // SAVE TOKEN

        localStorage.setItem(
          "token",
          data.token
        );

        // SAVE ADMIN LOGIN STATUS

        localStorage.setItem(
          "isAdminLoggedIn",
          "true"
        );

        // SUCCESS MESSAGE

        alert(
          data.message ||
          "✅ Login Successful"
        );

        // REDIRECT

        navigate("/admin");

      }

      // =========================================
      // LOGIN FAILED
      // =========================================

      else {

        setError(
          data.message ||
          "Invalid Email or Password"
        );

      }

    }

    catch (error) {

      console.log(
        "LOGIN ERROR :",
        error
      );

      setError(
        error.message ||
        "Backend Not Connected"
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =========================================
  // UI
  // =========================================

  return (

    <div className="login-container">

      <div className="login-box">

        {/* TITLE */}

        <h2>
          🔐 Admin Login
        </h2>

        {/* ERROR MESSAGE */}

        {
          error &&
          (
            <div className="error-box">
              ❌ {error}
            </div>
          )
        }

        {/* FORM */}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            autoComplete="off"
            required
          />

          {/* PASSWORD */}

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            autoComplete="off"
            required
          />

          {/* BUTTON */}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >

            {
              loading
              ?
              "Logging In..."
              :
              "Login"
            }

          </button>

        </form>

      </div>

    </div>

  );

}

export default AdminLogin;