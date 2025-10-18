import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import logoIcon from "./images/logo-icon.png";
const Signup = () => {
    const bgImage = "https://img.freepik.com/premium-photo/classic-caesar-salad-with-crispy-crackers_166116-2487.jpg";
    const navigate = useNavigate();

    // ✅ Yup Validation Schema
    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        phone: Yup.string()
            .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
            .required('Phone number is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
        password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('password'), null], 'Passwords must match')
            .required('Please confirm your password'),
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(validationSchema),
    });

    const onSubmit = (data) => {
        // Save user to localStorage
        const { ...userData } = data; // Exclude confirmPassword
        localStorage.setItem('user', JSON.stringify(userData));

        toast.success('Signup successful! You can now log in.');
        setTimeout(() => navigate('/'), 1000); // Redirect to login
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-cover bg-center text-white px-4"
            style={{ backgroundImage: `url(${bgImage})` }}>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-gray-800 p-8 rounded-lg w-full max-w-md space-y-4 shadow-lg"
            >
                <img src={logoIcon} alt="Logo" className="w-9 mb-1 mx-auto" />
                <p className="text-2xl font-bold mb-4 text-center">Sign Up</p>

                {/* Name */}
                <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input
                        type="text"
                        {...register('name')}
                        placeholder="Your full name"
                        className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                    />
                    {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
                </div>

                {/* Phone */}
                <div>
                    <label className="block text-sm font-medium">Phone Number</label>
                    <input
                        type="text"
                        {...register('phone')}
                        placeholder="10-digit phone number"
                        className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                    />
                    {errors.phone && <p className="text-red-400 text-sm">{errors.phone.message}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium">Email Address</label>
                    <input
                        type="email"
                        {...register('email')}
                        placeholder="Enter Email"
                        className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                    />
                    {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium">Create a password</label>
                    <input
                        type="password"
                        {...register('password')}
                        placeholder="Password"
                        className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                    />
                    {errors.password && <p className="text-red-400 text-sm">{errors.password.message}</p>}
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-sm font-medium">Re-enter your password</label>
                    <input
                        type="password"
                        {...register('confirmPassword')}
                        placeholder="Confirm Password"
                        className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-400 text-sm">{errors.confirmPassword.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-[#85ad20] hover:bg-[#85ad20] py-2 rounded font-semibold"
                >
                    Sign Up
                </button>

                {/* Redirect to Login */}
                <p className="text-center text-sm text-gray-300 mt-2">
                    Already have an account? <a href="/" className="text-[#eba414]!">Log in</a>
                </p>
            </form>
        </div>
    );
};

export default Signup;
