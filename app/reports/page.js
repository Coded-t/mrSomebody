"use client";

import { useState, useEffect } from "react";
import Navbar from "../ui/Navbar";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function Reports() {
  const [students, setStudents] = useState([]);

  // Add sample data on component mount
  useEffect(() => {
    const sampleStudents = [
      {
        id: 1,
        name: "Obafemi Taiwo",
        scores: [85, 90, 88],
        total: 263,
        average: 87.67,
        grade: "B",
      },
      {
        id: 2,
        name: "Jane Smith",
        scores: [92, 95, 89],
        total: 276,
        average: 92.00,
        grade: "A",
      },
      {
        id: 3,
        name: "Alice Johnson",
        scores: [78, 82, 80],
        total: 240,
        average: 80.00,
        grade: "B",
      },
      {
        id: 4,
        name: "Bob Brown",
        scores: [65, 70, 68],
        total: 203,
        average: 67.67,
        grade: "D",
      },
      {
        id: 5,
        name: "Charlie Wilson",
        scores: [95, 98, 97],
        total: 290,
        average: 96.67,
        grade: "A",
      },
      {
        id: 6,
        name: "Diana Lee",
        scores: [88, 85, 90],
        total: 263,
        average: 87.67,
        grade: "B",
      },
      {
        id: 7,
        name: "Edward Davis",
        scores: [72, 75, 70],
        total: 217,
        average: 72.33,
        grade: "C",
      },
      {
        id: 8,
        name: "Fiona Garcia",
        scores: [60, 65, 58],
        total: 183,
        average: 61.00,
        grade: "D",
      },
      {
        id: 9,
        name: "George Miller",
        scores: [89, 92, 91],
        total: 272,
        average: 90.67,
        grade: "A",
      },
      {
        id: 10,
        name: "Hannah Taylor",
        scores: [76, 80, 78],
        total: 234,
        average: 78.00,
        grade: "C",
      },
      {
        id: 11,
        name: "Ian Anderson",
        scores: [83, 87, 85],
        total: 255,
        average: 85.00,
        grade: "B",
      },
      {
        id: 12,
        name: "Julia Thomas",
        scores: [94, 96, 95],
        total: 285,
        average: 95.00,
        grade: "A",
      },
      {
        id: 13,
        name: "Kevin Jackson",
        scores: [69, 72, 71],
        total: 212,
        average: 70.67,
        grade: "C",
      },
      {
        id: 14,
        name: "Laura White",
        scores: [55, 60, 58],
        total: 173,
        average: 57.67,
        grade: "F",
      },
      {
        id: 15,
        name: "Michael Harris",
        scores: [91, 89, 93],
        total: 273,
        average: 91.00,
        grade: "A",
      },
      {
        id: 16,
        name: "Natalie Martin",
        scores: [74, 78, 76],
        total: 228,
        average: 76.00,
        grade: "C",
      },
      {
        id: 17,
        name: "Oliver Thompson",
        scores: [86, 84, 88],
        total: 258,
        average: 86.00,
        grade: "B",
      },
      {
        id: 18,
        name: "Paula Garcia",
        scores: [67, 70, 69],
        total: 206,
        average: 68.67,
        grade: "D",
      },
      {
        id: 19,
        name: "Quinn Robinson",
        scores: [98, 97, 99],
        total: 294,
        average: 98.00,
        grade: "A",
      },
      {
        id: 20,
        name: "Rachel Clark",
        scores: [81, 85, 83],
        total: 249,
        average: 83.00,
        grade: "B",
      },
    ];
    setStudents(sampleStudents);
  }, []);

  // Calculate grade distribution
  const gradeCounts = students.reduce((acc, student) => {
    acc[student.grade] = (acc[student.grade] || 0) + 1;
    return acc;
  }, {});

  const chartData = [
    { grade: "A", count: gradeCounts.A || 0 },
    { grade: "B", count: gradeCounts.B || 0 },
    { grade: "C", count: gradeCounts.C || 0 },
    { grade: "D", count: gradeCounts.D || 0 },
    { grade: "F", count: gradeCounts.F || 0 },
  ];

  // Calculate statistics
  const totalStudents = students.length;
  const averageScore = students.length > 0
    ? (students.reduce((sum, student) => sum + student.average, 0) / students.length).toFixed(2)
    : 0;
  const highestScore = students.length > 0 ? Math.max(...students.map(s => s.average)) : 0;
  const lowestScore = students.length > 0 ? Math.min(...students.map(s => s.average)) : 0;

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Reports - Result Management System
        </h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-700">Total Students</h3>
            <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-700">Average Score</h3>
            <p className="text-3xl font-bold text-green-600">{averageScore}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-700">Highest Score</h3>
            <p className="text-3xl font-bold text-purple-600">{highestScore}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-700">Lowest Score</h3>
            <p className="text-3xl font-bold text-red-600">{lowestScore}</p>
          </div>
        </div>

        {/* Grade Distribution Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Grade Distribution</h2>
          <div className="w-full h-64">
            <BarChart width={600} height={300} data={chartData}>
              <XAxis dataKey="grade" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Top Performers</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left">Rank</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Average</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Grade</th>
                </tr>
              </thead>
              <tbody>
                {students
                  .sort((a, b) => b.average - a.average)
                  .slice(0, 5)
                  .map((student, index) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{index + 1}</td>
                      <td className="border border-gray-300 px-4 py-2">{student.name}</td>
                      <td className="border border-gray-300 px-4 py-2">{student.average}</td>
                      <td className="border border-gray-300 px-4 py-2">
                        <span
                          className={`px-2 py-1 rounded text-white ${
                            student.grade === "A"
                              ? "bg-green-500"
                              : student.grade === "B"
                              ? "bg-blue-500"
                              : student.grade === "C"
                              ? "bg-yellow-500"
                              : student.grade === "D"
                              ? "bg-orange-500"
                              : "bg-red-500"
                          }`}
                        >
                          {student.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
