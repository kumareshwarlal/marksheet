function calculate() {
    const fields = ["dpco", "fds", "dm", "oops", "ds"];
    let allValid = true;

    // Clear previous errors
    fields.forEach(f => document.getElementById(f + "Error").innerHTML = "");

    // Check empty and value > 100
    fields.forEach(f => {
        let value = document.getElementById(f).value;
        if (value === "") {
            document.getElementById(f + "Error").innerHTML = f + " field is empty.";
            allValid = false;
        } else if (parseInt(value) > 100) {
            document.getElementById(f + "Error").innerHTML = f + " cannot be greater than 100.";
            allValid = false;
        }
    });

    if (!allValid) return;

    // Parse integer values
    let dpco = parseInt(document.getElementById("dpco").value);
    let fds = parseInt(document.getElementById("fds").value);
    let dm = parseInt(document.getElementById("dm").value);
    let oops = parseInt(document.getElementById("oops").value);
    let ds = parseInt(document.getElementById("ds").value);

    let marks = [dpco, fds, dm, oops, ds];
    let subjects = ["DPCO", "Foundation of Data Science", "Discrete Mathematics", "OOPS", "Data Structure"];

    let total = dpco + fds + dm + oops + ds;
    let avg = total / 5;

    let failSubjects = [];
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] < 50) failSubjects.push(subjects[i]);
    }

    let statusBox = document.getElementById("statusBox");
    let gradeBox = document.getElementById("gradeBox");
    let totalBox = document.getElementById("totalBox");
    let avgBox = document.getElementById("avgBox");

    if (failSubjects.length > 0) {
        statusBox.innerHTML = "Status: FAIL (" + failSubjects.join(", ") + ")";
        statusBox.classList.remove("pass");
        statusBox.classList.add("fail");
        gradeBox.innerHTML = "Grade: -";
    } else {
        statusBox.innerHTML = "Status: PASS";
        statusBox.classList.remove("fail");
        statusBox.classList.add("pass");

        let grade = "";
        if (total >= 470) grade = "O";
        else if (total >= 400) grade = "A";
        else grade = "B";

        gradeBox.innerHTML = "Grade: " + grade;
    }

    totalBox.innerHTML = "Total: " + total;
    avgBox.innerHTML = "Average: " + avg.toFixed(2);
}
