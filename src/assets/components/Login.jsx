import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import logoIcon from "./images/logo-icon.png";
const Login = () => {
    const bgImage = "https://img.freepik.com/premium-photo/classic-caesar-salad-with-crispy-crackers_166116-2487.jpg";
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    const navigate = useNavigate();

    const onSubmit = (data) => {
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (!storedUser) {
            toast.error('❌ You must sign up first.');
            return;
        }

        if (data.email === storedUser.email && data.password === storedUser.password) {
            toast.success('✅ Logged in successfully!');
            setTimeout(() => navigate('/home'), 1000);
        } else {
            toast.error('❌ Wrong email or password.');
        }


    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-cover bg-center text-white px-4"
            style={{ backgroundImage: `url(${bgImage})` }}>
            < div className="bg-gray-800 p-8 rounded-lg w-full max-w-md space-y-4 shadow-lg" >
                <img src={logoIcon} alt="Logo" className="w-9 mb-1 mx-auto" />
                <p className="text-2xl font-bold mb-4 text-center">Login to <span className="text-[#85ad20]!">Quick Eats</span></p>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium">Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            {...register('email', { required: 'Email is required' })}
                            className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            {...register('password', { required: 'Password is required' })}
                            className="w-full px-3 py-2 mt-1 rounded bg-gray-700"
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-2 bg-[#85ad20] hover:bg-[#85ad20] transition-all rounded-md text-white font-semibold rounded"
                    >
                        Log In
                    </button>

                    {/* Signup Redirect */}
                    <p className="text-sm text-gray-400 text-center mt-4">
                        Don&apos;t have an account?{' '}
                        <a href="/signup" className="text-[#eba414]! hover:underline">
                            Sign up
                        </a>
                    </p>
                </form>
            </div >
        </div >
    );
};

export default Login;
