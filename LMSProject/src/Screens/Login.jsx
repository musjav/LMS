// import { auth, db } from "../config/firebase";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { signInWithEmailAndPassword } from 'firebase/auth/web-extension';
// import { useDispatch } from 'react-redux';
// import { Link, useNavigate } from "react-router-dom";
import { React, useState } from 'react'
import '../App.css'
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { googleAuth, loginUser } from "../Store/Slices/LoginSignUp";

const Login = () => {
    // // // ========use this if you dont want to use redux
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    // // Uncomment if you want to implement "Remember me" functionality

    // const [remember, setRemember] = useState(false);
    // const navigate = useNavigate();
    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     // Handle form submission logic here
    //     console.log('Form submitted:', { email, password, remember });
    //     // Add your login logic here
    //     signInWithEmailAndPassword(auth, email, password, remember)
    //         .then(async (userCredential) => {
    //             let Uid = userCredential.user.uid;
    //             localStorage.setItem('userId', Uid);
    //             const getData = await getDoc(doc(db, "users", Uid));
    //             console.log('User data retrieved successfully:', getData.data());
    //             localStorage.setItem("userData", JSON.stringify(getData.data()));
    //             console.log('user logged in successfully' + userCredential.user.uid);
    //             // You can redirect the user or perform other actions after successful login
    //             // Redirect to home page after successful login
    //             navigate('/');
    //         }).catch((error) => {
    //             console.error('Error logging in:', error);
    //             alert('Error logging in: ' + error.message);
    //         }
    //         );


    // }
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState("");
    const dispatch = useDispatch();
    // const navigate=useNavigate()

    const { isLoading, isError, errorMessage, isSuccess } = useSelector(
        (state) => state.auth
    );
    const handleLogin = (e) => {
        e.preventDefault();
        dispatch(loginUser({ email, password }));
        navigate("/", { replace: true });
   
    };

    const navigate = useNavigate()
    const handleGoogleLogin = () => {
        dispatch(googleAuth())
            .unwrap()
            .then((user) => {
                console.log("Google User:", user);
                console.log(user.uid);
                console.log("doneeeeee");
               const localstg = localStorage.getItem("userId")
                user && localstg ? navigate("/") :
                console.log("id cant get");

            })
            .catch((err) => {
                console.error("Login Failed:", err);
            });
    };
    return (

        <>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black px-4">
                <form
                    className="w-full max-w-sm backdrop-blur-xl bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 p-8 rounded-2xl shadow-2xl"
                    onSubmit={handleLogin}
                >
                    <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">
                        Welcome Back
                    </h2>

                    {/* Email Field */}
                    <div className="relative z-0 w-full mb-6 group">
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            id="email"
                            className="block py-2 px-0 w-full text-white placeholder-transparent bg-transparent border-0 border-b-2 border-white/40 focus:outline-none focus:border-blue-400 peer"
                            placeholder="Your email"
                            required
                        />
                        <label
                            htmlFor="email"
                            className="absolute text-sm text-gray-200 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-400"
                        >
                            Your Email
                        </label>
                    </div>

                    {/* Password Field */}
                    <div className="relative z-0 w-full mb-6 group">
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            id="password"
                            className="block py-2 px-0 w-full text-white placeholder-transparent bg-transparent border-0 border-b-2 border-white/40 focus:outline-none focus:border-blue-400 peer"
                            placeholder="Your password"
                            required
                        />
                        <label
                            htmlFor="password"
                            className="absolute text-sm text-gray-200 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-400"
                        >
                            Your Password
                        </label>
                    </div>

                    <div className="flex justify-end items-center mb-6">
                        <Link to={"/signup"} className="text-gray-200 text-sm hover:text-blue-400 transition">
                            Create a new account?
                        </Link>
                    </div>

                    <button
                        disabled={isLoading}
                        type="submit"
                        className="w-full text-white bg-blue-500/80 hover:bg-blue-600/90 font-medium rounded-lg text-sm px-5 py-2.5 text-center shadow-md backdrop-blur-sm transition"
                    >
                        Submit
                    </button>

                    {isError && (<>
                        <p className="mt-3 text-red-400 text-sm text-center">Invalid Email or Password!  </p>
                        <p className="mt-3 text-red-400 text-sm text-center">May be account didnt exist.So, <br /> create an account  </p>
                    </>
                    )}
                    <h1 className="mt-3 text-green-400 text-md text-center">OR</h1>
                    <button
                        onClick={handleGoogleLogin}
                        className="mt-4 w-full text-white bg-red-500/80 hover:bg-red-600/90 font-medium rounded-lg text-sm px-5 py-2.5 text-center shadow-md backdrop-blur-sm transition"
                    >
                        Sign in With Google
                    </button>
                </form>
            </div>
        </>

    )
}

export default Login;
