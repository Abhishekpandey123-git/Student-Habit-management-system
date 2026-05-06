# 🎓 Student Habit Tracker & Productivity Dashboard

A web-based analytics tool developed for a **B.C.A. Field Work Project**. This application allows students to log daily habits and visualize their "Success Rate" through a cinematic, high-contrast dashboard.

## 🚀 Features
*   **Survey System:** Quantitative data collection on study hours, sleep, and focus levels.
*   **Dynamic Dashboard:** Real-time calculation of productivity scores.
*   **Visual Analytics:** Interactive bar charts using **Chart.js** to track efficiency.
*   **Cinematic UI:** A modern, dark-themed interface designed with advanced CSS.

---

## 🛠️ Tech Stack
*   **Backend:** Python (Flask)
*   **Frontend:** HTML5, CSS3 (Modern Flexbox/Grid)
*   **Visualization:** Chart.js
*   **Version Control:** Git & GitHub

---

## 💻 Installation & Setup

Follow these steps to get the project running on your local machine:

### 1. Clone the Repository
```bash
git clone https://github.com/YourUsername/YourRepoName.git
cd student_habit_project
```

### 2. Set Up a Virtual Environment (Recommended)
```bash
# Create environment
python -m venv venv

# Activate on Windows
venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install flask
```

### 4. Run the Application
```bash
python app.py
```
Open your browser and navigate to `[http://127.0.0.1:5000](http://127.0.0.1:5000)` to view the survey.

---

## 📁 Project Structure
```text
/student_habit_project
│   app.py              # Flask Backend & Logic
│   README.md           # Project Documentation
│   .gitignore          # Files to ignore in Git
└── /static
    └── /css
        └── style.css   # Cinematic Styling
└── /templates
    ├── index.html      # Student Survey Form
    └── dashboard.html  # Dynamic Results Dashboard
```

---

## 📊 How it Works
1.  **Data Entry:** The student enters their daily metrics (Study hours, distraction levels, etc.).
2.  **Processing:** The Flask backend applies a weight-based algorithm to calculate a **Success Rate %**.
3.  **Visualization:** The results are passed to the dashboard, where CSS and JavaScript render the analytics.

---

**Developed by:** Abhishek Pandey
**Subject:** Feild worke projecct
