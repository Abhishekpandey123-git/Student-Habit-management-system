from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    # Retrieve form data
    study_hours = int(request.form.get('study_hours', 0))
    distraction = int(request.form.get('distraction', 5))
    sleep = int(request.form.get('sleep_hours', 0))
    focus_mode = int(request.form.get('focus_mode', 0))
    selected_habits = request.form.getlist('habit')

    # Calculate Success Rate: (Hours weighted) - (Distraction penalty) + (Focus bonus)
    score = (study_hours * 15) - (distraction * 5) + (focus_mode * 10)
    success_rate = max(0, min(100, score)) 
    
    return render_template('dashboard.html', 
                           rate=success_rate, 
                           completed=len(selected_habits),
                           habits=selected_habits,
                           sleep=sleep,
                           study=study_hours)

if __name__ == '__main__':
    app.run(debug=True)