function Sidebar() {
    return (
        <div className="Sidebar-layout p-5 bg-gray-900" style={{ width: "20%", height: '100%'}} >
            <div className="w-full h-86 p-5 mt-20 bg-white rounded-xl ">
                <div className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white mt-5     bg-gray-900 group">
                    <h2>Dashboard</h2>
                </div>
                <div className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white mt-5  bg-gray-900 group">
                    <h2>Profile</h2>
                </div>
                <div className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white mt-5   bg-gray-900 group">
                    <h2>Product</h2>
                </div>
                <div className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white mb-5 mt-5  bg-gray-900 group">
                    <h2>Settings</h2>
                </div>
            </div>
        </div>
    
        )
}

export default Sidebar;