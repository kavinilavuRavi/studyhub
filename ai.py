from groq import Groq
import os
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def ask_ai(question):
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "system", "content": "You are a helpful study assistant. Explain in simple English step by step."},
            {"role": "user", "content": question}
        ]
    )
    return response.choices[0].message.content