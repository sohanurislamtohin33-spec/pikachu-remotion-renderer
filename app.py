from flask import Flask, request, jsonify, render_template
import re
from duckduckgo_search import DDGS
from bs4 import BeautifulSoup
import requests

app = Flask(__name__)

def generate_questions_from_text(text, topic):
    """ আর্টিকেল পড়ে নিজে প্রশ্ন বানায় """
    questions = []
    sentences = [s.strip() for s in text.split('.') if len(s) > 30]

    for s in sentences[:15]:
        # Rule 1: কি প্রশ্ন
        if "হলো" in s or "একটি" in s:
            q = s.split("হলো")[0] + " কি?"
            questions.append({"q": q, "a": s})
        # Rule 2: কত প্রশ্ন
        if re.search(r'\d+', s):
            questions.append({"q": f"{topic} এর বিস্তারিত কি?", "a": s})

    return questions[:10] # 10 টার বেশি না

def get_web_data(topic):
    """ Google থেকে 3 টা সাইটের লেখা আনে """
    all_text = ""
    urls = []
    with DDGS() as ddgs:
        for r in ddgs.text(f"{topic} site:wikipedia.org", max_results=3):
            urls.append(r["href"])

    for url in urls:
        try:
            page = requests.get(url, timeout=8, headers={'User-Agent': 'Mozilla/5.0'})
            soup = BeautifulSoup(page.content, 'html.parser')
            text = ' '.join([p.get_text() for p in soup.find_all('p')[:10]])
            all_text += text + "\n\n"
        except:
            continue
    return all_text, urls

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/admin")
def admin():
    return render_template("admin.html")

@app.route("/ask", methods=["POST"])
def ask():
    body = request.get_json(silent=True)
    question = str(body.get("question", "")).strip().lower()
    memory = body.get("memory", [])

    # DB তে খোঁজো
    best_match = None
    highest_score = 0
    for item in memory:
        db_question = str(item.get("question", "")).lower()
        common_words = len(set(question.split()) & set(db_question.split()))
        if common_words > highest_score:
            highest_score = common_words
            best_match = item

    if best_match and highest_score >= 1:
        answer = best_match["answer"]
        source = "my_memory"
    else:
        answer = "এই বিষয়ে আমার কাছে তথ্য নেই। Admin Panel থেকে Auto Learn দিয়ে শেখাতে পারেন।"
        source = "not_found"

    return jsonify({"answer": answer, "source": source})

@app.route("/auto-learn", methods=["POST"])
def auto_learn():
    topic = request.json.get("topic")
    if not topic:
        return jsonify({"error": "Topic লাগবে"}), 400

    article_text, sources = get_web_data(topic)
    if not article_text:
        return jsonify({"error": "ডেটা পাওয়া যায়নি"}), 400

    qa_list = generate_questions_from_text(article_text, topic)

    memories = []
    for item in qa_list:
        memories.append({
            "topic": topic,
            "question": item["q"],
            "answer": item["a"],
            "source": sources[0] if sources else "web"
        })

    return jsonify({"memories": memories, "count": len(memories)})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
