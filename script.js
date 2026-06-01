// ================================
// CONFIG
// ================================

const API = "https://codepulse-backend-zzsb.onrender.com/api";
let token = localStorage.getItem("token");


// ================================
// SHOW TAB
// ================================

function showTab(tab) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));

    if (tab === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
        tabs[1].classList.add('active');
    }
}


// ================================
// LOGIN
// ================================

async function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    try {
        const res = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Login failed");
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", data.user.email);
        token = data.token;

        showApp(data.user.email);
        loadDashboard();
        loadProblems();

    } catch (err) {
        alert("Cannot connect to server. Is backend running?");
    }
}


// ================================
// REGISTER
// ================================

async function register() {
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirmPassword").value;

    if (!email || !password || !confirm) {
        alert("Please fill all fields!");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    try {
        const res = await fetch(`${API}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Registration failed");
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", data.user.email);
        token = data.token;

        showApp(data.user.email);
        loadDashboard();
        loadProblems();

    } catch (err) {
        alert("Cannot connect to server!");
    }
}


// ================================
// LOGOUT
// ================================

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    token = null;
    location.reload();
}


// ================================
// SHOW APP
// ================================

function showApp(email) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appContainer").style.display = "block";
    document.getElementById("welcome").innerText = `Welcome ${email}`;
}


// ================================
// AUTO LOGIN
// ================================

window.onload = function () {
    let user = localStorage.getItem("user");
    token = localStorage.getItem("token");

    if (user && token) {
        showApp(user);
        loadDashboard();
        loadProblems();

        // Reload after submit
        if (localStorage.getItem("reloadDashboard") === "true") {
            localStorage.removeItem("reloadDashboard");
            loadDashboard();
            loadProblems();
        }
    }
}


// ================================
// LOAD DASHBOARD (from backend)
// ================================

async function loadDashboard() {
    try {
        const res = await fetch(`${API}/user/dashboard`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        const data = await res.json();

        if (!res.ok) return;
        window.solvedProblemIds = data.solvedProblems || [];
        document.getElementById("streak").innerText = data.streak;
        document.getElementById("totalSolved").innerText = data.totalSolved;
        document.getElementById("total").innerText = data.totalProblems;
        document.getElementById("weak").innerText = data.weakTopic;

        updateCircle("easyCircle",   data.difficultyProgress.easy.solved,   data.difficultyProgress.easy.total   || 1);
        updateCircle("mediumCircle", data.difficultyProgress.medium.solved, data.difficultyProgress.medium.total || 1);
        updateCircle("hardCircle",   data.difficultyProgress.hard.solved,   data.difficultyProgress.hard.total   || 1);

    } catch (err) {
        console.log("Dashboard error", err);
    }
}


// ================================
// ADD PROBLEM
// ================================

async function addProblem() {
    let title = document.getElementById("title").value;
    let difficulty = document.getElementById("difficulty").value;
    let topic = document.getElementById("topic").value;

    if (title === "" || difficulty === "" || topic === "") {
        alert("Fill all fields");
        return;
    }

    try {
        const res = await fetch(`${API}/problems`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ title, difficulty, topic })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Failed to add problem");
            return;
        }

        document.getElementById("title").value = "";
        document.getElementById("difficulty").value = "";
        document.getElementById("topic").value = "";

        alert("Problem added!");
        loadProblems();
        loadDashboard();

    } catch (err) {
        alert("Cannot connect to server.");
    }
}


// ================================
// LOAD PROBLEMS (from backend)
// ================================

async function loadProblems(search = "", topic = "") {
    try {
        let url = `${API}/problems?search=${search}&topic=${topic}`;

        const res = await fetch(url);
        const data = await res.json();

        displayProblems(data.problems || []);

    } catch (err) {
        console.log("Load problems error", err);
    }
}


// ================================
// DISPLAY PROBLEMS
// ================================

function displayProblems(problems) {
    let list = document.getElementById("list");
    list.innerHTML = "";

    if (problems.length === 0) {
        list.innerHTML = "<li>No problems found.</li>";
        return;
    }

    problems.forEach((problem) => {
        let li = document.createElement("li");
        const isSolved = window.solvedProblemIds && window.solvedProblemIds.includes(problem._id);
        li.innerHTML = `
            <span onclick="window.location.href='problem.html?id=${problem._id}'" style="cursor:pointer;">
                ${isSolved ? '✅' : '⭕'} ${problem.title} | ${problem.difficulty} | ${problem.topic}
            </span>
            <button onclick="deleteProblem('${problem._id}')">Delete</button>
        `;
        list.appendChild(li);
    });
}


// ================================
// DELETE PROBLEM
// ================================

async function deleteProblem(id) {
    try {
        const res = await fetch(`${API}/problems/${id}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        });

        const data = await res.json();
        alert(data.message);
        loadProblems();
        loadDashboard();

    } catch (err) {
        alert("Cannot connect to server.");
    }
}


// ================================
// SEARCH
// ================================

function searchProblem() {
    let search = document.getElementById("searchInput").value;
    let topic = document.getElementById("topicFilter").value;
    loadProblems(search, topic);
}


// ================================
// PROGRESS CIRCLES
// ================================

function updateCircle(id, count, total) {
    let percentage = Math.round((count / total) * 100);
    let circle = document.getElementById(id);
    if (!circle) return;

    circle.style.background = `conic-gradient(
        white ${percentage}%,
        rgba(255,255,255,0.2) ${percentage}%
    )`;
    circle.innerText = percentage + "%";
}
