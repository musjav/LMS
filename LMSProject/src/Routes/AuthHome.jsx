import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../config/firebase";
import firebase from "firebase/compat/app";

const AuthHome = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
      // console.log(firebaseUser);
    });
    
    return () => unsubscribe();
  }, []);
  

  if (loading) return <div>Loading...</div>;
  const localId = localStorage.getItem("userId");
  // ✅ User must exist in Firebase AND localStorage
  return user && localId ? <Outlet /> :
       <Navigate to="/login" replace />;
};

export default AuthHome;

// // import React from "react";
// // import { Navigate, Outlet } from "react-router-dom";
// // const AuthHome = () => {
// //   return localStorage.getItem("userId") ?
// //   <Outlet /> : <Navigate to="/login" />;
// // };
// // export default AuthHome;
// import React, { useEffect, useState } from "react";
// import { Navigate, Outlet } from "react-router-dom";
// import { auth } from "../config/firebase";
// const AuthHome = () => {
//   const [loading, setLoading] = useState(true);
//   const [user, setUser] = useState(null);
//   useEffect(() => {
//     const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
//       setUser(firebaseUser);
//       setLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);
//   if (loading) return <div>Loading...</div>;
//   // return user ? <Outlet /> : <Navigate to="/login" />;
//   // ✅ If logged in AND localStorage exists → send to home
//   const localId = localStorage.getItem("userId");
//   // ✅ Only allow logged in users to see `/`
//   return user && localId ? (
//     <Outlet />
//   ) :
//       (
//         <Navigate to="/login" replace />
//       );
// };
// export default AuthHome;


