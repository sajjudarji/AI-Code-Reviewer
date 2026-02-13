import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import {

    Typography,
    Input,
    Checkbox,
    Button,
} from "@material-tailwind/react";

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password);
        if (success) {
            navigate('/');
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="w-96 bg-white rounded-lg p-6">
                <div className="mb-4 grid h-28 place-items-center">
                    <p className="text-xl font-bold">
                        Sign In
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                    <input type="email" className="p-2 border border-gray-300 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" className="p-2 border border-gray-300 rounded" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

                </div>
                <div className="pt-5">
                    <button className="w-full bg-blue-500 text-white p-2 rounded w-80" onClick={handleSubmit}>
                        Sign In
                    </button>
                    <p className="mt-6 flex justify-center">
                        Don&apos;t have an account?
                        <Link to="/register">
                            <p
                                as="span"
                                variant="small"
                                color="blue"
                                className="ml-1 font-bold cursor-pointer"
                            >
                                Sign up
                            </p>
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
