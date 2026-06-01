// ================================
// CONFIG
// ================================

const API = "https://codepulse-backend-zzsb.onrender.com/api";
const token = localStorage.getItem("token");

// Get problem ID from URL
const urlParams = new URLSearchParams(window.location.search);
const problemId = urlParams.get("id");

let monacoEditor = null;

// Default code templates per language
const templates = {
    javascript: `// Write your solution here
function solution() {
    // your code here
    
}

solution();`,

    python: `# Write your solution here
def solution():
    # your code here
    pass

solution()`,

    java: `// Write your solution here
public class Solution {
    public static void main(String[] args) {
        // your code here
    }
}`,

    cpp: `// Write your solution here
#include <iostream>
using namespace std;

int main() {
    // your code here
    return 0;
}`
};


// ================================
// LOAD MONACO EDITOR
// ================================

require.config({
    paths: {
        vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs'
    }
});

require(['vs/editor/editor.main'], function () {
    monacoEditor = monaco.editor.create(
        document.getElementById('monaco-editor'), {
            value: templates.javascript,
            language: 'javascript',
            theme: 'vs-dark',
            fontSize: 14,
            minimap: { enabled: false },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            fontFamily: 'Consolas, monospace',
            lineNumbers: 'on',
            roundedSelection: true,
            padding: { top: 10 }
        }
    );

    // Load problem after editor is ready
    loadProblem();
});


// ================================
// LOAD PROBLEM FROM BACKEND
// ================================

async function loadProblem() {
    if (!problemId) {
        document.getElementById("problemPanel").innerHTML = `
            <div class="loading">❌ No problem selected.</div>
        `;
        return;
    }

    try {
        const res = await fetch(`${API}/problems/${problemId}`);
        const problem = await res.json();

        if (!res.ok) {
            document.getElementById("problemPanel").innerHTML = `
                <div class="loading">❌ Problem not found.</div>
            `;
            return;
        }

        renderProblem(problem);

    } catch (err) {
        document.getElementById("problemPanel").innerHTML = `
            <div class="loading">❌ Cannot connect to server.</div>
        `;
    }
}


// ================================
// RENDER PROBLEM
// ================================

function renderProblem(problem) {
    document.title = `CodePulse - ${problem.title}`;

    document.getElementById("problemPanel").innerHTML = `
        <div class="problem-title">${problem.title}</div>

        <span class="difficulty-badge ${problem.difficulty}">${problem.difficulty}</span>
        <span class="topic-badge">${problem.topic}</span>

        <div class="section-title">📝 Description</div>
        <div class="description">
            ${problem.description || "Solve this problem using the most efficient approach. Write clean, readable code and consider edge cases."}
        </div>

        <div class="section-title">💡 Example</div>
        <div class="example-box">
            <b>Input:</b>  [2, 7, 11, 15], target = 9<br>
            <b>Output:</b> [0, 1]<br>
            <b>Explanation:</b> nums[0] + nums[1] = 2 + 7 = 9
        </div>

        <div class="section-title">📌 Constraints</div>
        <div class="description">
            ${problem.constraints || "• 1 ≤ nums.length ≤ 10⁴<br>• -10⁹ ≤ nums[i] ≤ 10⁹<br>• Only one valid answer exists."}
        </div>
    `;
}


// ================================
// CHANGE LANGUAGE
// ================================

function changeLanguage() {
    const lang = document.getElementById("languageSelect").value;

    // Update Monaco language
    monaco.editor.setModelLanguage(monacoEditor.getModel(), lang === 'cpp' ? 'cpp' : lang);

    // Set template
    monacoEditor.setValue(templates[lang]);
}


// ================================
// RUN CODE - Piston API (Free, No Auth)
// ================================

async function runCode() {
    const code = monacoEditor.getValue();
    const outputBox = document.getElementById("outputBox");
    const lang = document.getElementById("languageSelect").value;

    if (!code.trim()) {
        outputBox.innerText = "⚠️ Please write some code first!";
        outputBox.className = "output-box error";
        return;
    }

    outputBox.innerText = "⏳ Running...";
    outputBox.className = "output-box";

    // Piston API language mapping
    const langMap = {
        javascript: { language: "javascript", version: "18.15.0", filename: "main.js" },
        python:     { language: "python",     version: "3.10.0",  filename: "main.py" },
        java:       { language: "java",       version: "15.0.2",  filename: "Main.java" },
        cpp:        { language: "c++",        version: "10.2.0",  filename: "main.cpp" }
    };

    const selected = langMap[lang];

    // For JavaScript - run directly in browser (faster!)
    if (lang === "javascript") {
        try {
            let output = "";
            const originalLog = console.log;
            console.log = (...args) => { output += args.join(" ") + "\n"; };
            eval(code);
            console.log = originalLog;
            outputBox.innerText = output || "✅ Code ran (no output)";
            outputBox.className = "output-box";
        } catch (err) {
            outputBox.innerText = `❌ Error: ${err.message}`;
            outputBox.className = "output-box error";
        }
        return;
    }

    // For Python, Java, C++ - use Piston API
    try {
        const response = await fetch("http://localhost:5000/api/execute", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            code: code,
          language: lang
})
        });

        const result = await response.json();
        if (result.stdout) {
            outputBox.innerText = result.stdout;
            outputBox.className = "output-box";
        } else if (result.stderr) {
            outputBox.innerText = "❌ Error:\n" + result.stderr;
            outputBox.className = "output-box error";
        } else {
            outputBox.innerText = "✅ Code ran (no output)";
            outputBox.className = "output-box";
        }

    } catch (err) {
        outputBox.innerText = "❌ Could not connect to code runner. Check internet!";
        outputBox.className = "output-box error";
    }
}


// ================================
// SUBMIT CODE
// ================================

async function submitCode() {
    if (!token) {
        alert("Please login first!");
        window.location.href = "index.html";
        return;
    }

    const code = monacoEditor.getValue();
    const language = document.getElementById("languageSelect").value;
    const verdict = document.getElementById("verdict");
    const outputBox = document.getElementById("outputBox");

    if (!code.trim()) {
        alert("Please write some code first!");
        return;
    }

    outputBox.innerText = "⏳ Submitting...";
    verdict.className = "verdict";

    try {
        const res = await fetch(`${API}/submissions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ problemId, code, language })
        });

        const data = await res.json();

        if (data.submission.verdict === "Accepted") {
            outputBox.innerText = `✅ Accepted!\nRuntime: ${data.submission.runtime}ms\nMemory: ${data.submission.memory}KB`;
            verdict.innerText = "🎉 Accepted!";
            localStorage.setItem("reloadDashboard", "true");
            verdict.className = "verdict accepted";

            if (data.streak) {
                setTimeout(() => alert(`🔥 Streak: ${data.streak} Days!`), 500);
            }
        } else {
            outputBox.innerText = `❌ ${data.submission.verdict}`;
            verdict.innerText = `❌ ${data.submission.verdict}`;
            verdict.className = "verdict wrong";
        }

    } catch (err) {
        outputBox.innerText = "❌ Cannot connect to server.";
        outputBox.className = "output-box error";
    }
}
// ================================
// GO BACK
// ================================
function goBack() {
    localStorage.setItem("reloadDashboard", "true");
    window.location.href = "index.html";
}