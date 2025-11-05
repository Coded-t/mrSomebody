"use client";

import { Button } from "@heroui/button";
import { useState } from "react";

export default function StudentTable({ students, onUpdateStudent, onDeleteStudent }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: "", scores: [] });

  const handleEdit = (student) => {
    setEditingId(student.id);
    setEditData({ name: student.name, scores: [...student.scores] });
  };

  const handleSave = () => {
    onUpdateStudent(editingId, editData);
    setEditingId(null);
    setEditData({ name: "", scores: [] });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({ name: "", scores: [] });
  };

  const handleScoreChange = (index, value) => {
    const newScores = [...editData.scores];
    newScores[index] = value;
    setEditData({ ...editData, scores: newScores });
  };

  const addScoreField = () => {
    setEditData({ ...editData, scores: [...editData.scores, ""] });
  };

  const removeScoreField = (index) => {
    const newScores = editData.scores.filter((_, i) => i !== index);
    setEditData({ ...editData, scores: newScores });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Student Results</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Scores</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Total</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Average</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Grade</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">
                  {editingId === student.id ? (
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="w-full px-2 py-1 border rounded"
                    />
                  ) : (
                    student.name
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {editingId === student.id ? (
                    <div className="space-y-1">
                      {editData.scores.map((score, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={score}
                            onChange={(e) => handleScoreChange(index, e.target.value)}
                            className="w-16 px-2 py-1 border rounded"
                            placeholder="Score"
                          />
                          <button
                            onClick={() => removeScoreField(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={addScoreField}
                        className="text-blue-500 hover:text-blue-700 text-sm"
                      >
                        + Add Score
                      </button>
                    </div>
                  ) : (
                    student.scores.join(", ")
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2">{student.total}</td>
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
                <td className="border border-gray-300 px-4 py-2">
                  {editingId === student.id ? (
                    <div className="space-x-2">
                      <Button size="sm" color="primary" onClick={handleSave}>
                        Save
                      </Button>
                      <Button size="sm" variant="flat" onClick={handleCancel}>
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <div className="space-x-2">
                      <Button size="sm" color="secondary" onClick={() => handleEdit(student)}>
                        Edit
                      </Button>
                      <Button size="sm" color="danger" onClick={() => onDeleteStudent(student.id)}>
                        Delete
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {students.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No students added yet.</p>
      )}
    </div>
  );
}
