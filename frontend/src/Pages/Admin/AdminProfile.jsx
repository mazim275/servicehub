import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const AdminProfile = () => {
    const { user } = useContext(AuthContext);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-gray-800 rounded-lg shadow-sm border border-gray-700 p-8 transition-colors duration-200">
            <div className="flex items-center space-x-6 mb-8">
                <div className="h-20 w-20 bg-blue-900 rounded-full flex items-center justify-center text-blue-300 text-3xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                    <span className="bg-blue-900 text-blue-200 text-xs px-2 py-1 rounded-full uppercase font-semibold">
                        {user.role}
                    </span>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                    <div className="text-lg text-white border-b border-gray-700 pb-2">{user.email}</div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                    <div className="text-lg text-white border-b border-gray-700 pb-2">{user.phone || "Not provided"}</div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Account ID</label>
                    <div className="text-sm font-mono text-gray-300 bg-gray-700 p-2 rounded">{user._id}</div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
