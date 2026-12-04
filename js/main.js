
// Student Class
class Student {
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        if (!name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {
        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }
        this.#grade1 = Number(value);
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }
        this.#grade2 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }
        this.#grade3 = Number(value);
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// Students Array
const studentsList = [];

// Get HTML Elements
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentButton = document.getElementById("addStudent");
const mercyButton = document.getElementById("mercyButton");

const errorMessage = document.getElementById("errorMessage");
const studentsDisplay = document.getElementById("studentsList");
const finalReport = document.getElementById("finalReport");

// Add Student
addStudentButton.onclick = function () {
    try {
        errorMessage.textContent = "";
        errorMessage.classList.add("d-none");

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        // Display Student
        const studentItem = document.createElement("div");
        studentItem.className = "alert alert-light border mb-2";

        studentItem.textContent =
            `الطالب: ${student.name} | المتوسط: ${student.getAverage().toFixed(2)}%`;

        if (studentsList.length === 1) {
            studentsDisplay.innerHTML = "";
        }

        studentsDisplay.appendChild(studentItem);

        // Clear Inputs
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove("d-none");
    }
};

// Mercy Committee
mercyButton.onclick = function () {

    // Filter
    const strugglingStudents = studentsList.filter(student => {
        const average = student.getAverage();
        return average >= 40 && average <= 49;
    });

    // Check if there are no struggling students
    if (strugglingStudents.length === 0) {
        finalReport.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون يحتاجون إلى لجنة الرأفة.
            </div>
            <p>عدد الطلاب المتعثرين: 0</p>
        `;
        return;
    }

    // Map
    const updatedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            newAverage: student.getAverage() + 5
        };
    });

    // Reduce
    const totalAverage = updatedStudents.reduce((total, student) => {
        return total + student.newAverage;
    }, 0);

    const generalAverage = totalAverage / updatedStudents.length;

    // Display Final Report
    finalReport.innerHTML = `
        <div class="alert alert-success">
            <h5>تم تفعيل لجنة الرأفة بنجاح</h5>

            <p>
                عدد الطلاب المتعثرين:
                <strong>${updatedStudents.length}</strong>
            </p>

            <h6>أسماء الطلاب ومتوسطاتهم بعد الرأفة:</h6>

            <ul>
                ${updatedStudents.map(student => `
                    <li>
                        ${student.name} -
                        المتوسط الجديد: ${student.newAverage.toFixed(2)}%
                    </li>
                `).join("")}
            </ul>

            <hr>

            <h5>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(2)}%
            </h5>
        </div>
    `;
};
