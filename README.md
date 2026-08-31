# Nudge: AI-Powered Socratic Debugger

## Overview
Nudge is my CS50x final project: a web app designed to help students debug their code without directly giving them the answer. Instead of telling them exactly what to change, the app asks guiding questions, points out  problem areas, and helps students think through the bug themselves. The idea is simple: learning is stronger when a person understands the mistake, not when they only copy a corrected solution.

This project was built with HTML, CSS, JS, Python and Flask, and it uses an API of Groq to analyze submitted code and return helpful hints. The application lets users paste their code, describe their goal, select a language, and receive feedback that is focused on the actual issue.

The name “Nudge” reflects its purpose. It does not replace the student’s thinking; it gently pushes them in the right direction so they can solve the problem more confidently.

## Why I Built This Project

As a student learning programming, I noticed that many debugging tools either give away the answer too quickly or are too vague to be useful. I wanted to create something that feels like a  mentor rather than a shortcut. A good debugger should help someone learn and reason, not just fix the code for them.

This project fits that goal. It is especially useful for students who are stuck on assignments, logical
errors, or confusing syntax issues. Instead of simply showing the final solution, Nudge encourages the students to ask, “What is the actual problem here?” and “Why does this logic fail?”

## Features

- AI-assisted code analysis 
- Socratic-style feedback instead of direct answers
- Language selection for Python, C, and C++
- Code editor to paste code
- Goal input so the AI can better understand what the user is trying to build
- Hint panel that displays guidance and likely issue locations
- Line highlighting to focus attention on suspicious code areas
- Simple interface with a clean design

## How It Works

The app has a Flask backend and a front-end interface. On the debugger page, the user writes or pastes his code, describes what he is trying to achieve, and selects the programming language. The app then formats the code with line numbers and sends both the code and the user’s goal to the AI backend.

The backend builds a specialized system prompt and user prompt, then sends the request to Groq’s API. The AI is instructed to behave like an experienced code reviewer: it should identify likely logical issues, explain them clearly, and return hints in a structured JSON format. The front-end receives that response and displays the feedback in the hint panel, while also highlighting the relevant lines in the editor.

This design makes the project feel interactive and educational. The user is not just receiving a random fix; they are receiving context-based guidance that helps them learn from the bug.

## Tech Stack

- Python
- Flask
- HTML
- CSS
- JavaScript
- CodeMirror
- Groq API

## Project Structure

```text
cs50x_final_project/
├── app.py
├── analyse.py
├── helpers.py
├── requirements.txt
├── .env
├── static/
│   ├── about.css
│   ├── debugger.css
│   ├── script.js
│   ├── style.css
│   └── images/
├── templates/
│   ├── about.html
│   ├── debugger.html
│   └── index.html
└── README.md
```

### Main Files

- `app.py`: creates the Flask app and defines the routes for the home, debugger, and about pages.
- `analyse.py`: sends requests to the Groq API and processes the AI response.
- `helpers.py`: builds prompts and adds line numbers to code for clearer debugging feedback.
- `templates/`: contains the HTML pages for the app.
- `static/`: contains CSS and JavaScript files with image folder that power the front-end interaction.

## How to Use the App

1. Click “Start Debugging” from the home page.
2. Choose the language of your code.
3. Paste your code into the editor.
4. Write a short description of your goal in the “Goal” box.
5. Press “Analyse Code”.
6. Read the feedback and check the highlighted lines.
7. Use the hint as a guide to fix the issue yourself.

## Challenges and Learning Experiences

This project involved multiple layers of problem-solving and learning new things.

- First, I made the structure of my web app. Then I generated different images for my app using Gemini and ChatGPT. I considered multiple design options before choosing the one that fit my app best. I also spent time designing the logo because I wanted it to describe the purpose of my app.
- I built the basic parts of my app first. Then I needed to learn about CodeMirror to make my code panel better and more functional. I also learned about APIs and how to work with them.
- One important part of the project was creating the system prompt and user prompt functions. I designed these functions so that the AI would receive prompts in a way that would make its responses fit the purpose of my app.
- I faced a problem when I sent code from CodeMirror to Flask. The code did not contain line numbers. To solve this, I built a function that adds line numbers to every line of the code.
- I also wanted to highlight the line number when my API gives a response, so the user can easily see which line may be causing the bug. For this, I built additional functions to process the AI response and highlight the relevant line.
- Another problem I faced was deciding what to do when a user forgets to select something on the debugger page, such as the programming language or the goal. To handle this, I made toast notifications that appear when something required has not been selected.
- I also solved many other smaller problems throughout the development process. Some problems I fixed by myself,     while for others I used AI to help me understand the problem and find a solution.
- I had two API options: Nemotron Ultra and Groq. I needed to select the one that worked best for my app. I tested both with ChatGPT using different debugging challenges based on the purpose of my application. After comparing their responses, I selected Groq because I found it more accurate and better suited to the way I wanted my app to work.
- The biggest challenge for me was making my app look professional, aesthetic, and compatible with modern design standards because I did not know CSS very well. I spent most of my time working on the design and made many changes to improve the overall appearance and user experience.

## Future Improvements

There are many ways this project can be expanded:

- Add support for more programming languages
- Improve prompt engineering for more accurate debugging hints
- Add syntax validation before AI analysis
- Add a login system for saving code and learning progress
- Add a stronger error explanation system for beginners

## Conclusion

Nudge is a final project built around the idea that learning should be active, not passive. It is designed to help students debug with guidance, reflection, and support. I hope this project demonstrates both my technical skills and my understanding of how software can be useful in education.

Through this project, I learned that building an application is not just about writing code. A large part of the process is identifying problems, researching unfamiliar technologies, testing different approaches, evaluating the results, and continuously improving the product.
