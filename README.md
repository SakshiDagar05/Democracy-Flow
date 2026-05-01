# Democracy-Flow (Indian Election Assistant)

**Democracy-Flow** is an interactive, educational web application designed to help users understand the complex Indian Election System. Built with a focus on premium aesthetics and user engagement, the application provides an easy-to-follow guide to the world's largest democratic process.

🌐 **Live Demo:** [https://election-assistant-109423270095.us-central1.run.app](https://election-assistant-109423270095.us-central1.run.app)

---

## ✨ Features

- **Interactive Process Timeline:** A visual, step-by-step timeline detailing the Pre-election, Election, and Post-election phases.
- **Educational Flashcards:** Interactive 3D-flipping cards that explain crucial electoral concepts like the ECI, EVM, VVPAT, and the Model Code of Conduct.
- **Knowledge Quiz:** A dynamic multiple-choice quiz that tests users' understanding of the election process, providing immediate feedback and a final score.
- **Simulated Chat Assistant:** An integrated chat interface allowing users to ask predefined questions about the election process and receive instant, informative answers.
- **Responsive Premium Design:** Designed with a vibrant, modern UI using glassmorphism effects and colors inspired by the Indian flag.

---

## 🏗️ Application Architecture

The application is built as a Single Page Application (SPA) using Vanilla Web Technologies. State management and DOM manipulation are handled entirely via client-side JavaScript.

```mermaid
graph TD
    A[User / Browser] --> B{Navigation Tabs}
    B -->|Click| C[Timeline View]
    B -->|Click| D[Flashcards View]
    B -->|Click| E[Quiz View]
    B -->|Click| F[Chat Assistant View]

    C --> C1[Renders Timeline Data]
    D --> D1[Renders 3D Flip Cards]
    
    E --> E1[Starts Quiz State]
    E1 --> E2[Validates Answer]
    E2 --> E3[Calculates Score]
    
    F --> F1[User Input / Chip Click]
    F1 --> F2[Keyword Matching Logic]
    F2 --> F3[Returns Assistant Response]
    
    subgraph Data Layer
        G[timelineData] --> C1
        H[flashcardsData] --> D1
        I[quizData] --> E1
        J[chatData] --> F2
    end
```

---

## 🚀 Technologies Used

- **HTML5:** Semantic structure.
- **CSS3:** Custom properties (variables), Flexbox, Grid, CSS animations, and Glassmorphism.
- **Vanilla JavaScript (ES6+):** Application logic, state management, and DOM manipulation.
- **Google Cloud Run & Buildpacks:** For containerized, serverless deployment.

---

## 🛠️ Local Development

Running this project locally is extremely simple, as it requires no build steps or bundlers.

1. Clone the repository:
   ```bash
   git clone https://github.com/SakshiDagar05/Democracy-Flow.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Democracy-Flow
   ```
3. Open `index.html` in your preferred web browser.

Alternatively, you can serve it using any local web server (e.g., Python's `http.server`, Node's `serve`, or the VS Code Live Server extension).

---

## ☁️ Deployment

The project includes a `package.json` file utilizing `serve`, enabling seamless deployment to **Google Cloud Run** via Google Cloud Buildpacks without the need for a custom Dockerfile.

```bash
gcloud run deploy election-assistant --source . --allow-unauthenticated
```
