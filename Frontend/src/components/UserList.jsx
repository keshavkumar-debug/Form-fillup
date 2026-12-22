import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../services/userService";
import UserCard from "./UserCard";

const UserList = ({ refresh, onEdit, onDeleted, onCountChange }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        const fetchUsers = async () => {
            try {
                const response = await getAllUsers();
                if (!cancelled) {
                    const list = response.users || [];
                    setUsers(list);
                    onCountChange?.(list.length);
                    setError("");
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.message ||
                        err.message ||
                        "Unable to fetch users"
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchUsers();
        return () => {
            cancelled = true;
        };
    }, [refresh, onCountChange]);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {
            await deleteUser(id);
            const nextUsers = users.filter((user) => user._id !== id);
            setUsers(nextUsers);
            onCountChange?.(nextUsers.length);
            onDeleted?.(id);
        } catch (err) {
            alert(
                err.response?.data?.message || "Unable to delete user"
            );
        }
    };

    if (loading) {
        return <p className="status-message">Loading users...</p>;
    }
    if (error) {
        return <p className="status-message error">{error}</p>;
    }

    return (
        <div className="user-list">
            <h2>Registered Users ({users.length})</h2>

            {users.length === 0 ? (
                <p>No users registered yet.</p>
            ) : (<div className="users-grid">
                    {users.map((user) => (
                        <UserCard
                            key={user._id}
                            user={user}
                            onEdit={onEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserList;
