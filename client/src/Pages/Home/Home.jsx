import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";

const Home = () => {
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setIsClicked(true); // Start animation
    setTimeout(() => {
      navigate("/login"); // Redirect after animation
    }, 500); // Match the animation duration
  };

  return (
    <>
      <div className={styles.View2}>
        <div className={styles.View}>
          <div className={styles.Box1}>WELCOME</div>
          <div className={styles.Box2}>
            <div
              className={`${styles.button} ${isClicked ? styles.animate : ""}`}
              onClick={handleClick}
            >
              BEGIN
            </div>
          </div>
          <div className={styles.Box3}>
            This Home Assignment is created by Kirtiman Biswas
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
