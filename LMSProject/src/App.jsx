import { useState } from 'react'
import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import Signup from './Screens/Signup'
import Login from './Screens/Login'
import Home from './Screens/Home'
import AuthHome from './Routes/AuthHome'
import ProtectedRoute from './Routes/ProtectedRoute'
import RegisrationForm from './Screens/RegistrationForm'
// import StudentsList from './Screens/StudentsList'
import EditUser from './Screens/EditUser'
// import Teachers from './Screens/Teachers'
import UsersList from './Components/DynamicDataTable'
import ResultDashboard from './Screens/Result'
import FeeStructure from './Screens/fees/FeeStructureStatic'
import FeeVoucher from './Screens/fees/FessVoucherStatic'
import FeeSubmission from './Screens/fees/Payfeesstatic'
import Choosevoucherstatic from './Screens/fees/choosevoucherstatic'
// import Teachers from './Screens/Teachers'
// import Courses from './Screens/Courses'
// import Settings from './Screens/Settings' 
function App() {
  return (
    <>

      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<AuthHome />}>
          <Route path="/" element={<Home />} />
          <Route path="/registration/:type" element={<RegisrationForm />} />
          <Route path="/list/:type" element={<UsersList />} />
          <Route path="/edituser/:type/:id" element={<EditUser />} />
          <Route path="/result" element={<ResultDashboard />} />
          <Route path="/feestructure" element={<FeeStructure />} />
          <Route path="/voucher" element={<FeeVoucher />} />
          <Route path="/choosevoucher" element={<Choosevoucherstatic />} />
<Route path="/payfee/:id/:name" element={<FeeSubmission />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
