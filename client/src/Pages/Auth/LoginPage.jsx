import React, { useState, useContext } from "react";
import styles from "./Loginpage.module.css";
import api from "../Auth/axiosConfig"; // Importing axios instance
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const [isAnimatingSubmit, setIsAnimatingSubmit] = useState(false);
  const [isAnimatingRegister, setIsAnimatingRegister] = useState(false);
  const { setUser } = useContext(UserContext);

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
  };

  const handleSubmit = async () => {
    setIsAnimatingSubmit(true);
    setTimeout(async () => {
      try {
        const response = await api.post("/users/login", { email, password });
        console.log(response.data);
        if (
          response.status === 200 &&
          response.data.message === "Login successful"
        ) {
          const user = response.data.user;
          setUser(user);
          setSuccess("Login successful!");
          setError("");

          // Check user role and redirect accordingly
          if (user.role === "admin") {
            navigate("/admin");
          } else if (user.role === "instructor") {
            navigate("/instructors");
          } else {
            navigate("/login");
          }
        } else {
          setError("Login failed. Please check your credentials or Register.");
          setSuccess("");
        }
      } catch (error) {
        setError("Login failed. Please check your credentials or Register.");
        setSuccess("");
        console.error("Error:", error);
      } finally {
        setIsAnimatingSubmit(false);
      }
    }, 300); // Match animation duration
  };

  const handleRegister = () => {
    setIsAnimatingRegister(true);
    setTimeout(() => {
      navigate("/signup");
      setIsAnimatingRegister(false); // Reset animation state
    }, 300); // Match animation duration
  };

  return (
    <div className={styles.Landscapeview}>
      <div className={styles.Frame}>
        <div className={styles.Box1}>LOGIN</div>
        <div className={styles.Box2}>
          <input
            type="email"
            className={styles.email}
            placeholder="Enter Email"
            value={email}
            onChange={handleEmailChange}
            required
          />
          <input
            type="password"
            className={styles.password}
            placeholder="Enter Password"
            value={password}
            onChange={handlePasswordChange}
            required
          />
        </div>
        <div className={styles.Box3}>
          <div
            className={`${styles.Submit} ${
              isAnimatingSubmit ? styles.ScaleAnimation : ""
            }`}
            onClick={handleSubmit}
          >
            Submit
          </div>
          <div
            className={`${styles.Register} ${
              isAnimatingRegister ? styles.ScaleAnimation : ""
            }`}
            onClick={handleRegister}
          >
            Register
          </div>
        </div>
        {/* Display error or success message */}
        {error && <div className={styles.Error}>{error}</div>}
        {success && <div className={styles.Success}>{success}</div>}
      </div>
    </div>
  );
};

export default LoginPage;
