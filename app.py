from flask import Flask, render_template, request, jsonify
import json
import random

app = Flask(__name__)

with open("intents.json") as file:
    data = json.load(file)

def get_response(user_msg):
    user_msg = user_msg.lower()
    for intent in data["intents"]:
        for pattern in intent["patterns"]:
            if pattern in user_msg:
                return random.choice(intent["responses"])
    return "Sorry, I didn't understand that."

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message")
    bot_reply = get_response(user_msg)
    return jsonify({"reply": bot_reply})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

