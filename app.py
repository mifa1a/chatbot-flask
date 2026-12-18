import os
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()  # Load environment variables from .env file
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))  # Initialize the OpenAI client

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/chat', methods=['GET', 'POST'])
def chat():
    if request.method == 'POST':
        data = request.get_json()
        user_message = data.get('message', '')
        response = client.chat.completions.create(
            model="gpt-6-luna",  # Use the GPT-6 Luna model
            messages=[
                {"role": "system", "content": "You are a helpful assistant."},
                {"role": "user", "content": user_message}
            ]
        )
        # Process the chat message and generate a response
        reply = response.choices[0].message.content
        return jsonify({'reply': reply})

if __name__ == '__main__':
    app.run(debug=True)