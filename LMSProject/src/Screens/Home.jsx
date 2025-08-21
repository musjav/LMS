import React, { useEffect } from "react";
import SideNav from "../Components/SideNav";
import { auth } from "../config/firebase";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../Store/Slices/LoginSignUp";

const Home = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  // Sync Firebase auth with Redux
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        const userObj = {
          uid: user.uid,
          name: user.displayName || "",
          email: user.email,
        };
        dispatch(setUser(userObj));
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  if (!user) return <div>Loading user...</div>;

  return (
    <>
      <SideNav />

      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black px-4">
        <div className="backdrop-blur-xl bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-2xl shadow-2xl p-10 max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-6">
            Welcome to Our Learning Management System
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-4">
            Your personalized space to learn, grow, and achieve excellence.
          </p>
          <p className="text-lg md:text-xl text-gray-100 mb-4">
            Explore courses, track progress, and unlock your true potential.
          </p>
          <p className="text-lg md:text-xl text-gray-100">
            Begin your journey today — where knowledge meets opportunity.
          </p>
        </div>
      </div>
    </>
  );
};

export default Home;
