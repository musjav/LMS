// import React, { useEffect, useState } from "react";
// import { doc, getDoc, updateDoc } from "firebase/firestore";
// import { db } from "../config/firebase";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from '../Components/SideNav'
// const EditUser = () => {
//     const { type, id } = useParams();
//     console.log("Params:", { type, id });
//     // should now show { type: "students", id: "FbKbfW80uxbn3d1V0KSU" }


//     const [user, setUser] = useState({
//         name: "",
//         lastName: "",
//         gender: "",
//         phone: "",
//         email: "",
//         grade: "",
//         section: "",
//         password: "",
//         confirmPassword: ""
//     });
//     // const { type } = useParams(); // 👈 "students", "teachers", type etc.
//     // ✅ fetch only that user by id
//     console.log("Params =>", type, id); // Debug
//     useEffect(() => {
//         const fetchUser = async () => {
//             if (!id || !type) {
//                 console.error("Missing route params", { id, type });
//                 return;
//             }
//             try {
//                 const userRef = doc(db, type, id);
//                 const userSnap = await getDoc(userRef);
//                 if (userSnap.exists()) {
//                     setUser({ id: userSnap.id, ...userSnap.data() });
//                 } else {
//                     console.log("User not found");
//                 }
//             } catch (error) {
//                 console.error("Error fetching user:", error);
//             }
//         };
//         fetchUser();
//     }, [id, type]);


//     const handleChange = (e) => {
//         const { name, value } = e.target;

//         setUser((prev) => ({ ...prev, [name]: value }));
//     };

//     const navigate = useNavigate()
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (!user.password || !user.confirmPassword) {
//             alert("Both the password fields are required");
//             // message.textContent = "";
//             return;
//         }
//         if (user.password === user.confirmPassword) {
//             // message.textContent = "Passwords Match";
//             // message.style.backgroundColor = "#1dcd59";

//             try {
//                 const userRef = doc(db, type, id);
//                 await updateDoc(userRef, {
//                     name: user.name,
//                     lastName: user.lastName,
//                     gender: user.gender,
//                     phone: user.phone,
//                     email: user.email,

//                     grade: user.grade,
//                     section: user.section,
//                     password: user.password,
//                     confirmPassword: user.confirmPassword
//                 });
//                 console.log("User updated successfully");

//                 navigate("/list/students")
//             } catch (error) {
//                 console.error("Error updating user:", error);

//             }
//         }
//         else {
//             <p className="text-red">
//                 "Passwords Don't Match";
//             </p>

//             console.log("password didnt match");

//         };
//     }
//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
//             <Navbar />

//             <form
//                 className="max-w-md w-full flex flex-col bg-gray-900 p-6 rounded-lg shadow-md"
//                 onSubmit={handleSubmit}
//             >
//                 {/* Name Fields */}
//                 <div className="grid md:grid-cols-2 md:gap-6">
//                     <div className="relative z-0 w-full mb-5 group">
//                         <input
//                             name="name"
//                             value={user.name || ""}
//                             onChange={handleChange}
//                             type="text"
//                             className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 
//                border-gray-300 appearance-none focus:outline-none focus:ring-0 
//                focus:border-blue-600 peer"
//                             placeholder=" "
//                             required
//                         />
//                         <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500">
//                             First name
//                         </label>
//                     </div>
//                     <div className="relative z-0 w-full mb-5 group">
//                         <input
//                             name="lastName"
//                             value={user.lastName || ""}
//                             onChange={handleChange}
//                             type="text"
//                             className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                             placeholder=" "
//                             required
//                         />
//                         <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                             Last name
//                         </label>
//                     </div>
//                 </div>

//                 {/* Phone + Gender */}
//                 <div className="grid md:grid-cols-2 md:gap-6">
//                     <div className="relative z-0 w-full mb-5 group">
//                         <input
//                             name="phone"
//                             value={user.phone || "+92"}
//                             onChange={handleChange}
//                             type="tel"
//                             className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                             placeholder=" "
//                             required
//                             maxLength={12}
//                         />
//                         <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                             Phone number (+92)
//                         </label>
//                     </div>

//                     <div className="w-full mb-5">
//                         <span className="block text-sm font-medium text-gray-400 mb-2">
//                             Gender
//                         </span>
//                         <div className="flex space-x-3">
//                             {["male", "female"].map((g) => (
//                                 <label
//                                     key={g}
//                                     className="flex items-center px-3 py-1.5 rounded-md border border-gray-500 text-gray-300 cursor-pointer hover:border-blue-500 transition text-sm"
//                                 >
//                                     <input
//                                         type="radio"
//                                         name="gender"
//                                         value={g || ""}
//                                         checked={user.gender === g}
//                                         onChange={handleChange}
//                                         className="hidden peer"
//                                     />
//                                     <span className="peer-checked:text-white peer-checked:bg-blue-600 px-3 py-1 rounded-md capitalize">
//                                         {g}
//                                     </span>
//                                 </label>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Email + Grade + Section */}
//                 <div className="grid md:grid-cols-1 md:gap-6">
//                     <div className="relative z-0 w-full mb-5 group">
//                         <input
//                             name="email"
//                             value={user.email || ""}
//                             onChange={handleChange}
//                             type="email"
//                             className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                             placeholder=" "
//                             required
//                         />
//                         <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                             Email address
//                         </label>
//                     </div>

//                 </div>

//                 {/* Section */}
//                 <div className="grid md:grid-cols-1 md:gap-3">
//                     <div className="relative z-0 w-full mb-5 group ">
//                         <input
//                             name="grade"
//                             value={user.grade || ""}
//                             onChange={handleChange}
//                             type="number"
//                             min="1"
//                             max="12"
//                             className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                             placeholder=" "
//                             required
//                             maxLength={2}

//                         />
//                         <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                             Class Grade
//                         </label>
//                     </div>
//                 </div>

//                 <div className="relative z-0 w-full mb-5 group">
//                     <input
//                         name="section"
//                         value={user.section || ""}
//                         onChange={handleChange}
//                         type="text"
//                         className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                         placeholder=" "
//                         required
//                     />
//                     <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                         Class Section
//                     </label>
//                 </div>

//                 {/* Password Fields */}
//                 <div className="relative z-0 w-full mb-5 group">
//                     <input
//                         type="password" id="password" placeholder=""
//                         name="password"
//                         value={user.password || ""}
//                         onChange={handleChange}

//                         className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"

//                         required
//                     />
//                     <label for="password" className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                         Password
//                     </label>
//                 </div>

//                 <div className="relative z-0 w-full mb-5 group">
//                     <input
//                         type="password"
//                         id="cnfrm-password"
//                         name="confirmPassword"
//                         value={user.confirmPassword || ""}
//                         onChange={handleChange}
//                         className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                         placeholder=" "
//                         required
//                     />
//                     <label for="cnfrm-password" className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
//                origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
//                peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500   ">
//                         Confirm password
//                     </label>
//                 </div>

//                 {/* Submit */}
//                 <button
//                     type="submit"
//                     className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
//                 >
//                     Register
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default EditUser;
import React, { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../Components/SideNav";
import { formConfigs } from "../InputConfigs/firebaseConfigs"; // <- Import here


const EditUser = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const config = formConfigs[type];

  useEffect(() => {
    const fetchUser = async () => {
      if (!type || !id) return;
      try {
        const userRef = doc(db, config.collection, id);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) setUser({ id: userSnap.id, ...userSnap.data() });
        else console.log("User not found");
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    if (config) fetchUser();
  }, [id, type, config]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (config.fields.some(f => f.name === "password" || f.name === "confirmPassword")) {
      if (!user.password || !user.confirmPassword) {
        alert("Both password fields are required");
        return;
      }
      if (user.password !== user.confirmPassword) {
        alert("Passwords don't match");
        return;
      }
    }

    try {
      const userRef = doc(db, config.collection, id);
      const updatedData = {};
      config.fields.forEach(f => {
        if (user[f.name] !== undefined) updatedData[f.name] = user[f.name];
      });
      await updateDoc(userRef, updatedData);
      console.log("User updated successfully");
      navigate(`/list/${type}`);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  if (!config) return <p className="text-red-500">No form config found for {type}</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <Navbar />
      <form className="max-w-md w-full flex flex-col bg-gray-900 p-6 rounded-lg shadow-md" onSubmit={handleSubmit}>
        {config.fields.map((field) => (
          <div key={field.name} className="relative z-0 w-full mb-5 group">
            {field.type === "radio" && field.options ? (
              <div>
                <span className="block text-sm text-gray-400 mb-2">{field.label}</span>
                <div className="flex gap-3">
                  {field.options.map((opt) => (
                    <label key={opt} className="flex items-center px-3 py-1.5 rounded-md border border-gray-500 text-gray-300 cursor-pointer hover:border-blue-500">
                      <input
                        type="radio"
                        name={field.name}
                        value={opt}
                        checked={user[field.name] === opt}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <span className="peer-checked:bg-blue-600 peer-checked:text-white px-3 py-1 rounded-md capitalize">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <input
                  name={field.name}
                  value={user[field.name] || ""}
                  onChange={handleChange}
                  type={field.type}
                  maxLength={field.maxlength || undefined}
                  required={field.required}
                  className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                />
                <label className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-500">
                  {field.label}
                </label>
              </>
            )}
          </div>
        ))}
        <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
          Save
        </button>
      </form>
    </div>
  );
};

export default EditUser;

