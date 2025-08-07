import React from 'react';

const CourseList = ({ courses, titleColor, topicColor }) => {
  return (
    <div>
      <h2 style={{ color: titleColor }}>📚 Course List</h2>
      <ul>
        {courses.map((course, index) => (
          <li key={index}>
            <strong>{course.courseName}</strong>
            <ul>
              {course.topics.map((topic, i) => (
                <li key={i} style={{ color: topicColor }}>• {topic}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseList;
