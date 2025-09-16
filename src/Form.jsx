import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router"; 
const Form = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    business_name: "",
    business_type: "",
    industry: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Save email to localStorage as user types
    if (name === "email") {
      localStorage.setItem("user_email", value);
    }
  };

  // Validate Form
  const validate = () => {
    let newErrors = {};
    if (!formData.industry) newErrors.industry = "Industry is required";
    if (!formData.business_type)
      newErrors.business_type = "Business type is required";
    if (!formData.business_name)
      newErrors.business_name = "Business name is required";
    if (!formData.fullname) newErrors.fullname = "Fullname is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!formData.password_confirmation)
      newErrors.password_confirmation = "Confirm Password is required";
    else if (formData.password !== formData.password_confirmation)
      newErrors.password_confirmation = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await axios.post(
        "https://api-dev.fivani.com/api/register",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    
      console.log("Form submitted:", response.data);
      alert("Form submitted successfully!");
      
      localStorage.setItem("user_email", formData.email);
      setFormData({
        fullname: "",
        email: "",
        business_name: "",
        business_type: "",
        industry: "",
        password: "",
        password_confirmation: "",
      });
      setErrors({});
      navigate("/verify-otp");
    } catch (error) {
      console.error(error);
      if (error.response) {
        console.error("Server responded with:", error.response.data);
        alert(
          `Failed to submit form: ${
            error.response.data?.message ||
            error.response.data?.error ||
            (error.response.data?.errors
              ? Object.entries(error.response.data.errors)
                  .map(
                    ([field, messages]) =>
                      `${field}: ${
                        Array.isArray(messages) ? messages.join(", ") : messages
                      }`
                  )
                  .join(" | ")
              : JSON.stringify(error.response.data)) ||
            "Unknown server error"
          }`
        );
      } else if (error.request) {
        console.error("No response from server:", error.request);
        alert("Failed to connect to server. Please check your internet connection or try again later.");
      } else {
        console.error("Error setting up request:", error.message);
        alert("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="Name_Container">
          
          <label className="Name-label">Fullname</label>
          <input
            type="text"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            className="name"
          />
          {errors.fullname && <p className="error_text">{errors.fullname}</p>}
        </div>
        <div className="Email_Container">
          <label className="email--label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="Email"
          />
          {errors.email && <p className="error_text">{errors.email}</p>}
        </div>
      </div>
      <div className="form-row">
        <div className="password-container">
          <label>Business Name</label>
          <input
            type="text"
            name="business_name"
            value={formData.business_name}
            onChange={handleChange}
          />
          {errors.business_name && (
            <p className="error_text">{errors.business_name}</p>
          )}
        </div>
        <div className="password-container">
          <label>Business Type</label>
          <input
            type="text"
            name="business_type"
            value={formData.business_type}
            onChange={handleChange}
          />
          {errors.business_type && (
            <p className="error_text">{errors.business_type}</p>
          )}
        </div>
      </div>
      <div className="form-row">
        <div className="password-container">
          <label>industry</label>
          <input
            type="text"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
          />
          {errors.industry && <p className="error_text">{errors.industry}</p>}
        </div>
        <div className="password-container">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error_text">{errors.password}</p>}
        </div>
      </div>
      <div className="form-row">
        <div className="password-container">
          <label>Confirm Password</label>
          <input
            type="password"
            name="password_confirmation"
            value={formData.password_confirmation}
            onChange={handleChange}
          />
          {errors.password_confirmation && (
            <p className="error_text">{errors.password_confirmation}</p>
          )}
        </div>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default Form;
