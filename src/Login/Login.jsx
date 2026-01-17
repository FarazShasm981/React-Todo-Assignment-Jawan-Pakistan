import React from "react";
import { useState } from "react";
import style from "../Signup/Signup.module.css";
import { FaLock } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [logMail, setLogMail] = useState("");
  const [logPass, setLogPass] = useState("");

  const Navigate = useNavigate();
  const navigateTodo = () => {
    if (logMail) {
      console.log(logMail);
    } else if (logMail.trim()) {
      alert("User Email Required");
      return;
    }
    if (logPass) {
      console.log(logPass);
    } else if (logPass.trim()) {
      alert("Password Required");
      return;
    }
    if (!logMail && !logPass) {
      alert("Input Fields Are Missing");
    } else {
      Navigate("/todo");
    }
  };
  return (
    <>
      <div className={style.parentDiv}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={style.container}
        >
          <h1>Login Form</h1>
          <div className={style.inputBox}>
            <input
              type="email"
              name=""
              id=""
              placeholder="Enter Your Email Address"
              onChange={(e) => setLogMail(e.target.value)}
            />
            <IoIosMail className={style.icon} />
          </div>
          <div className={style.inputBox}>
            <input
              type="password"
              name=""
              id=""
              placeholder="Enter Your Password"
              onChange={(e) => setLogPass(e.target.value)}
            />
            <FaLock className={style.icon} />
          </div>
          <div className={style.rememberForget}>
            <label>
              <input type="checkbox" />
              Remember Me
            </label>
            <a href="#">Forgot Password?</a>
          </div>
          <div className={style.btnGroup}>
            <button className={style.login} onClick={navigateTodo}>
              Login
            </button>
          </div>
          <div className={style.registerLink}>
            <p>
              Don't have an account ? <Link to="/signup">Signup</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Login;
