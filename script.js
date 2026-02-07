// Demo credentials
const users = {
    student: { id: "S101", password: "student123" },
    mentor: { id: "M101", password: "mentor123" },
    warden: { id: "W101", password: "warden123" }
};

let leaveData = {};
let mentorApproved = false;

function login() {
    let role = document.getElementById("role").value;
    let userId = document.getElementById("userId").value;
    let password = document.getElementById("password").value;

    if (users[role] && users[role].id === userId && users[role].password === password) {
        document.getElementById("loginSection").classList.add("hidden");

        if (role === "student") {
            document.getElementById("studentSection").classList.remove("hidden");
        }
        if (role === "mentor") {
            document.getElementById("mentorSection").classList.remove("hidden");
        }
        if (role === "warden") {
            document.getElementById("wardenSection").classList.remove("hidden");
        }
    } else {
        alert("Invalid Login Credentials");
    }
}

function submitLeave() {
    leaveData.attendance = document.getElementById("attendance").value;
    leaveData.parentNumber = document.getElementById("parentNumber").value;

    if (leaveData.attendance < 75) {
        document.getElementById("result").innerText =
            "❌ Leave Rejected: Attendance below 75%";
        return;
    }

    document.getElementById("result").innerText =
        "✅ Leave Submitted. Waiting for Mentor Approval";
}

function mentorApprove() {
    mentorApproved = true;
    alert("📞 Mentor contacting parent at " + leaveData.parentNumber);
    document.getElementById("result").innerText =
        "✅ Mentor Approved. Waiting for Warden Approval";
}

function wardenApprove() {
    if (!mentorApproved) {
        alert("Mentor approval required first");
        return;
    }
    document.getElementById("result").innerText =
        "🎉 Leave Approved Successfully";
}

function reject() {
    document.getElementById("result").innerText =
        "❌ Leave Rejected";
}

