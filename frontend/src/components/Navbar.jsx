import React from "react";
import { useAuth } from "../context/AuthContext";
import {
    Navbar as MTNavbar,
    Typography,
    Button,
} from "@material-tailwind/react";

export function Navbar() {
    const { user } = useAuth();

    return (
        <MTNavbar fullWidth className="px-4 py-3 rounded-none border-b border-blue-gray-50">
            <div className="flex flex-wrap items-center justify-between gap-y-4 text-blue-gray-900">
                <Typography
                    as="a"
                    href="#"
                    variant="h6"
                    className="mr-4 ml-2 cursor-pointer py-1.5"
                >
                    {/* Page Title could go here based on route */}
                    Welcome back
                </Typography>
                <div className="flex gap-2 items-center">
                    {user && (
                        <Typography variant="small" className="font-medium">
                            {user.email}
                        </Typography>
                    )}
                </div>
            </div>
        </MTNavbar>
    );
}
