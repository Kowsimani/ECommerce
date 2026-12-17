
import React, { useState } from "react";
import axios from "axios";

import {
    TextField,
    Button,
    InputAdornment,
    IconButton,
    Alert
} from "@mui/material";

import {
    Person,
    Email,
    Phone,
    Lock,
    Visibility,
    VisibilityOff
} from "@mui/icons-material";

import "./Register.css";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const { name, email, phone, password, confirmPassword } = formData;

        if (!name.trim() || !email.trim() || !phone.trim() ||
            !password || !confirmPassword) {
            setError("Please fill all fields");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Enter a valid email address");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            setError("Enter a valid 10-digit phone number");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:5000/api/register",
                {
                    name,
                    email,
                    phone,
                    password
                }
            );

            setMessage(response.data.message);

            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Check server connection."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">

            <div className="register-card">

                <div className="register-left">

                    <div className="brand">
                        <div className="brand-icon">R</div>
                        <span>RegisterHub</span>
                    </div>

                    <div className="welcome-content">
                        <h1>Join Our Community!</h1>

                        <p>
                            Create your account and start your
                            journey with us today.
                        </p>

                        <div className="welcome-decoration">
                            <span>✦</span>
                            <span>✧</span>
                            <span>✦</span>
                        </div>
                    </div>

                    <p className="left-footer">
                        Simple. Secure. Smart.
                    </p>

                </div>

                <div className="register-right">

                    <div className="form-heading">
                        <h2>Create Account</h2>
                        <p>Fill in your details to get started.</p>
                    </div>

                    {message && (
                        <Alert severity="success">
                            {message}
                        </Alert>
                    )}

                    {error && (
                        <Alert severity="error">
                            {error}
                        </Alert>
                    )}

                    <form onSubmit={handleSubmit}>

                        <TextField
                            fullWidth
                            label="Full Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Email Address"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@gmail.com"
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter 10 digit number"
                            margin="normal"
                            inputProps={{ maxLength: 10 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Phone />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={handleChange}
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                        >
                                            {showPassword ?
                                                <VisibilityOff /> :
                                                <Visibility />
                                            }
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Confirm Password"
                            name="confirmPassword"
                            type={showConfirm ? "text" : "password"}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowConfirm(!showConfirm)
                                            }
                                        >
                                            {showConfirm ?
                                                <VisibilityOff /> :
                                                <Visibility />
                                            }
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />

                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            disabled={loading}
                            className="register-button"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </Button>

                    </form>

                    <p className="login-text">
                        Already have an account? <span>Login</span>
                    </p>

                    <p className="terms">
                        By registering, you agree to our Terms
                        and Privacy Policy.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;
