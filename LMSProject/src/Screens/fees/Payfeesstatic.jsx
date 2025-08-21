import { useParams } from "react-router-dom";
import SideNav from "../../Components/SideNav";

const FeeSubmission = () => {
  const { id, name } = useParams(); // student id + student name from URL

  const handleSubmit = () => {
    alert(`Fee submitted for ${name} (ID: ${id})`);
    // 🔹 Later you can update Firestore here: mark fee as paid ✅
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
      <SideNav/>
      <div className="bg-[#1e293b] p-6 rounded-xl shadow-lg w-full max-w-md text-gray-100">
        <h2 className="text-2xl font-bold text-center text-blue-400 mb-6">
          Fee Submission
        </h2>

        <p className="text-center mb-4">
          <span className="font-semibold">Student Name:</span> {name}
          <br />
          <span className="font-semibold">Student ID:</span> {id}
        </p>

        <form className="space-y-4">
          <div>
            <label className="block text-gray-300 font-medium mb-1">
              Payment Method
            </label>
            <select className="w-full border px-3 py-2 rounded-lg bg-[#0f172a] text-gray-100">
              <option>Credit/Debit Card</option>
              <option>JazzCash</option>
              <option>EasyPaisa</option>
              <option>Bank Transfer</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-300 font-medium mb-1">
              Transaction ID
            </label>
            <input
              type="text"
              placeholder="Enter transaction ID"
              className="w-full border px-3 py-2 rounded-lg bg-[#0f172a] text-gray-100"
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Confirm Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeeSubmission;
