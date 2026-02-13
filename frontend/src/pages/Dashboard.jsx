import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
    Card,
    CardBody,
    Typography,
    Button,
    Chip,
    IconButton,
    Tooltip,
} from "@material-tailwind/react";
import { TrashIcon, EyeIcon } from "@heroicons/react/24/solid";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export function Dashboard() {
    const [reviews, setReviews] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const { data } = await api.get('/reviews');
            setReviews(data);
        } catch (error) {
            console.error("Failed to fetch reviews", error);
        }
    };

    const deleteReview = async (id, e) => {
        e.stopPropagation();
        if (!window.confirm("Are you sure you want to delete this review?")) return;
        try {
            await api.delete(`/reviews/${id}`);
            setReviews(reviews.filter(r => r._id !== id));
            toast.success("Review deleted");
        } catch (error) {
            toast.error("Failed to delete review");
        }
    };

    const handleReviewClick = (review) => {
        // Navigate to review page with state to populate the editor/results
        navigate('/review', { state: { review } });
    };

    return (
        <div className="p-6">
            <div className="mb-6">
                <Typography variant="h4" color="blue-gray">
                    Dashboard
                </Typography>
                <Typography color="gray" className="mt-1 font-normal">
                    Your recent code reviews
                </Typography>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {reviews.map((review) => (
                    <Card key={review._id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleReviewClick(review)}>
                        <CardBody>
                            <div className="flex justify-between items-start mb-4">
                                <Chip value={review.language} color="blue" variant="ghost" size="sm" />
                                <Typography variant="small" color="gray">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </Typography>
                            </div>

                            <Typography variant="h5" color="blue-gray" className="mb-2">
                                Rating: {review.reviewResult.rating}/10
                            </Typography>

                            <div className="h-24 overflow-hidden mb-4 bg-gray-50 p-2 rounded text-xs font-mono text-gray-600">
                                {review.code}
                            </div>

                            <div className="flex justify-end gap-2">
                                <Tooltip content="Delete">
                                    <IconButton variant="text" color="red" onClick={(e) => deleteReview(review._id, e)}>
                                        <TrashIcon className="h-4 w-4" />
                                    </IconButton>
                                </Tooltip>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>

            {reviews.length === 0 && (
                <div className="text-center mt-10">
                    <Typography color="gray">No reviews yet. Start a new one!</Typography>
                    <Button className="mt-4" color="blue" onClick={() => navigate('/review')}>New Review</Button>
                </div>
            )}
        </div>
    );
}
