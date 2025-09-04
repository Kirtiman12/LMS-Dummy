import React, { useState } from "react";
import styles from "./SignupPage.module.css";
import api from "../Auth/axiosConfig";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const [isAnimatingSubmit, setIsAnimatingSubmit] = useState(false); // Animation state for Submit
  const [isAnimatingGoBack, setIsAnimatingGoBack] = useState(false);
  const [selected, setSelected] = useState("");
  const [gender, setGender] = useState("");
  const handleRoleSelect = (role) => {
    setSelected(role);
  };
  const handleGenderSelect = (gender) => {
    setGender(gender);
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value.replace(/[^a-zA-Z]/g, ""); // Restrict input to letters only
    setUsername(value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value.replace(/[^0-9]/g, "")); // Restrict input to numbers only
  };

  const handleSubmit = async () => {
    if (!selected) {
      setError("Please select a role.");
      return;
    }
    if (!gender) {
      setError("Please select a gender.");
      return;
    }
    setIsAnimatingSubmit(true);
    setTimeout(async () => {
      const data = {
        name: username,
        email: email,
        password: password,
        role: selected, // Include the selected role
        gender: gender, // Include the selected gender
      };

      try {
        const response = await api.post("/users/signup", data);
        if (response.status === 201) {
          setSuccess(
            "Signup successful! Please login from the login page. Redirecting..."
          );
          setError("");
          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } else {
          setError("Signup failed. Please check your credentials.");
          setSuccess("");
        }
      } catch (error) {
        setError("Signup failed. Please check your credentials.");
        setSuccess("");
      } finally {
        setIsAnimatingSubmit(false);
      }
    }, 300); // Match animation duration
  };

  const handleGoBack = () => {
    setIsAnimatingGoBack(true);
    setTimeout(() => {
      navigate("/login");
      setIsAnimatingGoBack(false); // Reset animation state
    }, 300); // Match animation duration
  };

  return (
    <div className={styles.Landscapeview}>
      <div className={styles.Frame}>
        <div className={styles.Box1}>
          <div className={styles.topbar}>REGISTER</div>
          <div className={styles.bottombar}>
            <div className={styles.lbox}>I am an</div>
            <div className={styles.rbox}>
              <div className={styles.selector}>
                <div
                  className={styles.option}
                  onClick={() => handleRoleSelect("instructor")}
                >
                  <div className={styles.ballcontainer}>
                    <div
                      className={`${styles.ball} ${
                        selected === "instructor" ? styles.selected : ""
                      }`}
                    ></div>
                  </div>
                  <div className={styles.selectortext}>Instructor</div>
                </div>
                <div
                  className={styles.option}
                  onClick={() => handleRoleSelect("admin")}
                >
                  <div className={styles.ballcontainer}>
                    <div
                      className={`${styles.ball} ${
                        selected === "admin" ? styles.selected : ""
                      }`}
                    ></div>
                  </div>
                  <div className={styles.selectortext}>Admin</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.Box2}>
          <div className={styles.Topdivide}>
            <input
              type="text"
              className={styles.username}
              placeholder="Enter Username"
              value={username}
              onChange={handleUsernameChange}
              pattern="[A-Za-z]*"
            />
            <input
              type="email"
              className={styles.username}
              placeholder="Enter Email"
              value={email}
              onChange={handleEmailChange}
            />
            <input
              type="password"
              className={styles.password}
              placeholder="Enter Password"
              value={password}
              onChange={handlePasswordChange}
              inputMode="numeric"
              pattern="[0-9]*"
            />
          </div>
          <div className={styles.bottomdivide}>
            <div className={styles.lbox1}>I am a</div>
            <div className={styles.rbox1}>
              <div className={styles.selector1}>
                <div
                  className={styles.option1}
                  onClick={() => handleGenderSelect("male")}
                >
                  <div className={styles.ballcontainer1}>
                    <div
                      className={`${styles.ball1} ${
                        gender === "male" ? styles.selected1 : ""
                      }`}
                    ></div>
                  </div>
                  <div className={styles.selectortext1}>Male</div>
                </div>
                <div
                  className={styles.option1}
                  onClick={() => handleGenderSelect("female")}
                >
                  <div className={styles.ballcontainer1}>
                    <div
                      className={`${styles.ball1} ${
                        gender === "female" ? styles.selected1 : ""
                      }`}
                    ></div>
                  </div>
                  <div className={styles.selectortext1}>Female</div>
                </div>
              </div>
            </div>
          </div>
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
            className={`${styles.Goback} ${
              isAnimatingGoBack ? styles.ScaleAnimation : ""
            }`}
            onClick={handleGoBack}
          >
            Go Back
          </div>
        </div>
        {/* Display error or success message */}
        {error && <div className={styles.Error}>{error}</div>}
        {success && <div className={styles.Success}>{success}</div>}
      </div>
    </div>
  );
};

export default SignupPage;
