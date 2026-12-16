// Student Score Management System

// 1. Create an array of students
let students = [
    { name: "Ada", score: 85, department: "Computer Science" },
    { name: "John", score: 45, department: "Software Engineering" },
    { name: "Mary", score: 72, department: "Computer Science" },
    { name: "Emeka", score: 58, department: "Software Engineering" },
    { name: "Fatima", score: 38, department: "Computer Science" },
    { name: "Tobi", score: 91, department: "Software Engineering" }
];

// 2. Function to calculate average score
function calculateAverage(students) {
    let total = 0;
    for (let i = 0; i < students.length; i++) {
        total = total + students[i].score;
    }
    let average = total / students.length;
    return average;
}

// 3. Function to display details of one student
function displayStudent(student) {
    let result = "";
    if (student.score >= 50) {
        result = "Passed";
    } else {
        result = "Failed";
    }
    console.log("Name: " + student.name + " | Score: " + student.score + " | Department: " + student.department + " | Status: " + result);
}

// 4. Use push() to add a new student
students.push({ name: "Chiamaka", score: 67, department: "Computer Science" });
console.log("New student added successfully!");
console.log("-----------------------------------");

// 5. Use loop to display ALL students and their scores
console.log("ALL STUDENTS:");
for (let i = 0; i < students.length; i++) {
    displayStudent(students[i]);
}
console.log("-----------------------------------");

// 6. Use filter() to get students who passed
let passedStudents = students.filter(function(student) {
    return student.score >= 50;
});

console.log("STUDENTS WHO PASSED:");
for (let i = 0; i < passedStudents.length; i++) {
    console.log(passedStudents[i].name + " - " + passedStudents[i].score);
}
console.log("-----------------------------------");

// 7. Use filter() again to get students who failed
let failedStudents = students.filter(function(student) {
    return student.score < 50;
});

console.log("STUDENTS WHO FAILED:");
for (let i = 0; i < failedStudents.length; i++) {
    console.log(failedStudents[i].name + " - " + failedStudents[i].score);
}
console.log("-----------------------------------");

// 8. Use map() to get only names
let studentNames = students.map(function(student) {
    return student.name;
});

console.log("LIST OF STUDENTS' NAMES:");
console.log(studentNames);
console.log("-----------------------------------");

// 9. Display average score
let averageScore = calculateAverage(students);
console.log("AVERAGE SCORE OF THE CLASS: " + averageScore.toFixed(2));