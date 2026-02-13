import React, { useState, useEffect } from 'react';
import Editor from "@monaco-editor/react";
import api from '../services/api';
import { useLocation } from 'react-router-dom';
import {
    Card,
    CardBody,
    Typography,
    Button,
    Select,
    Option,
    Tabs,
    TabsHeader,
    TabsBody,
    Tab,
    TabPanel,
    Spinner,
    Alert
} from "@material-tailwind/react";
import { toast } from 'react-hot-toast';
import { CheckCircleIcon, ExclamationTriangleIcon, ShieldCheckIcon, LightBulbIcon } from "@heroicons/react/24/solid";

export function CodeReview() {
    const location = useLocation();
    const [code, setCode] = useState("// Write your code here...");
    const [language, setLanguage] = useState("javascript");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [activeTab, setActiveTab] = useState("issues");

    useEffect(() => {
        if (location.state && location.state.review) {
            const { code, language, reviewResult } = location.state.review;
            setCode(code);
            setLanguage(language);
            setResult(reviewResult);
        }
    }, [location.state]);

    const handleReview = async () => {
        if (!code) return;
        setLoading(true);
        setResult(null);
        try {
            const { data } = await api.post('/reviews/analyze', { code, language });
            setResult(data.reviewResult);
            toast.success("Review complete!");
        } catch (error) {
            toast.error("Review failed.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const data = [
        {
            label: "Issues",
            value: "issues",
            icon: ExclamationTriangleIcon,
            content: result?.errors,
            color: "red"
        },
        {
            label: "Suggestions",
            value: "suggestions",
            icon: LightBulbIcon,
            content: result?.suggestions,
            color: "amber"
        },
        {
            label: "Best Practices",
            value: "bestPractices",
            icon: CheckCircleIcon,
            content: result?.bestPractices,
            color: "green"
        },
        {
            label: "Security",
            value: "security",
            icon: ShieldCheckIcon,
            content: result?.security,
            color: "blue"
        },
        {
            label: "Refactored Code",
            value: "refactored",
            icon: CodeBracketSquareIcon, // Placeholder icon
            content: result?.refactoredCode,
            type: 'code'
        },
    ];

    // Need to define CodeBracketSquareIcon locally or import if I missed it
    function CodeBracketSquareIcon({ className }) {
        return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M11.644 1.59a.75.75 0 01.712 0l9.75 5.25a.75.75 0 010 1.32l-9.75 5.25a.75.75 0 01-.712 0l-9.75-5.25a.75.75 0 010-1.32l9.75-5.25z" />
            <path fillRule="evenodd" d="M3.25 10.158a.75.75 0 01.75.053l8 4.542 8-4.542a.75.75 0 01.75 1.288l-8.375 4.755a.75.75 0 01-.75 0L3.25 11.498a.75.75 0 010-1.34z" clipRule="evenodd" />
        </svg>
    }

    return (
        <div className="h-full flex flex-col p-4 gap-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                <Typography variant="h5" color="blue-gray">AI Code Reviewer</Typography>
                <div className="flex gap-4 items-center">
                    <div className="w-48">
                        <Select label="Select Language" value={language} onChange={(val) => setLanguage(val)}>
                            <Option value="javascript">JavaScript</Option>
                            <Option value="python">Python</Option>
                            <Option value="java">Java</Option>
                            <Option value="cpp">C++</Option>
                            <Option value="csharp">C#</Option>
                            <Option value="go">Go</Option>
                        </Select>
                    </div>
                    <Button color="blue" onClick={handleReview} disabled={loading} className="flex items-center gap-2">
                        {loading && <Spinner className="h-4 w-4" />}
                        {loading ? "Analyzing..." : "Review Code"}
                    </Button>
                </div>
            </div>

            <div className="flex-1 flex gap-4 overflow-hidden">
                {/* Editor Section */}
                <Card className="flex-1 shadow-md overflow-hidden relative">
                    <Editor
                        height="100%"
                        defaultLanguage="javascript"
                        language={language}
                        value={code}
                        onChange={(value) => setCode(value)}
                        theme="vs-dark"
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                        }}
                    />
                </Card>

                {/* Results Section */}
                {result && (
                    <Card className="flex-1 shadow-md overflow-hidden flex flex-col w-1/2">
                        <div className="p-4 border-b">
                            <Typography variant="h6" color="blue-gray">
                                Review Results (Rating: {result.rating}/10)
                            </Typography>
                        </div>
                        <div className="flex-1 overflow-auto">
                            <Tabs value={activeTab} className="h-full flex flex-col">
                                <TabsHeader>
                                    {data.map(({ label, value, icon }) => (
                                        <Tab key={value} value={value} onClick={() => setActiveTab(value)}>
                                            <div className="flex items-center gap-2">
                                                <React.createElement icon className="w-5 h-5" />
                                                {label}
                                            </div>
                                        </Tab>
                                    ))}
                                </TabsHeader>
                                <TabsBody className="flex-1 overflow-auto p-4">
                                    {data.map(({ value, content, color, type }) => (
                                        <TabPanel key={value} value={value} className="p-0">
                                            {type === 'code' ? (
                                                <div className="bg-gray-900 text-white p-4 rounded-lg font-mono whitespace-pre-wrap h-full overflow-auto text-sm">
                                                    {content}
                                                </div>
                                            ) : (
                                                <ul className="flex flex-col gap-2">
                                                    {Array.isArray(content) && content.map((item, index) => (
                                                        <Alert key={index} color={color} variant="ghost" className="text-sm font-medium text-black">
                                                            {item}
                                                        </Alert>
                                                    ))}
                                                    {(!content || content.length === 0) && <Typography color="gray">No issues found.</Typography>}
                                                </ul>
                                            )}
                                        </TabPanel>
                                    ))}
                                </TabsBody>
                            </Tabs>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
}
