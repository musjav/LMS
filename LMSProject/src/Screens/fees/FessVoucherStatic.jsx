// import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import { useEffect, useState } from "react";
import SideNav from "../../Components/SideNav";
import { Link } from "react-router-dom";

const FeeVouchers = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "students"));
                const data = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setStudents(data);
            } catch (err) {
                console.error("Error fetching students:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    if (loading) return <p className="text-center text-gray-400">Loading vouchers...</p>;

    return (
        <div className="py-20  items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black">
            <SideNav />
            <h2 className="mt-5 py-10 text-2xl font-bold text-center text-blue-500">Fee Vouchers</h2>

            {students.map((student) => (
                <div
                    key={student.id}
                    className="width-100% backdrop-blur-xl bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-2xl shadow-2xl text-gray-300 border rounded-xl shadow-md bg-white p-6 max-w-lg mx-auto my-10"
                >
                    <h3 className="text-lg font-bold text-gray-100 mb-2">School Fee Voucher</h3>
                    <p><strong>Name:</strong> {student.name} {student.lastName}</p>
                    <p><strong>Email:</strong> {student.id}</p>
                    <p><strong>Email:</strong> {student.email}</p>
                    <p><strong>Class:</strong> {student.grade}</p>
                    <p><strong>Section:</strong> {student.section}</p>
                    <p><strong>Phone:</strong> {student.phone}</p>

                    <hr className="my-4" />

                    {/* Static fee details */}
                    <div className="space-y-1">
                        <p><strong>Tuition Fee:</strong> Rs. 5,000</p>
                        <p><strong>Library Fee:</strong> Rs. 1,000</p>
                        <p><strong>Examination Fee:</strong> Rs. 2,000</p>
                        <p><strong>Total Payable:</strong> <span className="font-bold text-red-600">Rs. 8,000</span></p>
                    </div>

                    <p className="mt-4 text-sm text-gray-500">Due Date: 30-August-2025</p>
                    <br />
                    <Link to={`/payfee/${student.id}/${student.name}`}
                        // onClick={() => alert(`Paying fee for ${student.name}`)}
                        className="mt-4 w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Pay Now
                    </Link>
   
                </div>
        
            ))}
        </div>
    );
};

export default FeeVouchers;
