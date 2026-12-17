
// Smart Civic Issue Reporter

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("complaintForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value;
            const mobile = document.getElementById("mobile").value;
            const issue = document.getElementById("issue").value;
            const location = document.getElementById("location").value;
            const description = document.getElementById("description").value;

            if (!name || !mobile || !issue || !location || !description) {
                alert("Please fill all details!");
                return;
            }

            const complaintId = "CIVIC" + Date.now();

            const complaint = {
                id: complaintId,
                name: name,
                mobile: mobile,
                issue: issue,
                location: location,
                description: description,
                status: "Pending"
            };

            let complaints = JSON.parse(
                localStorage.getItem("complaints") || "[]"
            );

            complaints.push(complaint);

            localStorage.setItem(
                "complaints",
                JSON.stringify(complaints)
            );

            alert(
                "Complaint Submitted Successfully!\nComplaint ID: " +
                complaintId
            );

            form.reset();
        });
    }

});
