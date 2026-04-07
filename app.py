from flask import Flask, request, jsonify
from flask_cors import CORS
import jwt
import datetime
import random

app = Flask(__name__)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}})

app.config['SECRET_KEY'] = 'secret123'


users = [
    {
        "name": "test",
        "email": "test@gmail.com",
        "password": "1234"
    }
]

# 🔐 Login
@app.route('/login', methods=['POST'])
def login():
    data = request.json

    user = next(
        (u for u in users if u['email'] == data.get('email') and u['password'] == data.get('password')),
        None
    )

    if not user:
        return jsonify({"message": "Invalid credentials"}), 401

    token = jwt.encode({
        'user': data['email'],
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=1)
    }, app.config['SECRET_KEY'], algorithm="HS256")

    return jsonify({"token": token})


# 🧠 Prediction API
@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({"message": "No file uploaded"}), 400

    
    classes = ["Glioma Tumor", "Meningioma Tumor", "Pituitary Tumor", "No Tumor"]
    prediction = random.choice(classes)

    if prediction == "No Tumor":
        return jsonify({
            "result": "No Tumor",
            "confidence": round(random.uniform(90, 99), 2)
        })
    else:
        return jsonify({
            "result": "Tumor Detected",
            "type": prediction,
            "confidence": round(random.uniform(85, 98), 2)
        })


# Test route
@app.route('/')
def home():
    return "Backend Running ✅"


if __name__ == "__main__":
    app.run(debug=True)