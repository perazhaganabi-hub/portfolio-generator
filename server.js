const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve frontend files

// API Route
app.post("/generate", (req, res) => {
  try {
    const { name, skills, projects } = req.body;

    if (!name || !skills || !projects) {
      return res.status(400).json({
        result: "Please fill all fields da machan 🔥"
      });
    }

    const generatedPortfolio = `
👤 ABOUT ME
${name} is a passionate developer skilled in ${skills}.
Focused on building scalable and efficient applications.

🚀 PROJECTS
${projects}

💡 SKILLS
${skills}

🌟 PROFESSIONAL SUMMARY
Highly motivated and creative problem solver with strong teamwork ability.
`;

    res.json({ result: generatedPortfolio });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({
      result: "Internal Server Error 😅"
    });
  }
});

// 🔥 IMPORTANT FOR RENDER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});