from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from helpers import add_line_numbers, generate_system_prompt, generate_user_prompt
import analyse
import mimetypes


mimetypes.add_type('image/webp', '.webp')


app = Flask(__name__)


@app.after_request
def cache_static_assets(response):
    if request.path.startswith(app.static_url_path + '/'):
        response.headers['Cache-Control'] = 'public, max-age=604800'
    return response


# Show the home page
@app.route('/', methods=['GET', 'POST'])
def index():
    return render_template('index.html')


# Show the debugger page.
@app.route('/debugger', methods=['GET', 'POST'])
def debugger():
    if request.method == 'POST':
        data = request.get_json()
        user_code = add_line_numbers(data['code'])
        goal = data['goal']
        language = data.get('language', 'python')  # Default to Python if not provided
        system_prompt = generate_system_prompt(language)
        user_prompt = generate_user_prompt(user_code, goal)
        feedback_text, line_numbers = analyse.analyse_code(system_prompt, user_prompt)
        return jsonify({'feedback_text': feedback_text, 'line_numbers': line_numbers})
    return render_template('debugger.html')


# Show the about page.
@app.route('/about', methods=['GET'])
def about():
    return render_template('about.html')


if __name__ == '__main__':
    app.run(debug=True)