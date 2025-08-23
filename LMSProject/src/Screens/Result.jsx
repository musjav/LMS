import { useEffect, useState } from "react";
// import { db } from "./firebase"; // adjust path
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import SideNav from "../Components/SideNav";

const ResultDashboard = ({ studentIds }) => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const fetchStudents = async () => {
            const fetched = [];

            // If specific IDs are passed
            if (studentIds && studentIds.length > 0) {
                for (const id of studentIds) {
                    const studentRef = doc(db, "students", id);
                    const snap = await getDoc(studentRef);
                    if (snap.exists()) {
                        fetched.push({ id: snap.id, ...snap.data() });
                    }
                }
            } else {
                // Fetch all students if no specific IDs provided
                const querySnapshot = await getDocs(collection(db, "students"));
                querySnapshot.forEach((doc) => {
                    fetched.push({ id: doc.id, ...doc.data() });
                });
            }

            setStudents(fetched);
        };

        fetchStudents();
    }, [studentIds]);

    // Group by Grade → Section
    const groupedData = students.reduce((acc, student) => {
        if (!acc[student.grade]) acc[student.grade] = {};
        if (!acc[student.grade][student.section]) acc[student.grade][student.section] = [];
        acc[student.grade][student.section].push(student);
        return acc;
    }, {});
    
    const calculateGrade = (marks, total) => {
        const percent = (marks / total) * 100;
        if (percent >= 80) return "A";
        if (percent >= 60) return "B";
        if (percent >= 40) return "C";
        return "Fail";
    };
    const Percentage = (marks, total) => {
        const percent = (marks / total) * 100;
      
        return percent.toFixed(2);
    };
    
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black px-10 py-20 mt-10">
            <SideNav />
            <div className="w-full  bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white/30 overflow-x-auto">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                    Student Dashboard
                </h2>

                {Object.keys(groupedData).length === 0 ? (
                    <p className="text-center text-gray-200">No students found.</p>
                ) : (
                    Object.keys(groupedData).map((grade) => (
                        <div key={grade} className="mb-8">
                            <h3 className="text-xl font-semibold text-yellow-300 mb-4">
                                Grade: {grade}
                            </h3>

                            {Object.keys(groupedData[grade]).map((section) => (
                                <div key={section} className="pl-4 mb-6">
                                    <h4 className="text-lg font-medium text-green-300 mb-2">
                                        Section: {section}
                                    </h4>

                                    <table className="w-full text-left border-collapse mb-6">
                                        <thead>
                                            <tr className="bg-white/10 text-blue-300">
                                                <th className="px-4 py-2">ID</th>
                                                <th className="px-4 py-2">Name</th>
                                                <th className="px-4 py-2">Class - Section</th>
                                                <th className="px-4 py-2">Email</th>
                                                <th className="px-4 py-2">Total Marks</th>
                                                <th className="px-4 py-2">Obtained Marks</th>
                                                <th className="px-4 py-2">Grade</th>
                                                <th className="px-4 py-2">Percentage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {groupedData[grade][section].map((student, index) => (
                                                <tr
                                                    key={student.id}
                                                    className={`hover:bg-white/10 transition ${index % 2 === 0 ? "bg-white/5" : "bg-transparent"
                                                        }`}
                                                >
                                                    <td className="px-4 py-2 text-gray-200">{student.id}</td>
                                                    <td className="px-4 py-2 text-gray-200">{student.name + student.lastName}</td>
                                                    <td className="px-4 py-2 text-gray-200">{student.standard + " - " + student.section}</td>
                                                    <td className="px-4 py-2 text-gray-200">{student.email}</td>
                                                    <td className="px-4 py-2 text-gray-200">{student.totalmarks}</td>
                                                    <td className="px-4 py-2 text-gray-200">{student.obtainmarks}</td>
                                                    <td className="px-4 py-2 text-gray-200">
                                                        {
                                                            (grade === '' || student.obtainmarks <= 210 || student.obtainmarks === "" || student.totalmarks === "")
                                                                ? <span className="font-bold text-lg text-red-500">Fail</span>
                                                                : calculateGrade(student.obtainmarks, student.totalmarks)}
                                                    </td>
                                                    <td className="px-4 py-2 text-green-400">
                                                        {Percentage(student.obtainmarks, student.totalmarks)}
                                                    </td>

                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ))}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ResultDashboard;
