"use client";

import { useState } from "react";
import Navbar from "../ui/Navbar";
import { Button } from "@heroui/button";

export default function Settings() {
  const [settings, setSettings] = useState({
    schoolName: "Sample School",
    gradingScale: "Standard",
    passingGrade: "C",
    notifications: true,
    darkMode: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    // In a real app, this would save to a backend
    alert("Settings saved successfully!");
  };

  const handleReset = () => {
    setSettings({
      schoolName: "Sample School",
      gradingScale: "Standard",
      passingGrade: "C",
      notifications: true,
      darkMode: false,
    });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Settings - Result Management System
        </h1>

        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
          <form className="space-y-6">
            {/* School Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">School Information</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700">
                    School Name
                  </label>
                  <input
                    type="text"
                    id="schoolName"
                    name="schoolName"
                    value={settings.schoolName}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Grading Settings */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Grading Settings</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="gradingScale" className="block text-sm font-medium text-gray-700">
                    Grading Scale
                  </label>
                  <select
                    id="gradingScale"
                    name="gradingScale"
                    value={settings.gradingScale}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Standard">Standard (A-F)</option>
                    <option value="Percentage">Percentage</option>
                    <option value="GPA">GPA Scale</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="passingGrade" className="block text-sm font-medium text-gray-700">
                    Passing Grade
                  </label>
                  <select
                    id="passingGrade"
                    name="passingGrade"
                    value={settings.passingGrade}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
              </div>
            </div>

            {/* System Preferences */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">System Preferences</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="notifications"
                    name="notifications"
                    checked={settings.notifications}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="notifications" className="ml-2 block text-sm text-gray-900">
                    Enable email notifications
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="darkMode"
                    name="darkMode"
                    checked={settings.darkMode}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="darkMode" className="ml-2 block text-sm text-gray-900">
                    Enable dark mode
                  </label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="flat"
                onClick={handleReset}
                className="px-4 py-2"
              >
                Reset to Defaults
              </Button>
              <Button
                type="button"
                color="primary"
                onClick={handleSave}
                className="px-4 py-2"
              >
                Save Settings
              </Button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
