import React, { useState, useContext, useEffect } from "react";
import styles from "./InstructorDashboard.module.css";
import { UserContext } from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";

const InstructorDashboard = () => {
  const { user, setUser } = useContext(UserContext);
  const [activeCapsule, setActiveCapsule] = useState("");
  const [showChanger, setShowChanger] = useState("");
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [instructors, setInstructors] = useState([]);
  const navigate = useNavigate();
  const [courseCode, setCourseCode] = useState("");
  const [popupMessage, setPopupMessage] = useState(""); // Track the popup message
  const [showPopup, setShowPopup] = useState(false); // Track the visibility of the popup
  const [notifications, setNotifications] = useState([]); // Track notifications

  const handleLogout = () => {
    const capsule4 = document.querySelector(`.${styles.capsule4}`);
    capsule4.classList.add(styles.animate);
    setTimeout(() => {
      capsule4.classList.remove(styles.animate);
      setUser(null); // Clear user context
      navigate("/login"); // Redirect to login page
    }, 600); // Match the duration of the animation
  };

  const handleButtonPress = (event, callback) => {
    event.target.classList.add(styles.animateButtonPress);
    setTimeout(() => {
      event.target.classList.remove(styles.animateButtonPress);
      callback();
    }, 200);
  };

  const assignInstructorToCourse = () => {
    if (courseCode) {
      fetch(
        `http://localhost:3000/api/courses/assign-instructor/${courseCode}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ instructorId: user.id }), // Assuming user.id is the instructor's ID
        }
      )
        .then((response) => response.json())
        .then((updatedCourse) => {
          setPopupMessage(`Successfully added to course ${updatedCourse.name}`);
          setShowPopup(true);
          setTimeout(() => setShowPopup(false), 3000); // Hide popup after 3 seconds
          setCourseCode(""); // Clear input field after assigning
          setNotifications([
            ...notifications,
            `Instructor ${user.name} added themselves to ${updatedCourse.name}`,
          ]);
        })
        .catch((error) => {
          setPopupMessage("Wrong course code");
          setShowPopup(true);
          setTimeout(() => setShowPopup(false), 3000); // Hide popup after 3 seconds
          console.error("Error assigning instructor:", error);
        });
    }
  };

  useEffect(() => {
    const socket = io("http://localhost:3000");
    socket.on("notification", (message) => {
      setNotifications((prevNotifications) => [...prevNotifications, message]);
    });

    return () => socket.disconnect(); // Clean up socket connection on component unmount
  }, []);

  return (
    <div className={styles.Landscapeview}>
      <div className={styles.Dashbox}>
        {/* ----------capsule1---------- */}
        <div
          className={`${styles.capsule1} ${
            activeCapsule === "capsule1" ? styles.activeCapsule1 : ""
          }`}
          onClick={() => setActiveCapsule("capsule1")}
        >
          <div className={styles.Lbox1}>
            <img src="/Instructorpanel/Home.png" draggable={false} />
          </div>
          <div
            className={`${styles.Rbox1} ${
              activeCapsule === "capsule1" ? styles.activeText : ""
            }`}
          >
            Dashboard
          </div>
        </div>
        {/* ----------capsule3---------- */}
        <div
          className={`${styles.capsule3} ${
            activeCapsule === "capsule2" ? styles.activeCapsule3 : ""
          }`}
          onClick={() => setActiveCapsule("capsule2")}
        >
          <div className={styles.Lbox3}>
            <img src="/Instructorpanel/Notice.png" draggable={false} />
          </div>
          <div
            className={`${styles.Rbox3} ${
              activeCapsule === "capsule3" ? styles.activeText : ""
            }`}
          >
            Notice Board
          </div>
        </div>
        {/* ----------capsule4---------- */}
        <div className={`${styles.capsule4}`} onClick={handleLogout}>
          <div className={styles.Lbox4}>
            <img src="/Instructorpanel/Logout.png" draggable={false} />
          </div>
          <div className={styles.Rbox4}>Logout</div>
        </div>
      </div>

      {/* ---------------------Other Dashchanger Components------------------------ */}
      <div className={styles.Dashchanger}>
        <div className={styles.Topbox}>
          {user ? `Hello Instructor, ${user.name} !` : "Hello, Instructor!"}
        </div>
        {/* ------------------Changer1-------------------- */}
        {activeCapsule === "capsule1" && (
          <div
            className={`${styles.Changer1} ${
              activeCapsule === "capsule1" ? styles.showChanger : ""
            }`}
          >
            <div className={styles.cardcontainer}>
              <div className={styles.header}>
                Add Yourself in a course with a course code
              </div>
              <div className={styles.coursecodebox}>
                <textarea
                  className={styles.message1}
                  type="Text"
                  placeholder=""
                  required
                  style={{ resize: "none" }}
                  onChange={(e) => setCourseCode(e.target.value)}
                  value={courseCode}
                />
              </div>
              <div className={styles.footer}>
                <img
                  src="/Instructorpanel/Send.png"
                  draggable={false}
                  onClick={(e) =>
                    handleButtonPress(e, assignInstructorToCourse)
                  }
                />
              </div>
            </div>
          </div>
        )}
        {/* Popup Message */}
        {showPopup && <div className={styles.popupMessage}>{popupMessage}</div>}
        {/* ------------------Changer2-------------------- */}
        {activeCapsule === "capsule2" && (
          <div
            className={`${styles.Changer2} ${
              activeCapsule === "capsule2" ? styles.showChanger : ""
            }`}
          >
            <div className={styles.Boxkeeper}>
              <div className={styles.Noticebox}>
                {notifications.map((notice, index) => (
                  <div className={styles.Mainoticebox} key={index}>
                    <div className={styles.Noticekeeper1}>
                      <div className={styles.bell}>
                        <img
                          src="/Instructorpanel/Bell.png"
                          draggable={false}
                        />
                      </div>
                      <div className={styles.Notice}>{notice}</div>
                      <div className={styles.Noticearea}>
                        <textarea
                          className={styles.message}
                          type="Text"
                          placeholder="Share Your Thoughts on this..."
                          style={{ resize: "none" }}
                        />
                      </div>
                    </div>
                    <div className={styles.Noticekeeper2}>
                      <div className={styles.reply}>
                        <img
                          src="/Instructorpanel/Reply.png"
                          draggable={false}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorDashboard;
