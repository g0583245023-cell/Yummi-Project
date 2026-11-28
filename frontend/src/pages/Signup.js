import React, { useState } from 'react';
import { signupUser } from '../services/api';
import { useNavigate } from 'react-router-dom';
import '../styles/signup.css';
import burgerImage from '../assets/burger.png'; // Add the path to your burger image

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [errors, setErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const nextErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (!username.trim()) {
            nextErrors.username = 'Username is required';
        }
        if (!email.trim()) {
            nextErrors.email = 'Email is required';
        } else if (!emailRegex.test(email.trim())) {
            nextErrors.email = 'Please enter a valid email';
        }
        if (!password) {
            nextErrors.password = 'Password is required';
        } else if (!passwordRegex.test(password)) {
            nextErrors.password = 'Password must be at least 8 characters and contain letters, numbers, and a special character';
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        if (!validateForm()) return;

        setLoading(true);
        const formData = {
            username: username.trim(),
            email: email.trim().toLowerCase(),
            password
        };
        try {
            const response = await signupUser(formData);
            if (response.status === 201) {
                alert('User registered successfully!');
                navigate('/login');
            } else {
                setErrorMessage('Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Signup error', error);
            setErrorMessage(
                error.response?.data?.error ||
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-body">
        <div className="signup-container">
            
            <div className="image-section1">
                <img src={burgerImage} alt="Delicious Burger" />
            </div>
            <div className="form-section">
                <h2>Sign up!</h2>
                <form onSubmit={handleSubmit}>
                    {errorMessage && <p className="error-message">{errorMessage}</p>}
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={loading}
                    />
                    {errors.username && <p className="error-message">{errors.username}</p>}
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                    />
                    {errors.email && <p className="error-message">{errors.email}</p>}
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                    {errors.password && <p className="error-message">{errors.password}</p>}
                    <button type="submit" disabled={loading}>
                        {loading ? 'Signing up...' : 'Signup'}
                    </button>
                </form>
            </div>
        </div>
        </div>
    );
};

export default Signup;