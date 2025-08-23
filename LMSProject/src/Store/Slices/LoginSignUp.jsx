
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { auth, db } from "../../config/firebase";
// import {
//   createUserWithEmailAndPassword,
//   GoogleAuthProvider,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   signOut,
// } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// const initialState = {
//   user: null,
//   isLoading: false,
//   isError: false,
//   isSuccess: false,
//   errorMessage: "",
// };

// // Signup
// export const registerUser = createAsyncThunk(
//   "auth/registerUser",
//   async ({ name, email, password }, { rejectWithValue }) => {
//     try {
//       const userCredential = await createUserWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );
//       const uid = userCredential.user.uid;

//       const userObj = { name: name || "", email };
//       await setDoc(doc(db, "users", uid), userObj);

//       // localStorage.setItem("userId", uid);
//       // localStorage.setItem("user", JSON.stringify(userObj));

//       return { uid, ...userObj };
//     } catch (error) {
//       console.error("Firebase Error:", error);
//       return rejectWithValue(error.message);
//     }
//   }
// );
// // // // login signup with google
// import {  signInWithRedirect, getRedirectResult } from "firebase/auth";
// const googleProvider = new GoogleAuthProvider();

// export const googleAuth = createAsyncThunk(
//   "auth/googleAuth",
//   async (_, { rejectWithValue }) => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       const user = result.user;

//       // Save/update user in Firestore
//       const userObj = {
//         name: user.displayName || "",
//         email: user.email,
//       };
//       await setDoc(doc(db, "users", user.uid), userObj, { merge: true });

//       // Save to localStorage
//       localStorage.setItem("userId", user.uid);
//       localStorage.setItem("user", JSON.stringify(userObj));
//       // window.location.reload()

//       return { uid: user.uid, ...userObj };
//     } catch (error) {
//       console.error("Google Auth Error:", error);
//       return rejectWithValue(error.message);
//     }
//   }
// );



// // Login
// export const loginUser = createAsyncThunk(
//   "auth/loginUser",
//   async ({ email, password }, { rejectWithValue }) => {
//     try {
//       const res = await signInWithEmailAndPassword(auth, email, password);
//       const userObj = { uid: res.user.uid, email: res.user.email };

//       localStorage.setItem("userId", res.user.uid);
//       localStorage.setItem("user", JSON.stringify(userObj));
//       console.log("logged in");
//       // window.location.reload()
//       return userObj;
//     } catch (err) {
//       return rejectWithValue(err.message);
//     }
//   }
// );

// // Logout
// export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
//   await signOut(auth);
//   localStorage.removeItem("user");
//   localStorage.removeItem("userId");
//   // window.location.reload()

//   return true; // return a value so we know it's done
// });


// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logout(state) {
//       state.user = null;
//       localStorage.removeItem("user");
//       localStorage.removeItem("userId");
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Signup
//       .addCase(registerUser.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = "";
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isSuccess = true;
//         state.user = action.payload;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage = action.payload;
//       })
//       // Login
//       .addCase(loginUser.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = "";
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isSuccess = true;
//         state.user = action.payload;   // <--- add this line
//       })

//       .addCase(loginUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage = action.payload;
//       })
//       // Logout
//       .addCase(logoutUser.fulfilled, (state) => {
//         state.user = null;
//       });
//   },
// });

// export const { logout } = authSlice.actions;
// export default authSlice.reducer;


// src/Store/Slices/LoginSignUp.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { auth, db, googleProvider } from "../../config/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const initialState = {
  user: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  errorMessage: "",
};

// ---------------- Signup ----------------
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCredential.user.uid;
      const userObj = { uid, name: name || "", email };
      await setDoc(doc(db, "users", uid), userObj);

      return userObj;
    } catch (error) {
      console.error("Firebase Error:", error);
      return rejectWithValue(error.message);
    }
  }
);

// ---------------- Login ----------------
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const userObj = { uid: res.user.uid, email: res.user.email };
      localStorage.setItem("userId", res.user.uid);
      localStorage.setItem("users", JSON.stringify(userObj));
      window.location.reload();
      return userObj;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ---------------- Google Login ----------------
export const googleAuth = createAsyncThunk(
  "auth/googleAuth",
  async (_, { rejectWithValue }) => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userObj = {
        uid: user.uid,
        name: user.displayName || "",
        email: user.email,
      };

      await setDoc(doc(db, "users", user.uid), userObj, { merge: true });
      localStorage.setItem("userId",user.uid);
      localStorage.setItem("users", JSON.stringify(userObj));
      // navigate("/", { replace: true });
      return userObj;
    } catch (error) {
      console.error("Google Auth Error:", error);
      return rejectWithValue(error.message);
    }
  }
);

// ---------------- Logout ----------------
export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  await signOut(auth);
  localStorage.removeItem("users");
  localStorage.removeItem("userId");
  return true;
});

// ---------------- Slice ----------------
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
    clearUser(state) {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Signup
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // Google
      .addCase(googleAuth.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(googleAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(googleAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
