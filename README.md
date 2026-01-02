# ⚔️ Hero Level Classifier

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=flat-square&logo=javascript)
![DIO](https://img.shields.io/badge/DIO-Challenge-blueviolet?style=flat-square)
![Status](https://img.shields.io/badge/Status-Complete-brightgreen?style=flat-square)

> DIO Challenge — Logic Fundamentals | Classifies a hero's rank based on their XP points.

---

## 🎯 Challenge Requirements

Create a program that:
- Stores a hero's **name** and **XP** in variables
- Uses **conditional structures** to determine their rank
- Outputs: `"The hero named {name} is at the {level} level"`

### 🏅 XP → Level Table

| XP Range         | Level      |
|------------------|------------|
| < 1,000          | Iron       |
| 1,001 – 2,000    | Bronze     |
| 2,001 – 5,000    | Silver     |
| 5,001 – 7,000    | Gold       |
| 7,001 – 8,000    | Platinum   |
| 8,001 – 9,000    | Ascendant  |
| 9,001 – 10,000   | Immortal   |
| ≥ 10,001         | Radiant    |

---

## 🚀 How to Run

```bash
# Clone the repository
git clone https://github.com/taissocout/hero-level-classifier.git
cd hero-level-classifier

# Run with Node.js
node index.js
```

No dependencies required — pure vanilla JavaScript.

---

## 📋 Sample Output

```
The hero named Artemis is at the Platinum level

--- All Levels Demo ---
The hero named Rex is at the Iron level
The hero named Lyra is at the Bronze level
The hero named Dusk is at the Silver level
The hero named Orion is at the Gold level
The hero named Nova is at the Platinum level
The hero named Blaze is at the Ascendant level
The hero named Kira is at the Immortal level
The hero named Zeus is at the Radiant level
```

---

## 🧠 Concepts Applied

- **Variables** — storing hero name and XP
- **Operators** — comparison operators (`<`, `<=`, `>=`)
- **Conditional structures** — `if / else if / else` chain
- **Loops** — `for...of` for the demo showcase
- **Functions** — encapsulated logic in `classifyHero(name, xp)`

---

## 👤 Author

**taissocout** | [GitHub](https://github.com/taissocout) · [LinkedIn](https://linkedin.com/in/taissocout-cybersecurity)

---

*Built as part of the DIO Logic Fundamentals track.*
