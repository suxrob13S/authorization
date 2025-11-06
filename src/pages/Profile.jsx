// import { useEffect, useState } from "react";
// import { userProfile } from "../services/authServices";
// import Header from "../components/layout/Header";
// import Sidebar from "../components/layout/Sidebar";


// function Profile() {

//     const [user, setUser] = useState({})
//     useEffect(() => {
//         getUser()
//     }, [])
//     async function getUser() {
//         const res = await userProfile()
//         setUser(res.data.user)
//     }
//     return (
//         <div className="Profile-page" >
//             <Sidebar></Sidebar>
//             <div style={{width:"100%"}} >
//                 <Header></Header>
//                 {user.username}
//             </div>

//         </div>
//     )
// }

// export default Profile;
import { useEffect, useState } from "react";
import { userProfile } from "../services/authServices";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    getUser();
  }, []);

  async function getUser() {
    const res = await userProfile();
    setUser(res.data.user);
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 text-white">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800/80 backdrop-blur-md shadow-lg border-r border-gray-700">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-800/70 backdrop-blur-md border-b border-gray-700 shadow-md">
          <Header />
        </div>

        {/* Profile info */}
        <div className="flex justify-center items-center flex-1 p-8">
          <div className="w-full max-w-md bg-gray-800/60 rounded-2xl shadow-2xl border border-gray-700 p-6">
            <div className="flex flex-col items-center">
              <img
                src={user.avatar || "https://via.placeholder.com/100"}
                alt="User avatar"
                className="w-24 h-24 rounded-full border-4 border-blue-500 shadow-md"
              />
              <h2 className="mt-4 text-2xl font-semibold text-blue-300">
                {user.username || "Loading..."}
              </h2>
              <p className="text-gray-400 text-sm">{user.email || ""}</p>
            </div>

            <div className="mt-6 space-y-3 text-gray-300 text-sm">
              <p><span className="text-blue-400 font-semibold">First name:</span> {user.firstName || "—"}</p>
              <p><span className="text-blue-400 font-semibold">Last name:</span> {user.lastName || "—"}</p>
              <p><span className="text-blue-400 font-semibold">Phone:</span> {user.phone || "—"}</p>
            </div>

            <div className="mt-6 flex justify-center">
              <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-all">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
