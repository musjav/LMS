import React from "react";
import SideNav from "../../Components/SideNav";

const FeeStructure = () => {
  const junior = [
    { class: "Playgroup", admission: 5000, monthly: 3000 },
    { class: "Nursery", admission: 6000, monthly: 3500 },
    { class: "1st – 5th", admission: 7000, monthly: 4000 },
  ];

  const senior = [
    { class: "6th – 8th", admission: 8000, monthly: 4500 },
    { class: "9th – 10th", admission: 10000, monthly: 6000 },
  ];

  const higher = [
    { class: "11th (Intermediate Part I)", admission: 12000, monthly: 7000 },
    { class: "12th (Intermediate Part II)", admission: 12000, monthly: 7500 },
  ];

  const Table = ({ title, data }) => (
    <div className="mb-10">
      <h2 className="text-xl font-bold text-blue-500 mb-4">{title}</h2>
      <table className="w-full border border-gray-700 rounded-lg overflow-hidden shadow-lg">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-2">Class</th>
            <th className="px-4 py-2">Admission Fee</th>
            <th className="px-4 py-2">Monthly Fee</th>
          </tr>
        </thead>
        <tbody className="bg-gray-900 text-gray-200">
          {data.map((item, i) => (
            <tr key={i} className="border-t border-gray-700 hover:bg-gray-800">
              <td className="px-4 py-2">{item.class}</td>
              <td className="px-4 py-2">Rs. {item.admission}</td>
              <td className="px-4 py-2">Rs. {item.monthly}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
      <div className=" bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black ">
        <SideNav/>
      <h1 className="pt-10 mt-10 text-3xl font-bold text-center text-white mb-10 drop-shadow-lg">
        Fee Structure
      </h1>
      <div className="max-w-4xl mx-auto space-y-12 p-3">
        <Table title="Junior Classes (Playgroup – 5th)" data={junior} />
        <Table title="Senior Classes (6th – 10th)" data={senior} />
        <Table title="Higher Education (11th – 12th)" data={higher} />
      </div>
    </div>
  );
};

export default FeeStructure;
