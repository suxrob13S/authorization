import { useEffect, useState } from "react";
import { userProfile } from "../services/authServices";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";


function Profile() {

    const [user, setUser] = useState({})
    useEffect(() => {
        getUser()
    }, [])
    async function getUser() {
        const res = await userProfile()
        setUser(res.data.user)
    }
    return (
        <div className="Profile-page" style={{ width: "100%", height: '100vh', display: "flex" }}  >
            <Sidebar></Sidebar>
            <div style={{ width: "100%" }} >
                <Header></Header>
                <div className="p-20" style={{ width: "100%", height: '80%' }}>
                    <form className="m-auto rounded-xl p-10 bg-gray-900" style={{ width: "30%", height: "100%" }} action="">
                        <div className=" m-auto w-40 h-40 bg-white rounded-full " ></div>
                        <div className="m-10 w-full h-full">
                            <p className="text-white " ><span style={{ fontSize: "20px", marginRight: "10px" }} >Email :</span>{user.email}</p>
                            <p className="text-white mt-2" ><span style={{ fontSize: "20px", marginRight: "10px" }} >Username :</span>{user.username}</p>
                            <p className="text-white mt-2" ><span style={{ fontSize: "20px", marginRight: "10px" }} >First Name :</span>{user.firstName}</p>
                            <p className="text-white mt-2" ><span style={{ fontSize: "20px", marginRight: "10px" }} >Last Name :</span>{user.lastName}</p>
                            <p className="text-white mt-2" ><span style={{ fontSize: "20px", marginRight: "10px" }} >Phone Number :</span>{user.phone}</p>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default Profile;
