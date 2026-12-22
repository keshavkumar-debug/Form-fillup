const UserCard = ({ user, onEdit, onDelete }) => {
    return (
        <div className="user-card">
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <div className="user-actions">
                <button onClick={() => onEdit(user)}>
                    Edit
                </button>

                <button onClick={() => onDelete(user._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default UserCard;
