"use client";

import { useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";

export default function ScoreForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [scores, setScores] = useState([""]);

  const handleScoreChange = (index, value) => {
    const newScores = [...scores];
    newScores[index] = value;
    setScores(newScores);
  };

  const addScoreField = () => {
    setScores([...scores, ""]);
  };

  const removeScoreField = (index) => {
    if (scores.length > 1) {
      const newScores = scores.filter((_, i) => i !== index);
      setScores(newScores);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && scores.some(score => score.trim() !== "")) {
      const validScores = scores.filter(score => score.trim() !== "").map(score => parseFloat(score));
      onAddStudent({ name: name.trim(), scores: validScores });
      setName("");
      setScores([""]);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Add New Student</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Student Name"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          fullWidth
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Scores</label>
          {scores.map((score, index) => (
            <div key={index} className="flex items-center space-x-2 mb-2">
              <Input
                type="number"
                placeholder={`Score ${index + 1}`}
                value={score}
                onChange={(e) => handleScoreChange(index, e.target.value)}
                min="0"
                max="100"
                step="0.01"
                fullWidth
              />
              {scores.length > 1 && (
                <Button
                  type="button"
                  size="sm"
                  color="danger"
                  variant="flat"
                  onClick={() => removeScoreField(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            size="sm"
            color="secondary"
            variant="flat"
            onClick={addScoreField}
            className="mt-2"
          >
            Add Another Score
          </Button>
        </div>
        <Button type="submit" color="primary" fullWidth>
          Add Student
        </Button>
      </form>
    </div>
  );
}
