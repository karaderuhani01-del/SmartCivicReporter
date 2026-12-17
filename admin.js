
// ADMIN LOGIN
function adminLogin() {
    const username = document.getElementById("adminUsername").value;
    const password = document.getElementById("adminPassword").value;

    if (username === "admin" && password === "12345") {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("dashboardSection").style.display = "block";

        showComplaints();
        alert("Admin Login Successful!");
    } else {
        alert("Invalid Username or Password!");
    }
}

// DISPLAY ALL COMPLAINTS

function showComplaints() {
    const complaints = JSON.parse(
        localStorage.getItem("complaints") || "[]"
    );

    document.getElementById("totalComplaints").innerText =
        complaints.length;

    const complaintList =
        document.getElementById("complaintList");

    complaintList.innerHTML = "";

    complaints.forEach(function(c, index) {
        complaintList.innerHTML += `
            <div class="complaint-card">
                <h3>Complaint ID: ${c.id}</h3>

                <p><b>Name:</b> ${c.name}</p>
                <p><b>Mobile:</b> ${c.mobile}</p>
                <p><b>Issue:</b> ${c.issue}</p>
                <p><b>Location:</b> ${c.location}</p>
                <p><b>Description:</b> ${c.description}</p>

                <p><b>Status:</b></p>

                <select onchange="updateComplaintStatus(${index}, this.value)">
                    <option value="Pending" ${c.status === "Pending" ? "selected" : ""}>Pending</option>

                    <option value="In Progress" ${c.status === "In Progress" ? "selected" : ""}>In Progress</option>

                    <option value="Resolved" ${c.status === "Resolved" ? "selected" : ""}>Resolved</option>
                </select>
            </div>
            <hr>
        `;
    });
}

// UPDATE COMPLAINT STATUS
function updateComplaintStatus(index, newStatus) {
    const complaints = JSON.parse(
        localStorage.getItem("complaints") || "[]"
    );

    complaints[index].status = newStatus;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    alert("Complaint Status Updated Successfully!");

    showComplaints();
}


// ADMIN LOGOUT
function adminLogout() {
    document.getElementById("dashboardSection").style.display = "none";
    document.getElementById("loginSection").style.display = "block";
}
