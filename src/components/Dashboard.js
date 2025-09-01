import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const chartData = [
    { name: "Jan", value: 10 },
    { name: "Feb", value: 25 },
    { name: "Mar", value: 30 },
    { name: "Apr", value: 5 },
    { name: "May", value: 40 },
    { name: "Jun", value: 22 },
    { name: "Jul", value: 24 },
    { name: "Aug", value: 23 },
    { name: "Sep", value: 30 },
    { name: "Oct", value: 35 },
    { name: "Nov", value: 40 },
    { name: "Dec", value: 15 },
];
const Dashboard = () => {
    const cards = [
        { label: "Total Contacts", value: 1358, color: "bg-blue-500" },
        { label: "Total Opportunities", value: 2345, color: "bg-yellow-400" },
        { label: "Total Activities", value: 4564, color: "bg-sky-400" },
        { label: "Total Wins", value: 2320, color: "bg-green-500" },
    ];

    return (
        <div>
            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {cards.map((c, i) => (
                    <div
                        key={i}
                        className="bg-white shadow rounded-lg p-4 flex flex-col items-center"
                    >
                        <div
                            className={`w-12 h-12 flex items-center justify-center text-white rounded ${c.color}`}
                        >
                            📊
                        </div>
                        <p className="text-2xl font-bold mt-2">{c.value}</p>
                        <p className="text-gray-600">{c.label}</p>
                    </div>
                ))}
            </div>

            {/* Welcome Box */}
            {/* Welcome Box */}
            <div className="bg-white shadow rounded-lg p-4 mb-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
                    {/* Greeting Section */}
                    <div className="col-span-1 flex flex-col justify-between border border-gray-200 rounded-lg p-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            👋 Hi, Divya Senapati
                        </h2>
                        <p className="text-blue-500 font-semibold">Good Morning !</p>
                        <p className="text-gray-600">
                            Hope you have a great start to the day.
                        </p>
                        <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-lg font-medium">
                            11/07/2025, 10:00:00 am
                        </button>
                    </div>

                    {/* Contact */}
                    <div className="border border-blue-300 rounded-lg p-4 flex items-start gap-3 hover:shadow-md transition">
                        <div className="w-10 h-10 bg-blue-100 text-blue-500 flex items-center justify-center rounded-full text-xl">
                            👤
                        </div>
                        <div>
                            <h3 className="font-semibold">Create your first Contact</h3>
                            <p className="text-gray-600 text-sm">
                                Get started by adding your very first contact! Building your network
                            </p>
                        </div>
                        <span className="ml-auto text-blue-500 font-bold">+</span>
                    </div>

                    {/* Opportunity */}
                    <div className="border border-yellow-300 rounded-lg p-4 flex items-start gap-3 hover:shadow-md transition">
                        <div className="w-10 h-10 bg-yellow-100 text-yellow-500 flex items-center justify-center rounded-full text-xl">
                            💡
                        </div>
                        <div>
                            <h3 className="font-semibold">Create your new Opportunity</h3>
                            <p className="text-gray-600 text-sm">
                                Add an opportunity and see how easy it is to track stages.
                            </p>
                        </div>
                        <span className="ml-auto text-yellow-500 font-bold">+</span>
                    </div>

                    {/* Activity */}
                    <div className="border border-cyan-300 rounded-lg p-4 flex items-start gap-3 hover:shadow-md transition">
                        <div className="w-10 h-10 bg-cyan-100 text-cyan-500 flex items-center justify-center rounded-full text-xl">
                            📊
                        </div>
                        <div>
                            <h3 className="font-semibold">Create your first Activity</h3>
                            <p className="text-gray-600 text-sm">
                                Add an Activity and see how easy it is to track stages.
                            </p>
                        </div>
                        <span className="ml-auto text-cyan-500 font-bold">+</span>
                    </div>
                </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white shadow rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-500">
                                👤
                            </span>
                            <h3 className="font-semibold">Contact</h3>
                        </div>
                        <div className="flex gap-2">
                            <select className="border rounded px-2 py-1 text-sm">
                                <option>Last Week</option>
                                <option>Last Month</option>
                            </select>
                            <button className="border rounded px-2 py-1">⋮</button>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                dot={{ fill: "#3b82f6", r: 4 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Table */}
                <div className="bg-white shadow rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-500">
                                👤
                            </span>
                            <h3 className="font-semibold">All Contacts</h3>
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="border rounded px-2 py-1 text-sm"
                            />
                            <button className="border rounded px-2 py-1">⚙️</button>
                        </div>
                    </div>
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-sm">
                                <th className="text-left p-2">Name</th>
                                <th className="text-left p-2">Company</th>
                                <th className="text-left p-2">Email</th>
                                <th className="text-left p-2">Phone</th>
                                <th className="text-left p-2">Location</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array(5)
                                .fill()
                                .map((_, i) => (
                                    <tr key={i} className="border-b text-sm">
                                        <td className="p-2">Paresh Mohanty</td>
                                        <td className="p-2">EA Tech Pvt Ltd</td>
                                        <td className="p-2">paresh@eatechpvt.com</td>
                                        <td className="p-2">+91 9090093037</td>
                                        <td className="p-2">Odisha</td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    <div className="flex justify-between items-center mt-3 text-sm text-gray-600">
                        <span>Showing 1 to 4 of 10 entries</span>
                        <div className="flex gap-2">
                            <button className="px-2 py-1 border rounded">Previous</button>
                            <button className="px-2 py-1 border rounded bg-blue-500 text-white">
                                1
                            </button>
                            <button className="px-2 py-1 border rounded">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
