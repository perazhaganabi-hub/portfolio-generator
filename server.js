const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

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
Highly motivated and creative problem solver with strong teamwork and leadership skills.
`;

    res.json({ result: generatedPortfolio });

  } catch (err) {
    console.log(err);
    res.status(500).json({ result: "Internal Server Error 😅" });
  }
});

app.listen(5000, () => {
  console.log("🔥 Server running on http://localhost:5000");
});