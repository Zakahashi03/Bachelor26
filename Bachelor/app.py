from flask import Flask

app = Flask(__name__)

@app.route("/")
def hjem():
    return "Hei! Dette er min første Python-nettside 🎉"

if __name__ == "__main__":
    app.run(debug=True)
