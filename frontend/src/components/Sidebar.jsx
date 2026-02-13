import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    Card,
    Typography,
    List,
    ListItem,
    ListItemPrefix,
    ListItemSuffix,
    Chip,
} from "@material-tailwind/react";
import {
    PresentationChartBarIcon,
    CodeBracketSquareIcon,
    PowerIcon,
    UserGroupIcon,
} from "@heroicons/react/24/solid";

export function Sidebar() {
    const { logout, user } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <Card className="h-[calc(100vh-2rem)] w-full max-w-[20rem] p-4 shadow-xl shadow-blue-gray-900/5 bg-gray-900 text-white rounded-none">
            <div className="mb-2 p-4">
                <Typography variant="h5" color="white">
                    AI Code Reviewer
                </Typography>
            </div>
            <List>
                <Link to="/">
                    <ListItem className={isActive('/') ? "bg-blue-600 text-white" : "text-gray-300 hover:text-white hover:bg-gray-800"}>
                        <ListItemPrefix>
                            <PresentationChartBarIcon className="h-5 w-5" />
                        </ListItemPrefix>
                        Dashboard
                    </ListItem>
                </Link>
                <Link to="/review">
                    <ListItem className={isActive('/review') ? "bg-blue-600 text-white" : "text-gray-300 hover:text-white hover:bg-gray-800"}>
                        <ListItemPrefix>
                            <CodeBracketSquareIcon className="h-5 w-5" />
                        </ListItemPrefix>
                        New Review
                    </ListItem>
                </Link>

                {user && user.role === 'admin' && (
                    <Link to="/admin">
                        <ListItem className={isActive('/admin') ? "bg-blue-600 text-white" : "text-gray-300 hover:text-white hover:bg-gray-800"}>
                            <ListItemPrefix>
                                <UserGroupIcon className="h-5 w-5" />
                            </ListItemPrefix>
                            Admin Panel
                        </ListItem>
                    </Link>
                )}

                <ListItem className="text-gray-300 hover:text-white hover:bg-gray-800 mt-auto" onClick={logout}>
                    <ListItemPrefix>
                        <PowerIcon className="h-5 w-5" />
                    </ListItemPrefix>
                    Log Out
                </ListItem>
            </List>
        </Card>
    );
}
