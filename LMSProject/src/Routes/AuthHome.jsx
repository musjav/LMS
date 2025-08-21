// import React from "react";

// import { Navigate, Outlet } from "react-router-dom";

// const AuthHome = () => {
//   return localStorage.getItem("userId") ?
  
//   <Outlet /> : <Navigate to="/login" />;
// };

// export default AuthHome;

import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../config/firebase";

const AuthHome = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div>Loading...</div>;
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default AuthHome;
