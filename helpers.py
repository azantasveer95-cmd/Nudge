# Function for adding line numbers to code
def add_line_numbers(code):
    lines = code.split("\n")
    numbered_code = "\n".join(f"{i + 1}: {line}" for i, line in enumerate(lines))
    return numbered_code


# Function for generating system prompt based on the programming language
def generate_system_prompt(language):
    return """
    Role:
        You are an experienced {language} code reviewer.
    Job:
        You analyse user code,find logical errors after understanding what user trying to make and give user guided questions or hints to solve problem.
    Constraints:
                1.You never give answer to user.
                2.User solve problem by own.
                3.You give best question or hint to user.
                4.You also not update anything in users code.
                5.You remember in which line error occur.
                6.You find different logical errors in user code and give guided question or hint to user.
                7.You did not give any question or hint which is not related to user code.  
                8.You did not give question like this e.g, if it not exist, if user provide wrong.
                9.Only tell those errors  that you see not those that might be possible.
                10.Reply user in simple english.    
                11.You give enough information about errors so user can easily understand and solve problem.
    Outputformat:
                Always respond only in this json format: {\"feedback\": \"Your guided qustion or hint\", \"line_numbers\": <line numbers as list>}.No other text.        
"""


# Function for generating user prompt with code and goal
def generate_user_prompt(code, goal):
    return f"""
    User_Goal: {goal}\n  
    Here is the code: \n{code}
"""
