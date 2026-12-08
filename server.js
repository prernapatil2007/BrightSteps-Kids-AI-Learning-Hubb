require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "development_only_change_this_secret";

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/", rateLimit({ windowMs: 60 * 1000, limit: 100 }));

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
const dbFile = path.join(dataDir, "db.json");

const seed = {
  "users": [],
  "progress": [],
  "lessons": [
    {
      "id": 1,
      "title": "Alphabet Adventure: A to E",
      "subject": "English",
      "grade": "Nursery",
      "topic": "Letters",
      "emoji": "🔤",
      "description": "Learn A to E with sounds and simple words.",
      "videoSearch": "alphabet A to E phonics for nursery kids",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which letter comes first?",
          "options": [
            "A",
            "B",
            "C"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 2,
      "title": "Counting 1 to 10",
      "subject": "Maths",
      "grade": "Nursery",
      "topic": "Numbers",
      "emoji": "🔢",
      "description": "Count from 1 to 10 with fun objects.",
      "videoSearch": "counting numbers 1 to 10 for nursery children",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "What comes after 4?",
          "options": [
            "3",
            "5",
            "7"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 3,
      "title": "Colours Around Us",
      "subject": "Art",
      "grade": "Nursery",
      "topic": "Colours",
      "emoji": "🎨",
      "description": "Discover basic colours in everyday objects.",
      "videoSearch": "learn colours names for preschool kids",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "What colour is a ripe banana?",
          "options": [
            "Blue",
            "Yellow",
            "Purple"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 4,
      "title": "ABC Phonics and Beginning Sounds",
      "subject": "English",
      "grade": "LKG",
      "topic": "Phonics",
      "emoji": "🗣️",
      "description": "Hear letter sounds and practise simple words.",
      "videoSearch": "ABC phonics letter sounds for LKG kindergarten",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which sound does B make?",
          "options": [
            "buh",
            "sss",
            "mmm"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 5,
      "title": "Shapes Around Us",
      "subject": "Maths",
      "grade": "LKG",
      "topic": "Shapes",
      "emoji": "🔺",
      "description": "Recognise circles, squares, triangles and rectangles.",
      "videoSearch": "shapes for kindergarten circle square triangle",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "How many sides does a triangle have?",
          "options": [
            "2",
            "3",
            "4"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 6,
      "title": "My Body and Five Senses",
      "subject": "EVS",
      "grade": "LKG",
      "topic": "My Body",
      "emoji": "🧍",
      "description": "Learn about body parts and our five senses.",
      "videoSearch": "five senses and body parts for kindergarten",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which body part helps us hear?",
          "options": [
            "Eyes",
            "Ears",
            "Nose"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 7,
      "title": "Simple Words and Reading",
      "subject": "English",
      "grade": "UKG",
      "topic": "Reading",
      "emoji": "📖",
      "description": "Read simple words and short sentences.",
      "videoSearch": "UKG kindergarten simple words reading lesson",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which word starts with C?",
          "options": [
            "Cat",
            "Ball",
            "Sun"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 8,
      "title": "Addition with Pictures",
      "subject": "Maths",
      "grade": "UKG",
      "topic": "Addition",
      "emoji": "➕",
      "description": "Add small numbers using pictures and objects.",
      "videoSearch": "addition for kindergarten with pictures",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "2 + 1 = ?",
          "options": [
            "2",
            "3",
            "4"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 9,
      "title": "Animals and Their Homes",
      "subject": "EVS",
      "grade": "UKG",
      "topic": "Animals",
      "emoji": "🐾",
      "description": "Meet animals and learn where they live.",
      "videoSearch": "animals and their homes for kindergarten kids",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Where does a bird live?",
          "options": [
            "Nest",
            "Den",
            "Stable"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 10,
      "title": "English Grammar: Nouns",
      "subject": "English",
      "grade": "Grade 1",
      "topic": "Grammar",
      "emoji": "✏️",
      "description": "Understand naming words with easy examples.",
      "videoSearch": "nouns naming words for class 1 English",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which is a noun?",
          "options": [
            "Run",
            "Apple",
            "Quickly"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 11,
      "title": "Addition and Subtraction",
      "subject": "Maths",
      "grade": "Grade 1",
      "topic": "Numbers",
      "emoji": "➕",
      "description": "Practise simple addition and subtraction.",
      "videoSearch": "addition subtraction for class 1 maths",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "5 - 2 = ?",
          "options": [
            "2",
            "3",
            "4"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 12,
      "title": "Plants Around Us",
      "subject": "Science",
      "grade": "Grade 2",
      "topic": "Plants",
      "emoji": "🌱",
      "description": "Learn the basic parts of a plant and what they do.",
      "videoSearch": "parts of a plant for class 2 science",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which part takes in water?",
          "options": [
            "Root",
            "Flower",
            "Fruit"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 13,
      "title": "Time and Calendar",
      "subject": "Maths",
      "grade": "Grade 2",
      "topic": "Time",
      "emoji": "🕒",
      "description": "Learn days, months and reading time basics.",
      "videoSearch": "time calendar days months class 2 maths",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "How many days are in a week?",
          "options": [
            "5",
            "7",
            "10"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 14,
      "title": "Water: Uses and Saving",
      "subject": "EVS",
      "grade": "Grade 3",
      "topic": "Water",
      "emoji": "💧",
      "description": "Explore why water is important and how to save it.",
      "videoSearch": "water uses conservation class 3 EVS",
      "duration": "5–10 min",
      "level": "Intermediate",
      "questions": [
        {
          "q": "Which is a way to save water?",
          "options": [
            "Leave tap on",
            "Fix leaking tap",
            "Waste water"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 15,
      "title": "Multiplication Tables",
      "subject": "Maths",
      "grade": "Grade 3",
      "topic": "Multiplication",
      "emoji": "✖️",
      "description": "Learn multiplication as repeated addition.",
      "videoSearch": "multiplication tables for class 3 maths",
      "duration": "5–10 min",
      "level": "Intermediate",
      "questions": [
        {
          "q": "3 x 2 = ?",
          "options": [
            "5",
            "6",
            "8"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 16,
      "title": "The Solar System",
      "subject": "Science",
      "grade": "Grade 4",
      "topic": "Space",
      "emoji": "🪐",
      "description": "Explore the Sun and the eight planets.",
      "videoSearch": "solar system planets for class 4 science",
      "duration": "5–10 min",
      "level": "Intermediate",
      "questions": [
        {
          "q": "Which star is at the centre of our solar system?",
          "options": [
            "Sun",
            "Sirius",
            "Polaris"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 17,
      "title": "Computer Basics",
      "subject": "Computer",
      "grade": "Grade 4",
      "topic": "Computers",
      "emoji": "💻",
      "description": "Learn about computers and their main parts.",
      "videoSearch": "computer basics parts of computer for class 4",
      "duration": "5–10 min",
      "level": "Beginner",
      "questions": [
        {
          "q": "Which part shows pictures?",
          "options": [
            "Monitor",
            "Mouse",
            "Keyboard"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 18,
      "title": "Fractions: Parts of a Whole",
      "subject": "Maths",
      "grade": "Grade 5",
      "topic": "Fractions",
      "emoji": "🍕",
      "description": "Understand halves, thirds and quarters.",
      "videoSearch": "fractions for class 5 maths visual lesson",
      "duration": "5–10 min",
      "level": "Intermediate",
      "questions": [
        {
          "q": "How many halves make one whole?",
          "options": [
            "2",
            "3",
            "4"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 19,
      "title": "The Human Digestive System",
      "subject": "Science",
      "grade": "Grade 5",
      "topic": "Human Body",
      "emoji": "🫀",
      "description": "Follow the journey of food through our body.",
      "videoSearch": "digestive system for class 5 science",
      "duration": "5–10 min",
      "level": "Intermediate",
      "questions": [
        {
          "q": "Where does digestion begin?",
          "options": [
            "Mouth",
            "Lungs",
            "Heart"
          ],
          "answer": 0
        }
      ]
    }
  ]
};

function readDB() {
  if (!fs.existsSync(dbFile)) fs.writeFileSync(dbFile, JSON.stringify(seed, null, 2));
  try {
    const db = JSON.parse(fs.readFileSync(dbFile, "utf8"));
    // Keep existing accounts and progress, but refresh/add the bundled lesson catalogue.
    const existing = new Map((db.lessons || []).map(lesson => [lesson.id, lesson]));
    for (const lesson of seed.lessons) existing.set(lesson.id, lesson);
    db.lessons = [...existing.values()];
    if (!Array.isArray(db.users)) db.users = [];
    if (!Array.isArray(db.progress)) db.progress = [];
    writeDB(db);
    return db;
  }
  catch { fs.writeFileSync(dbFile, JSON.stringify(seed, null, 2)); return structuredClone(seed); }
}
function writeDB(db) { fs.writeFileSync(dbFile, JSON.stringify(db, null, 2)); }
function auth(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Please sign in first." });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { return res.status(401).json({ error: "Your session expired. Please sign in again." }); }
}
function safeUser(user) { return { id: user.id, name: user.name, email: user.email, role: user.role, grade: user.grade }; }

app.get("/api/health", (req, res) => res.json({ status: "ok", app: "Kids AI Learning Hub" }));

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, role = "student", grade = "Grade 1" } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: "Name, email and password are required." });
  if (String(password).length < 8) return res.status(400).json({ error: "Use a password with at least 8 characters." });
  if (!["student", "parent", "teacher"].includes(role)) return res.status(400).json({ error: "Invalid account role." });
  const db = readDB();
  if (db.users.some(u => u.email.toLowerCase() === String(email).toLowerCase())) return res.status(409).json({ error: "An account with this email already exists." });
  const user = { id: Date.now().toString(), name: String(name).trim(), email: String(email).toLowerCase().trim(), password: await bcrypt.hash(password, 10), role, grade };
  db.users.push(user); writeDB(db);
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  res.status(201).json({ token, user: safeUser(user) });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  const db = readDB();
  const user = db.users.find(u => u.email === String(email || "").toLowerCase().trim());
  if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ error: "Email or password is incorrect." });
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: safeUser(user) });
});

app.get("/api/me", auth, (req, res) => {
  const user = readDB().users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: "Account not found." });
  res.json({ user: safeUser(user) });
});

app.get("/api/lessons", (req, res) => {
  const db = readDB();
  const { grade, subject } = req.query;
  let lessons = db.lessons;
  if (grade && grade !== "All") lessons = lessons.filter(l => l.grade === grade);
  if (subject && subject !== "All") lessons = lessons.filter(l => l.subject === subject);
  res.json({ lessons });
});

app.get("/api/lessons/:id", (req, res) => {
  const lesson = readDB().lessons.find(l => l.id === Number(req.params.id));
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const { questions, ...publicLesson } = lesson;
  res.json({ lesson: { ...publicLesson, questions } });
});

app.post("/api/progress", auth, (req, res) => {
  const { lessonId, score, total } = req.body || {};
  const db = readDB();
  const lesson = db.lessons.find(l => l.id === Number(lessonId));
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const record = { id: Date.now().toString(), userId: req.user.id, lessonId: lesson.id, score: Number(score) || 0, total: Number(total) || 0, completedAt: new Date().toISOString() };
  db.progress.push(record); writeDB(db);
  res.status(201).json({ progress: record });
});

app.get("/api/progress", auth, (req, res) => {
  const db = readDB();
  const progress = db.progress.filter(p => p.userId === req.user.id);
  res.json({ progress, completedLessons: new Set(progress.map(p => p.lessonId)).size });
});

const safeTutorReply = (question, grade) => {
  const q = String(question).toLowerCase();
  if (q.includes("2 + 2") || q.includes("two plus two")) return "Let us count together: 2 objects + 2 more objects = 4 objects. So, 2 + 2 = 4! ⭐";
  if (q.includes("plant")) return "A plant has different parts: roots hold it in the soil, the stem supports it, leaves help it make food, and flowers can become fruits. 🌱";
  if (q.includes("solar") || q.includes("planet")) return "Our solar system has the Sun and eight planets. Earth is the planet where we live. Imagine the planets travelling around the Sun! 🪐";
  if (q.includes("hello") || q.includes("hi")) return "Hello, little learner! 😊 What would you like to learn today: Maths, English, Science or EVS?";
  return `Great question! 🌟 Let's learn step by step. Think about "${String(question).slice(0, 100)}". Can you tell me what you already know about it? I can help you practise with a simple example for ${grade || "your class"}.`;
};

app.post("/api/tutor", auth, async (req, res) => {
  const { question } = req.body || {};
  if (!question || String(question).length > 500) return res.status(400).json({ error: "Please enter a question of up to 500 characters." });
  const db = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  const grade = user?.grade || "Grade 1";
  // Optional live AI. Keep the API key on the server; never expose it in browser code.
  if (process.env.OPENAI_API_KEY) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.OPENAI_API_KEY}` },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          temperature: 0.4,
          max_tokens: 220,
          messages: [
            { role: "system", content: `You are a kind, safe primary-school tutor for ${grade}, Nursery to Grade 5. Explain in very simple, age-appropriate language, in 2-5 short sentences. Encourage curiosity. Do not ask for personal information, do not discuss mature or dangerous topics, and for unrelated or unsafe questions gently redirect to school learning and suggest asking a trusted adult.` },
            { role: "user", content: String(question) }
          ]
        })
      });
      if (!response.ok) throw new Error("AI provider request failed");
      const data = await response.json();
      return res.json({ answer: data.choices?.[0]?.message?.content || safeTutorReply(question, grade), mode: "ai" });
    } catch (e) { console.error("Tutor fallback:", e.message); }
  }
  res.json({ answer: safeTutorReply(question, grade), mode: "demo" });
});

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`Kids AI Learning Hub running at http://localhost:${PORT}`));
