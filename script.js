const API_URL = "http://localhost:8080/expenses";

// Load expenses
function loadExpenses() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("expenseTable");
            table.innerHTML = "";

            data.forEach(exp => {
                table.innerHTML += `
                    <tr>
                        <td>${exp.title}</td>
                        <td>₹ ${exp.amount}</td>
                        <td>${exp.category}</td>
                        <td>${exp.date}</td>
                        <td>
                            <button class="delete" onclick="deleteExpense(${exp.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Add expense
function addExpense() {
    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (!title || !amount || !category || !date) {
        alert("Please enter all details");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, amount, category, date })
    }).then(() => {
        loadExpenses();
        document.getElementById("title").value = "";
        document.getElementById("amount").value = "";
        document.getElementById("category").value = "";
        document.getElementById("date").value = "";
    });
}

// Delete expense
function deleteExpense(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => loadExpenses());
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
}

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

loadExpenses();
