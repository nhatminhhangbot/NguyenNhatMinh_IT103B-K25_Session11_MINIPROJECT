let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];
let nextId = 5;
function showMenu() {
    return prompt(
  `===== STUDENT MANAGEMENT SYSTEM =====
  1. Create Student
  2. Read All Students
  3. Filter Scholarship Candidates (GPA > 8.0)
  4. Update Student Profile
  5. Delete Record
  6. Compliance Verification
  7. Academic Statistics
  8. Data Normalization
  0. Exit
  ======================================
  Enter your choice:` );
  }
function createStudent() {
    const name = prompt("Enter student name:");
    if (!name || name.trim() === "") {
        alert("Name cannot be empty!");
        return;
    }
    const age = parseInt(prompt("Enter age:"));
    if (isNaN(age) || age <= 0) {
        alert("Invalid age!");
        return;
    }
    const gpa = parseFloat(prompt("Enter GPA (0.0 - 10.0):"));
    if (isNaN(gpa) || gpa < 0 || gpa > 10) {
        alert("Invalid GPA!");
        return;
    }
    const statusInput = prompt("Enter status (active/inactive):");
    if (!statusInput || 
        (statusInput.toLowerCase() !== "active" && 
        statusInput.toLowerCase() !== "inactive")) {
        alert('Status must be "active" or "inactive"!');
        return;
    }
    const newStudent = {
        id: nextId++,
        name: name.trim(),
        age: age,
        gpa: gpa,
        status: statusInput.toLowerCase()
    };
    students.push(newStudent);
    alert("Student created successfully!");
}
function readAllStudents() {
    let result = "===== ALL STUDENTS =====\n";
    result += "-".repeat(50) + "\n";
    if (students.length === 0) {
        result += "No records found.";
    } else {
        students.forEach(s => {
          result += `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}\n`;
        });
        result += "-".repeat(50);
        result += `\nTotal: ${students.length} student(s)`;
    }
    alert(result);
}
function filterScholarship() {
    const candidates = students.filter(s => s.gpa > 8.0);
    let result = "===== SCHOLARSHIP CANDIDATES =====\n";
    result += "-".repeat(50) + "\n";
    if (candidates.length === 0) {
        result += "No records found.";
    } else {
        candidates.forEach(s => {
          result += `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}\n`;
        });
        result += "-".repeat(50);
        result += `\nTotal: ${candidates.length} student(s)`;
    }
    alert(result);
}
function updateStudent() {
    const id = parseInt(prompt("Enter student ID to update:"));
    const student = students.find(s => s.id === id);
    if (!student) {
        alert(`No student found with ID: ${id}`);
        return;
    }
    const newName = prompt(`New name (current: ${student.name})`);
    const newGpa = prompt(`New GPA (current: ${student.gpa})`);
    if (newName && newName.trim() !== "") {
        student.name = newName.trim();
    }
    if (newGpa && newGpa.trim() !== "") {
        const parsed = parseFloat(newGpa);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 10) {
            student.gpa = parsed;
        } else {
            alert("Invalid GPA value. GPA not updated.");
        }
    }
    alert("Student updated successfully!");
}
function deleteStudent() {
    const id = parseInt(prompt("Enter student ID to delete:"));
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        alert(`No student found with ID: ${id}`);
        return;
    }
    const confirmDelete = prompt("Are you sure you want to delete? Type 'yes' to confirm:");
    if (confirmDelete && confirmDelete.toLowerCase() === "yes") {
        students.splice(index, 1);
        alert("Student has been deleted.");
    } else {
        alert("Deletion cancelled.");
    }
}
function complianceVerification() {
    const hasMinor = students.some(s => s.age < 18);
    const allActive = students.every(s => s.status === "active");
    let result = "===== COMPLIANCE VERIFICATION =====\n";
    result += `Has at least one student under 18: ${hasMinor ? "YES" : "NO"}\n`;
    result += `All students have "active" status: ${allActive ? "YES" : "NO"}`;
    alert(result);
}
function academicStatistics() {
    if (students.length === 0) {
      alert("No students in the list!");
      return;
    }
    const totalGPA = students.reduce((sum, s) => sum + s.gpa, 0);
    const avgGPA = total / students.length;
    const highest = students.reduce((max, s) => 
      s.gpa > max.gpa ? s : max
    );
    const lowest = students.reduce((min, s) => 
      s.gpa < min.gpa ? s : min
    );
    let result = "===== ACADEMIC STATISTICS =====\n";
    result += `Total students: ${students.length}\n`;
    result += `Total GPA sum: ${totalGPA.toFixed(2)}\n`;
    result += `Average GPA: ${avgGPA.toFixed(2)}\n`;
    result += `Highest GPA: ${highest.name} (${highest.gpa})\n`;
    result += `Lowest GPA: ${lowest.name} (${lowest.gpa})`;
    alert(result);
}
function dataNormalization() {
    const normalized = students.map(s => ({
      ...s,
      name: s.name.toUpperCase()
    }));
    let result = "===== NORMALIZED DATA (UPPERCASE NAMES) =====\n";
    result += "-".repeat(50) + "\n";
    normalized.forEach(s => {
        result += `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}\n`;
    });
    result += "-".repeat(50);
    result += `\nTotal: ${normalized.length} student(s)`;
    alert(result);
}
function main() {
    let running = true;
    while (running) {
        const choice = showMenu();
        switch (choice) {
          case "1": 
            createStudent(); 
            break;
          case "2": 
            readAllStudents(); 
            break;
          case "3": 
            filterScholarship(); 
            break;
          case "4": 
            updateStudent(); 
            break;
          case "5": 
            deleteStudent(); 
            break;
          case "6": 
            complianceVerification(); 
            break;
          case "7": 
            academicStatistics(); 
            break;
          case "8": 
            dataNormalization(); 
            break;
          case "0":
            alert("Goodbye! Thank you for using Student Management System.");
            running = false;
            break;
          case null:
            running = false;
            break;
          default:
            alert("Invalid choice! Please enter a number from 0 to 8.");
        }
    }
}
main();