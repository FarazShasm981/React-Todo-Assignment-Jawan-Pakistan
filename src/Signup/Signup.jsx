import { useState } from "react";
import style from "../Signup/Signup.module.css";
import { FaUser, FaLock } from "react-icons/fa";
import { IoMdMail, IoIosMail } from "react-icons/io";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
const Signup = () => {
  //   const [form, setForm] = useState(true);
  //   let update = () => {
  //     setForm(!form);
  //   };

  const [name, setName] = useState("");
  const [lName, setLName] = useState("");
  const [mail, setEmail] = useState("");
  const [pass, setPass] = useState("");

  let submit = () => {
    if (name) {
      console.log(name);
    }
    if (lName) {
      console.log(lName);
    }
    if (mail) {
      console.log(mail);
    }
    if (pass) {
      console.log(pass);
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
          <h1>Signup Form</h1>

          <div className={style.inputBox}>
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter Your First Name"
              onChange={(e) => setName(e.target.value)}
            />
            <FaUser className={style.icon} />
          </div>
          <div className={style.inputBox}>
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter Your Last Name"
              onChange={(e) => setLName(e.target.value)}
            />
            <FaUser className={style.icon} />
          </div>
          <div className={style.inputBox}>
            <input
              type="email"
              name=""
              id=""
              placeholder="Enter Your Email Address"
              onChange={(e) => setEmail(e.target.value)}
            />
            <IoMdMail className={style.icon} />
          </div>
          <div className={style.inputBox}>
            <input
              type="password"
              name=""
              id=""
              placeholder="Enter Your Password"
              onChange={(e) => setPass(e.target.value)}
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
            <button className={style.login} onClick={submit}>
              Signup
            </button>
          </div>
          <div className={style.registerLink}>
            <p>
              Already have an account ? <Link to="/login">Login</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Signup;
