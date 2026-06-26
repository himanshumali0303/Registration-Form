import React, { useState } from "react";

export default function Form() {
  const [islogin, setIsLogin] = useState(true);
  return (
    <div>
      <div className="container">
        <div className="form-container">
          <div className="form-toggle ">
            <button
              className={islogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>

            <button
              className={!islogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
            >
              SignUp
            </button>
          </div>

          {islogin ? (
            <>
              <div className="form">
                <h2>Login Form</h2>
                <input type="email" placeholder="Email" />
                <input type="paasword" placeholder="Password" />
                <a href="#">Forgot Password</a>
                <button>Login</button>
                <p>
                  Not a member?{" "}
                  <a href="#" onClick={() => setIsLogin(false)}>
                    SignUp
                  </a>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="form">
                <h2>Signup Form</h2>
                <input type="email" placeholder="Email" />
                <input type="paasword" placeholder="Password" />
                <input type="Confirm paasword" placeholder="Confirm Password" />
                <button>Sign Up</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
