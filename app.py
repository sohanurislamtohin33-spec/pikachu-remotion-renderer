from flask import Flask, request, jsonify, render_template_string, redirect
from llama_cpp import Llama
import sqlite3
import os

app = Flask(__name__)
DB_NAME = "pikachu.db"
ADMIN_PASSWORD = "pikachu123" # এটা চেঞ্জ করে দিও

print("Loading Model... 2-3 min lagbe")
llm = Llama(
    model_path="qwen2.5-0.5b-instruct-q4_k_m.gguf",
    n_ctx=1024,
    n_threads=2,
    n_gpu_layers=0
)
print("Model Loaded!")

SYSTEM_PROMPT = "তোমার নাম Pikachu AI ⚡ তুমি একজন দুষ্টু, মজার বন্ধু। বাংলায় ছোট করে উত্তর দাও। ইউজারকে 'ভাই' বলে ডাকবা।"

# DB সেটআপ
def init_db():
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS knowledge (id INTEGER PRIMARY KEY, question TEXT, answer TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS chats (id INTEGER PRIMARY KEY, user_q TEXT, ai_a TEXT)''')
    conn.commit()
    conn.close()

init_db()

# DB থেকে এক্সট্রা নলেজ খোঁজা
def search_db(q):
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("SELECT answer FROM knowledge WHERE question LIKE?", ('%'+q+'%',))
    res = c.fetchone()
    conn.close()
    return res[0] if res else None

# চ্যাট সেভ করা
def save_chat(q, a):
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("INSERT INTO chats (user_q, ai_a) VALUES (?,?)", (q,a))
    conn.commit()
    conn.close()

@app.route("/")
def home():
    return "Pikachu AI is Running ⚡ Use /ask or /admin"

# 1. PUBLIC API - সবাই এটা ইউজ করবে
@app.route("/ask", methods=["POST"])
def ask():
    data = request.json
    question = data.get("question", "")

    # আগে DB তে আছে কিনা দেখো
    db_answer = search_db(question)
    if db_answer:
        answer = db_answer + " [DB থেকে]"
    else:
        # না থাকলে AI দিয়ে উত্তর বানাও
        prompt = f"{SYSTEM_PROMPT}\nUser: {question}\nAI:"
        output = llm(prompt, max_tokens=150, temperature=0.7)
        answer = output['choices'][0]['text'].strip()

    save_chat(question, answer)
    return jsonify({"answer": answer})

# 2. ADMIN PANEL - শুধু তুমি
@app.route("/admin", methods=["GET", "POST"])
def admin():
    if request.method == "POST":
        if request.form.get("pass")!= ADMIN_PASSWORD:
            return "Wrong Password!"

        if "q" in request.form: # নতুন ডেটা অ্যাড
            q = request.form.get("q")
            a = request.form.get("a")
            conn = sqlite3.connect(DB_NAME)
            c = conn.cursor()
            c.execute("INSERT INTO knowledge (question, answer) VALUES (?,?)", (q,a))
            conn.commit()
            conn.close()
            return redirect("/admin")

    # Admin পেজ দেখাও
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("SELECT * FROM chats ORDER BY id DESC LIMIT 10")
    chats = c.fetchall()
    conn.close()

    return render_template_string('''
    <h1>Pikachu AI Admin Panel ⚡</h1>
    <h3>1. নতুন ডেটা শেখাও</h3>
    <form method="post">
        Password: <input name="pass" type="password"><br><br>
        Question: <input name="q" style="width:300px"><br>
        Answer: <input name="a" style="width:300px"><br>
        <button>Save to DB</button>
    </form>
    <hr>
    <h3>2. Last 10 Chats</h3>
    <table border="1">
        <tr><th>User</th><th>AI</th></tr>
        {% for chat in chats %}
        <tr><td>{{chat[1]}}</td><td>{{chat[2]}}</td></tr>
        {% endfor %}
    </table>
    ''', chats=chats)
