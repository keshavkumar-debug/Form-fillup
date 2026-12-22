import { useState } from "react";
import { updateUser } from "../services/userService";

const EditUserForm = ({ user, onUpdated, onCancel }) => {
    const [formData, setFormData] = useState({
        name: user.name,
        email: user.email,
        phone: user.phone,
        age: user.age
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            await updateUser(user._id, {
                ...formData,
                age: Number(formData.age)
            });

            alert("User updated successfully!");

            onUpdated();

        } catch (err) {
            const validationErrors = err.response?.data?.errors;

            setError(
                validationErrors?.map((item) => item.message).join(", ") ||
                err.response?.data?.message ||
                err.message ||
                "Unable to update user"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="edit-container">

            <h2>Edit User</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone (10 digits)"
                    pattern="[0-9]{10}"
                    title="Phone number must contain 10 digits"
                    required
                />

                <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Age"
                    min="1"
                    max="120"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update User"}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                >
                    Cancel
                </button>

            </form>

            {error && <p className="error">{error}</p>}
        </div>
    );
};

export default EditUserForm;
