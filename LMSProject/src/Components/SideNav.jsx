import React, { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";
import { logoutUser } from '../Store/Slices/LoginSignUp'
import { useDispatch } from "react-redux";
import { auth, db } from "../config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import logo from '../../src/assets/LMSIcon.jpg'
const SidebarItem = ({ title, icon, submenu }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <li>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center w-full p-2 text-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
      >
        {icon}
        <span className="flex-1 ms-3 text-left">{title}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-90" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {isOpen && submenu?.length > 0 && (
        <ul className="pl-8 mt-1 space-y-1">
          {submenu.map((item, idx) => (
            <li key={idx}>
              <Link
                to={item.to}
                className="block p-2 text-gray-700 rounded hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

const SideNav = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // profile menu
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // sidebar toggle for mobile

  // Menu configuration
  const menuItems = [
    {
      title: "Student Dashboard",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 22 21"
        >
          <path d="M16.975 11H10V4.025A1 1 0 008.934 3.027 8.5 8.5 0 1018 12a.999.999 0 00-1.025-1h.002z" />
          <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0011 1.02V10h8.975A1 1 0 0021 9.065c.013-.188.028-.374.028-.565A8.51 8.51 0 0012.5 0z" />
        </svg>
      ),
      submenu: [
        { label: "Student List", to: "/list/students" },
        { label: "Student Registration", to: "/registration/students" },
      ],
    },
    {
      title: "Teacher Dashboard",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 0L2 5v10l8 5 8-5V5l-8-5z" />
        </svg>
      ),
      submenu: [
        { label: "Teachers List", to: "/list/teachers" },
        { label: "Teacher Registration", to: "/registration/teachers" },
      ],
    },
    {
      title: "Subject Management",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Subjects Available", to: "/list/subjects" },
        { label: "Register For Specific Subjects", to: "/registration/subjects" },
      ],
    },
    {
      title: "Syllabus",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Syllabus", to: "/list/syllabus" },
        { label: "Request To Add Syllabus", to: "/registration/syllabus" },
      ],
    },
    {
      title: "School Management",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Students", to: "/list/students" },
        { label: "Faculty", to: "/list/teachers" },
      ],
    },
    {
      title: "Class",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "New Classes Available", to: "/list/class" },
        { label: "Register in New Class", to: "/registration/class" },
      ],
    },
    {
      title: "Fees",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Fees Structure", to: "/feestructure" },
        { label: "Fees Voucher", to: "/voucher" },
        { label: "Fees Submission", to: "/choosevoucher" },
      ],
    },
    {
      title: "Admission",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Take Addmission", to: "/registration/students" },

      ],
    },
    {
      title: "Exams",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Exams Schedule", to: "/list/exam" },
        { label: "Exams Syllabus", to: "/list/syllabus" },
       
      ],
    },
    {
      title: "Results",
      icon: (
        <svg
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
        </svg>
      ),
      submenu: [
        { label: "Results", to: "/result" },
       
      ],
    },
  ];
  const dispatch = useDispatch();
  const signOut = (e) => {
    e.preventDefault();
    dispatch(logoutUser({}));
  };


const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const uid = user.uid;
        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setUserData({
            name: data.name || "No Name",
            email: data.email || "No Email",
            photo: user.photoURL || "/default-profile.png",
          });
        } else {
          console.log("No user data found in Firestore!");
        }
      } else {
        setUserData(null); // no user logged in
      }
    });

    return () => unsubscribe(); // cleanup listener
  }, []);

  if (!userData) return <div className="flex items-center justify-center min-h-screen">
  <div className="w-16 h-16 border-4 border-white/30 border-t-blue-500 rounded-full animate-spin backdrop-blur-sm"></div>
</div>;

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {/* Sidebar Toggle Button */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:visible hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  aria-hidden="false"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    clipRule="evenodd"
                    fillRule="evenodd"
                    d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                  />
                </svg>
              </button>

              <Link to={"/"} className="flex ms-2 md:me-24">
                <img
                  src={logo}
                  className="h-12 w-12 rounded-full me-3 object-cover"
                  alt="FlowBite Logo"
                />

                <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap dark:text-white">
                  MusJav's LMS
                </span>
              </Link>
            </div>

            {/* Profile Button */}
            <div className="relative ms-3">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300"
              >
                <img
                  className="w-8 h-8 rounded-full"
                  // src="https://static.vecteezy.com/system/resources/previews/003/715/527/non_2x/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-vector.jpg"
                 src={userData.photo}
                  alt="user"
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-10 z-50 bg-white divide-y divide-gray-100 rounded shadow dark:bg-gray-700">
                  <div className="px-4 py-3">
                    <p className="text-sm text-gray-900 dark:text-white">
                      Name: {userData.name}
                    </p>
                    <p className="text-sm font-medium text-gray-900 truncate dark:text-gray-300">
                      Email:{userData.email}
                    </p>
                  </div>
                  <ul className="py-1">
                    <li>
                      <Link to={"/"} className="text-white 
                      block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600">
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600">
                        Settings
                      </a>
                    </li>
                    <li>
                      <button onClick={signOut} className="text-white block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600">
                        Sign out
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 bg-white border-r dark:bg-gray-800 transform transition-transform 
${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        }`}
      >
        <div className="h-full px-3 pb-4 overflow-y-auto">
          <ul className="space-y-2 font-medium">
            {menuItems.map((menu, idx) => (
              <SidebarItem
                key={idx}
                title={menu.title}
                icon={menu.icon}
                submenu={menu.submenu}
              />
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default SideNav;
