import { useState } from "react";
import Navbar from "./components/Navbar";
import RegistrationForm from "./components/RegistrationForm";
import UserList from "./components/UserList";
import EditUserForm from "./components/EditUserForm";
import "./App.css";

function App() {
    const [refresh, setRefresh] = useState(0);
    const [selectedUser, setSelectedUser] = useState(null);
    const [activeTab, setActiveTab] = useState("all");
    const [userCount, setUserCount] = useState(0);

    const handleUserAdded = () => {
        setRefresh((prev) => prev + 1);
    };

    const handleUserUpdated = () => {
        setSelectedUser(null);
        setRefresh((prev) => prev + 1);
    };

    const handleUserDeleted = (deletedId) => {
        if (selectedUser?._id === deletedId) {
            setSelectedUser(null);
        }
    };

    return (
        <div className="app-wrapper">
            <Navbar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                userCount={userCount}
                onRefresh={() => setRefresh((prev) => prev + 1)}
            />
            <div className="app">
                <h1>User Management System</h1>
                {(activeTab === "all" || activeTab === "register") && (
                    <RegistrationForm
                        onUserAdded={handleUserAdded}
                    />
                )}
                {selectedUser && (
                    <EditUserForm
                        key={selectedUser._id}
                        user={selectedUser}
                        onUpdated={handleUserUpdated}
                        onCancel={() => setSelectedUser(null)}
                    />
                )}

                {(activeTab === "all" || activeTab === "users") && (
                    <UserList
                        refresh={refresh}
                        onEdit={setSelectedUser}
                        onDeleted={handleUserDeleted}
                        onCountChange={setUserCount}
                    />
                )}
            </div>
        </div>
    );
}

export default App;