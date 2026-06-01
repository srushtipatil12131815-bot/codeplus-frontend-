const express = require('express');
const router = express.Router();

// ─── EXECUTE CODE ─────────────────────────────────────────────
// POST /api/execute
router.post('/', async (req, res) => {
    try {
        const { code, language } = req.body;

        if (!code || !language) {
            return res.status(400).json({ message: 'Code and language are required.' });
        }

        // Language mapping for Piston API
        const langMap = {
            javascript: { language: "javascript", version: "18.15.0", filename: "main.js" },
            python:     { language: "python",     version: "3.10.0",  filename: "main.py" },
            java:       { language: "java",       version: "15.0.2",  filename: "Main.java" },
            cpp:        { language: "c++",        version: "10.2.0",  filename: "main.cpp" }
        };

        const selected = langMap[language];
        if (!selected) {
            return res.status(400).json({ message: 'Unsupported language.' });
        }

        // Call Piston API from backend (no CORS issue!)
        const response = await fetch("https://emkc.org/api/v2/piston/execute", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                language: selected.language,
                version: selected.version,
                files: [{ name: selected.filename, content: code }]
            })
        });

        const result = await response.json();
        const run = result.run;

        res.json({
            stdout: run.stdout || "",
            stderr: run.stderr || "",
            code:   run.code
        });

    } catch (error) {
        res.status(500).json({ message: 'Execution failed.', error: error.message });
    }
});

module.exports = router;
