import { useState } from "react";
import { registerUser } from "../services/userService";

const  RegistrationForm = ({ onUserAdded }) => {
    const [formData, setFormData] =useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        age: ""
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e)=> {
        const {name , value} =e.target;
        setFormData((prev)=>({
            ...prev,
            [name]: value
        }));
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setError("");
        try{
            const response = await registerUser({
                ...formData,
                age: Number(formData.age)
            });
            setMessage(response.message);
            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                age: ""
            });
            onUserAdded();
        }
        catch(err){
            const validationErrors = err.response?.data?.errors;
            setError(
                validationErrors?.map((item) => item.message).join(", ") ||
                err.response?.data?.message ||
                err.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="form-container">
            <h2>User Registration</h2>
            <form onSubmit={handleSubmit}>
                <input type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                />
                <input type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                />
                <input type="tel"
                        name="phone"
                        placeholder="Phone Number (10 digits)"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        title="Phone number must contain 10 digits"
                        required
                />
                <input type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={8}
                />
                <input type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                        min="1"
                        max="120"
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Register User"}
                </button>
            </form>
            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}
        </div>
    );
};

export default RegistrationForm;