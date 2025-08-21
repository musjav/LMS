import React, { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
import SideNav from "../Components/SideNav";
import { Link, useParams } from "react-router-dom";
import { listConfigs } from "../InputConfigs/TableConfigs";

function DynamicList({ role }) {
    const { type } = useParams();
    const config = listConfigs[type] || { columns: [], collection: "" };
    const [dataList, setDataList] = useState([]);

    useEffect(() => {
        if (!config.collection) {
            console.warn("No collection defined for this type:", type);
            return; // skip fetching
        }

        const fetchData = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, config.collection));
                const items = [];
                querySnapshot.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));
                setDataList(items);
            } catch (error) {
                console.error("Error getting data:", error);
            }
        };

        fetchData();
    }, [type]);


    // helper to access nested keys like class.grade
    const getValue = (obj, path) => {
        const val = path.split(".").reduce((acc, key) => (acc ? acc[key] : ""), obj);
        return typeof val === "object" ? JSON.stringify(val) : val || "-";
    };
    const handleDelete = async (id, type) => {
        try {
            await deleteDoc(doc(db, type, id));
            alert(`${type} deleted successfully!`);

            // Optionally refresh the list after delete
            setDataList((prev) => prev.filter((item) => item.id !== id));
        } catch (error) {
            console.error("Error deleting document: ", error);
            alert("Failed to delete user");
        }
    };


    return (
       <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black px-4">
  <SideNav />

  <div className="relative overflow-x-auto backdrop-blur-xl bg-white/20 dark:bg-gray-800/20 shadow-2xl sm:rounded-2xl border border-white/30 dark:border-gray-700/30 w-full ">
      <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">
      List of <span className="text-transform: capitalize">{type}</span>
    </h2>
    <table className="w-full text-sm text-center text-white">
      <thead className="text-xs uppercase bg-white/10 dark:bg-gray-700/40 text-gray-200">
        <tr>
          {config.columns.map((col) => (
            <th key={col.key} className="px-6 py-3 tracking-wide">
              {col.label}
            </th>
          ))}
          <th scope="col" className="px-6 py-3">
            Edit User
            <span className="sr-only">Edit</span>
          </th>
          <th scope="col" className="px-6 py-3">
            Delete User
            <span className="sr-only">delete</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {dataList.map((item) => (
          <tr
            key={item.id}
            className="bg-white/10 border-b border-white/20 dark:border-gray-700 hover:bg-white/20 dark:hover:bg-gray-600/40 transition"
          >
            {config.columns.map((col) => (
              <td key={col.key} className="px-6 py-4 text-gray-100">
                {getValue(item, col.key)}
              </td>
            ))}
            <td className="px-6 py-4">
              <Link
                className="bg-blue-500/80 hover:bg-blue-600/90 text-white px-4 py-1.5 rounded-lg shadow-md transition backdrop-blur-sm"
                to={`/edituser/${config.collection}/${item.id}`}
              >
                Edit
              </Link>
            </td>
            <td className="px-6 py-4">
              <button
                onClick={() => handleDelete(item.id, type)}
                className="bg-red-500/80 hover:bg-red-600/90 text-white px-4 py-1.5 rounded-lg shadow-md transition backdrop-blur-sm"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

    );
}

export default DynamicList;
