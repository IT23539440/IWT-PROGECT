// src/api.js

// Existing export
export const getCourses = async () => {
  const response = await fetch('/api/courses');
  return response.json();
};

// New export: getStudents
export const getStudents = async () => {
  const response = await fetch('/api/students'); // adjust the endpoint if needed
  return response.json();
};
