import React from 'react'
import SideNav from '../Components/SideNav'
import DynamicForm from '../Components/DynamicRegFrom'
import { useParams } from "react-router-dom";
const Students = () => {
    const { type } = useParams(); // students, teachers, users, etc.
    console.log(type);

    return (
        <>
            <SideNav />
            <DynamicForm role={type} />
        </>
    )
}

export default Students
