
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

    const searchValue =
        (document.getElementById("dashboardSearch")?.value || "")
        .toLowerCase();

    const selectedStatus =
        document.getElementById("statusFilter")?.value || "All";

    document.getElementById("totalComplaints").innerText =
        complaints.length;

    const complaintList =
        document.getElementById("complaintList");

    complaintList.innerHTML = "";

    const filtered = complaints
        .map((c, index) => ({ c, index }))
        .filter(item => {

            const c = item.c;

            const matchSearch =
                String(c.id || "").toLowerCase().includes(searchValue) ||
                String(c.name || "").toLowerCase().includes(searchValue) ||
                String(c.mobile || "").includes(searchValue) ||
                String(c.location || "").toLowerCase().includes(searchValue);

            const matchStatus =
                selectedStatus === "All" ||
                c.status === selectedStatus;

            return matchSearch && matchStatus;
        });

    if (filtered.length === 0) {
        complaintList.innerHTML = "<p>No Complaints Found!</p>";
        return;
    }

    filtered.forEach(function(item) {

        const c = item.c;
        const index = item.index;

        complaintList.innerHTML += `
            <div class="complaint-card">
                <h3>Complaint ID: ${c.id}</h3>
                <p><b>Name:</b> ${c.name}</p>
                <p><b>Mobile:</b> ${c.mobile}</p>
                <p><b>Issue:</b> ${c.issue || c.category || ""}</p>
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
function updateDashboardCounts() {
    let complaints = JSON.parse(
        localStorage.getItem("complaints") || "[]"
    );

    let total = complaints.length;

    let pending = complaints.filter(
        c => c.status === "Pending"
    ).length;

    let resolved = complaints.filter(
        c => c.status === "Resolved"
    ).length;

    document.getElementById("totalComplaints").innerText = total;

    document.getElementById("pendingComplaints").innerText = pending;

    document.getElementById("resolvedComplaints").innerText = resolved;
}

updateDashboardCounts();

document.getElementById("dashboardSearch")
    .addEventListener("input", showComplaints);

document.getElementById("statusFilter")
    .addEventListener("change", showComplaints);

