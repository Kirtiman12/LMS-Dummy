import React, { useState, useContext, useEffect } from "react";
import styles from "./AdminDashboard.module.css";
import { UserContext } from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const { user, setUser } = useContext(UserContext);
  const [activeCapsule, setActiveCapsule] = useState("");
  const [showChanger, setShowChanger] = useState("");
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [instructors, setInstructors] = useState([""]);
  const [editMode, setEditMode] = useState(null);
  const [editCourseName, setEditCourseName] = useState("");
  const [selectedInstructor, setSelectedInstructor] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [assignedInstructors, setAssignedInstructors] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalInstructors, setTotalInstructors] = useState(0);
  const [genderBreakdown, setGenderBreakdown] = useState({
    male: 0,
    female: 0,
  });

  const navigate = useNavigate();

  // -----------fetchTotalCourses , TotalInstrictors Based on Gender-----------

  useEffect(() => {
    const fetchTotalCourses = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/courses/count");
        if (!response.ok) throw new Error("Failed to fetch total courses");
        const totalCourses = await response.json();
        setTotalCourses(totalCourses);
      } catch (error) {
        console.error("Error fetching total courses:", error);
      }
    };

    const fetchTotalInstructors = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/instructors/count"
        );
        if (!response.ok) throw new Error("Failed to fetch total instructors");
        const { count } = await response.json();
        setTotalInstructors(count);
      } catch (error) {
        console.error("Error fetching total instructors:", error);
      }
    };

    const fetchGenderBreakdown = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/instructors/gender-breakdown"
        );
        if (!response.ok) throw new Error("Failed to fetch gender breakdown");
        const breakdown = await response.json();
        setGenderBreakdown(breakdown);
      } catch (error) {
        console.error("Error fetching gender breakdown:", error);
      }
    };

    fetchTotalCourses();
    fetchTotalInstructors();
    fetchGenderBreakdown();

    const intervalIdCourses = setInterval(fetchTotalCourses, 10000);
    const intervalIdInstructors = setInterval(fetchTotalInstructors, 10000);
    const intervalIdGender = setInterval(fetchGenderBreakdown, 10000);

    return () => {
      clearInterval(intervalIdCourses);
      clearInterval(intervalIdInstructors);
      clearInterval(intervalIdGender);
    };
  }, []);

  const handleLogout = () => {
    const capsule4 = document.querySelector(`.${styles.capsule4}`);
    capsule4.classList.add(styles.animate);
    // Remove the animation class after the animation duration
    setTimeout(() => {
      capsule4.classList.remove(styles.animate);
      setUser(null); // Clear user context
      navigate("/login"); // Redirect to login page
    }, 600); // Match the duration of the animation
  };

  const handleButtonPress = (event, callback, id) => {
    event.stopPropagation();
    event.target.classList.add(styles.animateButtonPress);
    setTimeout(() => {
      event.target.classList.remove(styles.animateButtonPress);
      callback(id); // Ensure the ID is passed to the callback
    }, 400);
  };

  const createCourse = () => {
    const courseCode = generateCourseCode();
    const newCourse = {
      name: courseName,
      description: "New Course",
      courseCode,
    };
    fetch("http://localhost:3000/api/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newCourse),
    })
      .then((response) => response.json())
      .then((newCourse) => {
        setCourses([...courses, newCourse]);
        setCourseName(""); // Clear input field after creating course
      })
      .catch((error) => console.error("Error creating course:", error));
  };

  const generateCourseCode = () => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let courseCode = "";
    for (let i = 0; i < 6; i++) {
      courseCode += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return courseCode;
  };

  const removeInstructor = (id) => {
    fetch(`/api/instructors/${id}`, {
      method: "DELETE",
    }).then(() => {
      setInstructors(instructors.filter((instructor) => instructor.id !== id));
    });
  };

  const deleteCourse = (id) => {
    fetch(`http://localhost:3000/api/courses/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setCourses(courses.filter((course) => course.id !== id)); // Remove course from state
      })
      .catch((error) => console.error("Error deleting course:", error));
  };

  const toggleEditMode = (id, name) => {
    if (editMode === id) {
      setEditMode(null); // Exit edit mode if already in edit mode
    } else {
      setEditMode(id); // Enter edit mode
      setEditCourseName(name); // Set the course name for editing
    }
  };

  const saveCourseName = (id) => {
    fetch(`http://localhost:3000/api/courses/${id}`, {
      // Ensure correct URL and port
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: editCourseName }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.text(); // Use .text() instead of .json() to handle potential empty responses
      })
      .then((text) => {
        return text ? JSON.parse(text) : {}; // Parse the text if it's not empty
      })
      .then((updatedCourse) => {
        setCourses(
          courses.map((course) => (course.id === id ? updatedCourse : course))
        );
        setEditMode(null); // Exit edit mode
      })
      .catch((error) => console.error("Error updating course:", error));
  };

  useEffect(() => {
    fetch("http://localhost:3000/api/courses")
      .then((response) => response.json())
      .then((data) => setCourses(data));

    fetch("/api/instructors")
      .then((response) => response.json())
      .then((data) => setInstructors(data));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/api/courses")
      .then((response) => response.json())
      .then((data) => setCourses(data));

    fetch("http://localhost:3000/api/instructors")
      .then((response) => response.json())
      .then((data) => setInstructors(data));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/api/instructors")
      .then((response) => response.json())
      .then((data) => setInstructors(data));
  }, []);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/courses");
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    const fetchInstructors = async () => {
      try {
        const response = await fetch("/api/instructors");
        const data = await response.json(); // Assuming the endpoint returns valid JSON now
        setInstructors(data);
      } catch (error) {
        console.error("Error fetching instructors:", error);
      }
    };

    fetchCourses();
    fetchInstructors();
  }, []);

  const fetchAllInstructors = () => {
    fetch(`http://localhost:3000/api/instructors`)
      .then((response) => response.json())
      .then((data) => setInstructors(data))
      .catch((error) =>
        console.error("Error fetching instructor data:", error)
      );
  };

  // Call this function in useEffect
  useEffect(() => {
    fetchAllInstructors();
  }, []);

  const handleInstructorSelect = (name) => {
    const selectedInstructor = instructors.find(
      (instructor) => instructor.name === name
    );
    if (selectedInstructor) {
      fetch(`http://localhost:3000/api/instructors/${selectedInstructor.id}`)
        .then((response) => response.json())
        .then((data) => {
          setSelectedInstructorDetails(data); // Set the fetched data to state or handle it as needed
        })
        .catch((error) =>
          console.error("Error fetching instructor data:", error)
        );
    }
  };

  const assignInstructorToCourse = (courseId, instructorId) => {
    fetch(
      `http://localhost:3000/api/courses/${courseId}/assign-instructor/${instructorId}`,
      {
        method: "POST",
      }
    )
      .then((response) => response.json())
      .then((updatedCourse) => {
        setCourses(
          courses.map((course) =>
            course.id === courseId ? updatedCourse : course
          )
        );
      })
      .catch((error) => console.error("Error assigning instructor:", error));
  };

  const handleSend = (id) => {
    // Existing send functionality
    // ...

    // Assign instructor to course
    const courseId = courses.find((course) => course.name === courseName)?.id;
    const instructorId = instructors.find(
      (instructor) => instructor.name === selectedInstructor
    )?.id;

    if (courseId && instructorId) {
      assignInstructorToCourse(courseId, instructorId)
        .then(() => {
          const courseName = courses.find(
            (course) => course.id === courseId
          ).name;
          setAssignmentMessage(
            `${selectedInstructor} is assigned to ${courseName}`
          );
          setIsAssigned(true);

          // Add assigned instructor to the list
          const assignedInstructor = {
            id: instructorId,
            name: selectedInstructor,
            courseName,
          };
          setAssignedInstructors([...assignedInstructors, assignedInstructor]);

          // Proceed with existing functionality
          const newCourse = {
            name: courseName,
            description: "New Course",
          };

          return fetch("http://localhost:3000/api/courses", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(newCourse),
          });
        })
        .then((response) => response.json())
        .then((createdCourse) => {
          setCourses([...courses, createdCourse]);
        })
        .catch((error) => console.error("Error:", error));
    }
  };

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelect = (name) => {
    setSelectedInstructor(name);
    setIsDropdownOpen(false);
  };

  return (
    <>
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
              <img src="/Adminpanel/Home.png" draggable={false} />
            </div>
            <div
              className={`${styles.Rbox1} ${
                activeCapsule === "capsule1" ? styles.activeText : ""
              }`}
            >
              Dashboard
            </div>
          </div>
          {/* ----------capsule2---------- */}
          <div
            className={`${styles.capsule2} ${
              activeCapsule === "capsule2" ? styles.activeCapsule2 : ""
            }`}
            onClick={() => setActiveCapsule("capsule2")}
          >
            <div className={styles.Lbox2}>
              <img src="/Adminpanel/Course.png" draggable={false} />
            </div>
            <div
              className={`${styles.Rbox2} ${
                activeCapsule === "capsule2" ? styles.activeText : ""
              }`}
            >
              Manage Courses
            </div>
          </div>
          {/* ----------capsule3---------- */}
          <div
            className={`${styles.capsule3} ${
              activeCapsule === "capsule3" ? styles.activeCapsule3 : ""
            }`}
            onClick={() => setActiveCapsule("capsule3")}
          >
            <div className={styles.Lbox3}>
              <img src="/Adminpanel/Notice.png" draggable={false} />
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
              <img src="/Adminpanel/Logout.png" draggable={false} />
            </div>
            <div className={styles.Rbox4}>Logout</div>
          </div>
        </div>

        {/* ---------------------Other Dashchanger Components------------------------ */}
        <div className={styles.Dashchanger}>
          <div className={styles.Topbox}>
            {user ? `Hello Admin, ${user.name} !` : "Hello, Admin!"}
          </div>
          {/* ------------------Changer1-------------------- */}
          {activeCapsule === "capsule1" && (
            <div
              className={`${styles.Changer1} ${
                activeCapsule === "capsule1" ? styles.showChanger : ""
              }`}
            >
              <div className={styles.Bottombox}>
                <div className={styles.leftcontent}>
                  <div className={styles.leftbox1}>
                    <div className={styles.subtop}>Total Number of Courses</div>
                    <div className={styles.subottom}>{totalCourses}</div>
                  </div>
                  <div className={styles.leftbox2}>
                    <div className={styles.Tbox}>
                      <div className={styles.Teacherinfo}>
                        Total Number <br /> of Teachers
                      </div>
                      <div className={styles.Teachercount}>
                        {totalInstructors}
                      </div>
                    </div>
                    <div className={styles.Lbox}>
                      <div className={styles.female}>
                        <div className={styles.fe1}>
                          <img src="/Adminpanel/Female.png" draggable={false} />
                        </div>
                        <div className={styles.fe2}>
                          {genderBreakdown.female}
                        </div>
                      </div>
                      <div className={styles.male}>
                        <div className={styles.ma1}>{genderBreakdown.male}</div>
                        <div className={styles.ma2}>
                          <img src="/Adminpanel/Male.png" draggable={false} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.rightcontent}>
                  <div className={styles.Topperbox1}>
                    <div className={styles.sub1}>Average Duration</div>
                    <div className={styles.sub2}>
                      <div className={styles.time}>97</div>
                      <div className={styles.hours}>hours</div>
                    </div>
                  </div>
                  <div className={styles.Topperbox2}>
                    <div className={styles.headerbox}>
                      <div className={styles.capsule}>Notice Board</div>
                    </div>
                    <div className={styles.footerbox}>
                      <div className={styles.footer1}>
                        <div className={styles.innerfoot1}>
                          <div className={styles.footheader1}>Viewership</div>
                          <div className={styles.foothero1}>
                            37 <sup className={styles.sup}>%</sup>
                          </div>
                        </div>
                      </div>
                      <div className={styles.footer2}>
                        <div className={styles.innerfoot2}>
                          <div className={styles.footheader2}>Response</div>
                          <div className={styles.foothero2}>
                            24 <sup className={styles.sup}>%</sup>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* ------------------Changer2-------------------- */}
          {activeCapsule === "capsule2" && (
            <div
              className={`${styles.Changer2} ${
                activeCapsule === "capsule2" ? styles.showChanger : ""
              }`}
            >
              <div className={styles.Boxkeeper}>
                <div className={styles.Upperbox}>
                  <div className={styles.upper}>COURSES</div>
                  <div className={styles.upper}>INSTRUCTOR</div>
                </div>
                <div className={styles.Lowerbox}>
                  <div className={styles.Lowercard}>
                    <div className={styles.Lower1}>
                      <div className={styles.Maincard}>
                        <div className={styles.Topleft}>
                          <div className={styles.textarea1}>
                            {" "}
                            <textarea
                              className={styles.message}
                              type="Text"
                              placeholder="Create a course here..."
                              required
                              style={{ resize: "none" }}
                              value={courseName}
                              onChange={(e) => setCourseName(e.target.value)}
                            />
                          </div>
                          {/* Custom Dropdown */}
                          <div className={styles.Instructordrop}>
                            <div className={styles.dropdown}>
                              <div
                                className={styles.dropdownToggle}
                                onClick={toggleDropdown}
                              >
                                <div className={styles.droptext}>
                                  {selectedInstructor === "All"
                                    ? "Assign Your Instructor"
                                    : selectedInstructor}
                                </div>
                                <div className={styles.dropicon}>
                                  <img
                                    src="/Adminpanel/Drop.png"
                                    draggable={false}
                                  />
                                </div>
                              </div>
                              {isDropdownOpen && (
                                <div className={styles.dropdownMenu}>
                                  <div
                                    className={styles.dropdownItem}
                                    onClick={() => handleSelect("All")}
                                  >
                                    All
                                  </div>
                                  {instructors.map((instructor) => (
                                    <div
                                      key={instructor.id}
                                      className={styles.dropdownItem}
                                      onClick={() =>
                                        handleSelect(instructor.name)
                                      }
                                    >
                                      {instructor.name}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          {/* End Custom Dropdown */}
                        </div>
                        <div className={styles.Bottomleft}>
                          <div
                            className={styles.send}
                            onClick={(e) =>
                              handleButtonPress(e, createCourse, handleSend)
                            }
                          >
                            <img
                              src="/Instructorpanel/Send.png"
                              draggable={false}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles.Lower2}>
                      <div className={styles.coursebox}>
                        {courses.map((course) => (
                          <div key={course.id} className={styles.coursekeeper}>
                            <div className={styles.mainkeeper1}>
                              <div
                                className={`${styles.coursename} ${
                                  editMode === course.id ? styles.editMode : ""
                                }`}
                              >
                                {editMode === course.id ? (
                                  <>
                                    <textarea
                                      value={editCourseName}
                                      onChange={(e) =>
                                        setEditCourseName(e.target.value)
                                      }
                                      className={styles.editTextarea}
                                      placeholder="Edit Course Name..."
                                    />
                                    <img
                                      src="/Adminpanel/Save.png"
                                      draggable={false}
                                      onClick={(e) =>
                                        handleButtonPress(
                                          e,
                                          saveCourseName,
                                          course.id
                                        )
                                      }
                                    />
                                  </>
                                ) : (
                                  course.name
                                )}
                              </div>

                              <div className={styles.icons}>
                                <img
                                  src="/Adminpanel/Trash.png"
                                  draggable={false}
                                  onClick={(e) =>
                                    handleButtonPress(
                                      e,
                                      deleteCourse,
                                      course.id
                                    )
                                  }
                                />
                                <img
                                  src="/Adminpanel/Edit.png"
                                  draggable={false}
                                  onClick={(e) =>
                                    handleButtonPress(e, () =>
                                      toggleEditMode(course.id, course.name)
                                    )
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className={styles.instructorbox}>
                        {instructors.map((instructor) => (
                          <div
                            key={instructor.id}
                            className={styles.instructorkeeper}
                          >
                            <div className={styles.mainkeeper2}>
                              <div className={styles.instructorname}>
                                {instructor.name} is assigned to{" "}
                                {instructor.courseName}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* ------------------Changer3-------------------- */}
          {activeCapsule === "capsule3" && (
            <div
              className={`${styles.Changer3} ${
                activeCapsule === "capsule3" ? styles.showChanger : ""
              }`}
            >
              <div className={styles.Boxkeeper3}>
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
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
