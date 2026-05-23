import { useState } from "react";
import "./Login.css";

import {
  FaGoogle,  
} from "react-icons/fa";

import axios from "axios";

const Login = () => {

  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const res = await axios.post(
        url,
        formData,
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      localStorage.setItem(
        "token",
        res.data.accessToken
      );

      alert(
        isLogin
          ? "Login Successful"
          : "Registration Successful"
      );

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  return (

    <div className="login-wrapper">

      <div className="login-card">

        {/* LEFT PANEL */}
        <div className="left-panel">

          <div>

            <h2>
              {isLogin ? "Login" : "Register"}
            </h2>

            <p>
              {isLogin
                ? "To keep connected with us please login with your personal info."
                : "Enter your personal details and start journey with us."
              }
            </p>

          </div>

          {/* LIVE PNG IMAGE */}
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/login-security-4487961-3723271.png"
            alt="login"
          />

        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">

          <h2 className="form-title">

            {isLogin
              ? "Login with FlaskO Lab"
              : "Create an Account"
            }

          </h2>

          {/* SOCIAL ICONS */}
          <div className="social-icons">            

            <a href="http://localhost:5000/api/auth/google">
              <FaGoogle /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
               &nbsp;&nbsp;<span>Sign in with Google</span>
            </a>          
               {/* <button
              type="button"
              onClick={() => {
                window.location.href =
                  "http://localhost:5000/api/auth/google";
              }}
            >
              <FaGoogle />
              &nbsp;&nbsp;
              <span>Sign in with Google</span>
            </button>    */}
          </div>

          {/* DIVIDER */}
          <div className="divider">
            <span>
              {isLogin
                ? "Or use your email account"
                : "Or create with"
              }
            </span>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="input-group">
                <input
                  type="text"
                  name="username"
                  placeholder="Enter Your Name"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* LOGIN EXTRA */}
            {isLogin ? (

              <div className="extra-options">

                <label>
                  <input type="checkbox" />
                  Remember Me
                </label>

                <a href="#">
                  Forgot Password ?
                </a>

              </div>

            ) : (

              <div className="extra-options">

                <label>
                  <input type="checkbox" />
                  I agree to the Terms and Privacy Policy.
                </label>

              </div>

            )}

            {/* BUTTON */}
            <button
              type="submit"
              className="submit-btn"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>

          </form>

          {/* SWITCH */}
          <p className="switch-text">

            {isLogin
              ? "New to Oxyy?"
              : "Already have an account?"
            }

            <span
              onClick={() =>
                setIsLogin(!isLogin)
              }
            >
              {isLogin
                ? "Create an account"
                : "Log In"
              }
            </span>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;