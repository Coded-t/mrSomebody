"use client";

import { useState, useEffect } from "react";
import Navbar from "../ui/Navbar";
import StudentTable from "../ui/StudentTable";
import ScoreForm from "../ui/ScoreForm";

export default function Dashboard() {
  const [students, setStudents] = useState([]);

  // Function to calculate total score
  const calculateTotal = (scores) => {
    return scores.reduce((sum, score) => sum + parseFloat(score || 0), 0);
  };

  // Function to calculate average score
  const calculateAverage = (scores) => {
    const total = calculateTotal(scores);
    return scores.length > 0 ? (total / scores.length).toFixed(2) : 0;
  };

  // Function to assign grade based on average
  const assignGrade = (average) => {
    if (average >= 90) return "A";
    if (average >= 80) return "B";
    if (average >= 70) return "C";
    if (average >= 60) return "D";
    return "F";
  };

  // Function to add a new student
  const addStudent = (studentData) => {
    const newStudent = {
      id: Date.now(),
      name: studentData.name,
      scores: studentData.scores,
      total: calculateTotal(studentData.scores),
      average: calculateAverage(studentData.scores),
      grade: assignGrade(calculateAverage(studentData.scores)),
    };
    setStudents([...students, newStudent]);
  };

  // Function to update an existing student
  const updateStudent = (id, studentData) => {
    setStudents(students.map(student =>
      student.id === id
        ? {
            ...student,
            name: studentData.name,
            scores: studentData.scores,
            total: calculateTotal(studentData.scores),
            average: calculateAverage(studentData.scores),
            grade: assignGrade(calculateAverage(studentData.scores)),
          }
        : student
    ));
  };

  // Function to delete a student
  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  // Add sample data on component mount
  useEffect(() => {
    const sampleStudents = [
      {
        id: 1,
        name: "John Doe",
        scores: [85, 90, 88],
        total: 263,
        average: "87.67",
        grade: "B",
      },
      {
        id: 2,
        name: "Jane Smith",
        scores: [92, 95, 89],
        total: 276,
        average: "92.00",
        grade: "A",
      },
      {
        id: 3,
        name: "Alice Johnson",
        scores: [78, 82, 80],
        total: 240,
        average: "80.00",
        grade: "B",
      },
      {
        id: 4,
        name: "Bob Brown",
        scores: [65, 70, 68],
        total: 203,
        average: "67.67",
        grade: "D",
      },
      {
        id: 5,
        name: "Charlie Wilson",
        scores: [95, 98, 97],
        total: 290,
        average: "96.67",
        grade: "A",
      },
      {
        id: 6,
        name: "Diana Lee",
        scores: [88, 85, 90],
        total: 263,
        average: "87.67",
        grade: "B",
      },
      {
        id: 7,
        name: "Edward Davis",
        scores: [72, 75, 70],
        total: 217,
        average: "72.33",
        grade: "C",
      },
      {
        id: 8,
        name: "Fiona Garcia",
        scores: [60, 65, 58],
        total: 183,
        average: "61.00",
        grade: "D",
      },
      {
        id: 9,
        name: "George Miller",
        scores: [89, 92, 91],
        total: 272,
        average: "90.67",
        grade: "A",
      },
      {
        id: 10,
        name: "Hannah Taylor",
        scores: [76, 80, 78],
        total: 234,
        average: "78.00",
        grade: "C",
      },
      {
        id: 11,
        name: "Ian Anderson",
        scores: [83, 87, 85],
        total: 255,
        average: "85.00",
        grade: "B",
      },
      {
        id: 12,
        name: "Julia Thomas",
        scores: [94, 96, 95],
        total: 285,
        average: "95.00",
        grade: "A",
      },
      {
        id: 13,
        name: "Kevin Jackson",
        scores: [69, 72, 71],
        total: 212,
        average: "70.67",
        grade: "C",
      },
      {
        id: 14,
        name: "Laura White",
        scores: [55, 60, 58],
        total: 173,
        average: "57.67",
        grade: "F",
      },
      {
        id: 15,
        name: "Michael Harris",
        scores: [91, 89, 93],
        total: 273,
        average: "91.00",
        grade: "A",
      },
      {
        id: 16,
        name: "Natalie Martin",
        scores: [74, 78, 76],
        total: 228,
        average: "76.00",
        grade: "C",
      },
      {
        id: 17,
        name: "Oliver Thompson",
        scores: [86, 84, 88],
        total: 258,
        average: "86.00",
        grade: "B",
      },
      {
        id: 18,
        name: "Paula Garcia",
        scores: [67, 70, 69],
        total: 206,
        average: "68.67",
        grade: "D",
      },
      {
        id: 19,
        name: "Quinn Robinson",
        scores: [98, 97, 99],
        total: 294,
        average: "98.00",
        grade: "A",
      },
      {
        id: 20,
        name: "Rachel Clark",
        scores: [81, 85, 83],
        total: 249,
        average: "83.00",
        grade: "B",
      },
    ];
    setStudents(sampleStudents);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Dashboard - Result Management System
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ScoreForm onAddStudent={addStudent} />
          </div>
          <div className="lg:col-span-2">
            <StudentTable
              students={students}
              onUpdateStudent={updateStudent}
              onDeleteStudent={deleteStudent}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
