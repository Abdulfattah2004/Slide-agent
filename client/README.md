# 🧠 AI PowerPoint Generator

This project is a full-stack app that generates a PowerPoint presentation from a user-provided topic using OpenAI's GPT model. The backend uses Express.js to handle requests and generate slide content, while the frontend (React) lets users input a topic and download the generated `.pptx` file.

---

## 🚀 How to Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/your-username/ai-powerpoint-generator.git
cd ai-powerpoint-generator

# 2. Install dependencies
npm install

# 3. Set your API key
echo "OPENAI_API_KEY=your-key-here" > .env

# 4. Start the backend
node server/index.js

# 5. Start the frontend (in another terminal)
npm start
