from dotenv import load_dotenv
import os, requests, json
load_dotenv()


# Get API keys from .env file
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
   

# Send request to AI and receive response from AI
def analyse_code(system_prompt, user_prompt):
    response = requests.post(
        url= "https://api.groq.com/openai/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "openai/gpt-oss-120b",
            "messages": [
                {"role": "system", "content": f"{system_prompt}"},
                {"role": "user", "content": f"{user_prompt}"}
            ]
        }
    )
    if response.status_code == 200:
        data = response.json()
        ai_reply = data["choices"][0]["message"]["content"]
        parsed = json.loads(ai_reply)
        feedback_text = parsed["feedback"]
        line_numbers = parsed["line_numbers"]
        return feedback_text, line_numbers
