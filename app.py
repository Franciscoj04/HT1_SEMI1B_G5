from flask import Flask, jsonify

app = Flask(__name__)

# Endpoint de verificacion de estado (health check)
@app.route('/check', methods=['GET'])
def check():
    return '', 200

# Endpoint de informacion del API
@app.route('/info', methods=['GET'])
def info():
    return jsonify({
        "Instancia": "Maquina 2 - Api 2",
        "Curso": "Seminario de Sistemas 1 A",
        "Grupo": "Grupo 5" 
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
