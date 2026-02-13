import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
    Card,
    Typography,
    Button,
    Tabs,
    TabsHeader,
    TabsBody,
    Tab,
    TabPanel,
    IconButton,
    Tooltip,
} from "@material-tailwind/react";
import { TrashIcon, UserIcon, DocumentTextIcon } from "@heroicons/react/24/solid";
import { toast } from 'react-hot-toast';

export function Admin() {
    const [users, setUsers] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [activeTab, setActiveTab] = useState("users");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const usersData = await api.get('/admin/users');
            setUsers(usersData.data);
            const reviewsData = await api.get('/admin/reviews');
            setReviews(reviewsData.data);
        } catch (error) {
            console.error("Failed to fetch admin data", error);
            toast.error("Failed to fetch admin data");
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure? This will delete the user and all their reviews.")) return;
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(u => u._id !== id));
            // Also remove reviews from local state if we want to be precise, or just refetch
            setReviews(reviews.filter(r => r.userId?._id !== id));
            toast.success("User deleted");
        } catch (error) {
            toast.error("Failed to delete user");
        }
    };

    const deleteReview = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await api.delete(`/admin/reviews/${id}`);
            setReviews(reviews.filter(r => r._id !== id));
            toast.success("Review deleted");
        } catch (error) {
            toast.error("Failed to delete review");
        }
    };

    return (
        <div className="p-6">
            <div className="mb-6">
                <Typography variant="h4" color="blue-gray">Admin Panel</Typography>
            </div>

            <Tabs value={activeTab}>
                <TabsHeader>
                    <Tab value="users" onClick={() => setActiveTab("users")}>
                        <div className="flex items-center gap-2">
                            <UserIcon className="w-5 h-5" />
                            Users
                        </div>
                    </Tab>
                    <Tab value="reviews" onClick={() => setActiveTab("reviews")}>
                        <div className="flex items-center gap-2">
                            <DocumentTextIcon className="w-5 h-5" />
                            All Reviews
                        </div>
                    </Tab>
                </TabsHeader>
                <TabsBody>
                    <TabPanel value="users">
                        <Card className="h-full w-full overflow-scroll">
                            <table className="w-full min-w-max table-auto text-left">
                                <thead>
                                    <tr>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Username</th>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Email</th>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Role</th>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user._id} className="even:bg-blue-gray-50/50">
                                            <td className="p-4">{user.username}</td>
                                            <td className="p-4">{user.email}</td>
                                            <td className="p-4">{user.role}</td>
                                            <td className="p-4">
                                                <Tooltip content="Delete User">
                                                    <IconButton variant="text" color="red" onClick={() => deleteUser(user._id)}>
                                                        <TrashIcon className="h-4 w-4" />
                                                    </IconButton>
                                                </Tooltip>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                    </TabPanel>
                    <TabPanel value="reviews">
                        <Card className="h-full w-full overflow-scroll">
                            <table className="w-full min-w-max table-auto text-left">
                                <thead>
                                    <tr>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">User</th>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Language</th>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Date</th>
                                        <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reviews.map((review) => (
                                        <tr key={review._id} className="even:bg-blue-gray-50/50">
                                            <td className="p-4">{review.userId?.username || 'Unknown'}</td>
                                            <td className="p-4">{review.language}</td>
                                            <td className="p-4">{new Date(review.createdAt).toLocaleDateString()}</td>
                                            <td className="p-4">
                                                <Tooltip content="Delete Review">
                                                    <IconButton variant="text" color="red" onClick={() => deleteReview(review._id)}>
                                                        <TrashIcon className="h-4 w-4" />
                                                    </IconButton>
                                                </Tooltip>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                    </TabPanel>
                </TabsBody>
            </Tabs>
        </div>
    );
}
