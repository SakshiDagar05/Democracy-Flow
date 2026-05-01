// Application Data
const timelineData = [
    { title: "Electoral Roll Preparation", desc: "ECI continuously updates voter lists to include eligible citizens.", side: "left" },
    { title: "Announcement of Schedule", desc: "ECI announces polling dates. The Model Code of Conduct comes into immediate effect.", side: "right" },
    { title: "Nomination Phase", desc: "Candidates file their nominations, which are then scrutinized by election officials.", side: "left" },
    { title: "Campaigning", desc: "Political parties hold rallies and public meetings strictly following ECI rules.", side: "right" },
    { title: "Mock Poll", desc: "Before voting starts, a mock poll ensures EVM and VVPAT functionality.", side: "left" },
    { title: "Voting Day", desc: "Citizens cast their votes using EVMs and verify via VVPAT slips.", side: "right" },
    { title: "Counting of Votes", desc: "EVMs are securely stored and counted to declare the winners.", side: "left" },
    { title: "Constitution of House", desc: "ECI issues a notification for the formation of the new government.", side: "right" }
];

const flashcardsData = [
    { term: "ECI", full: "Election Commission of India", desc: "An autonomous constitutional authority responsible for administering election processes in India." },
    { term: "EVM", full: "Electronic Voting Machine", desc: "A secure electronic device used to record votes. It cannot be connected to any network." },
    { term: "VVPAT", full: "Voter Verifiable Paper Audit Trail", desc: "Provides feedback to voters using a slip of paper indicating who they voted for, verifying the EVM vote." },
    { term: "MCC", full: "Model Code of Conduct", desc: "Guidelines issued by ECI regulating the behavior of political parties to ensure fair elections." },
    { term: "NOTA", full: "None of the Above", desc: "A ballot option allowing a voter to indicate disapproval of all candidates." },
    { term: "FPTP", full: "First-Past-The-Post", desc: "The voting system where the candidate with the most votes in a constituency wins." }
];

const quizData = [
    {
        question: "Which constitutional body conducts elections in India?",
        options: ["Supreme Court", "Parliament", "Election Commission of India", "President of India"],
        answer: 2
    },
    {
        question: "What does VVPAT stand for?",
        options: ["Voter Verified Paper Audit Trail", "Voting Verification Panel and Tools", "Voter Validation Process and Tracking", "Voter Verified Polling Action Trial"],
        answer: 0
    },
    {
        question: "When does the Model Code of Conduct (MCC) come into effect?",
        options: ["1 month before voting", "As soon as the election schedule is announced", "On the day of voting", "After nominations are filed"],
        answer: 1
    },
    {
        question: "Are Electronic Voting Machines (EVMs) connected to the internet?",
        options: ["Yes, for real-time tracking", "Only during the counting phase", "No, they are standalone devices", "Yes, to sync with VVPAT"],
        answer: 2
    },
    {
        question: "What happens if you don't want to vote for any candidate?",
        options: ["You cannot vote", "You can choose the NOTA option", "Your vote is discarded", "You must vote for the ruling party"],
        answer: 1
    }
];

const chatData = {
    suggestions: [
        "What happens if I don't want to vote?",
        "How are EVMs secured?",
        "What is the Model Code of Conduct?",
        "Who can vote in India?"
    ],
    responses: {
        "don't want to vote": "If you don't wish to vote for any candidate, you can press the NOTA (None Of The Above) button on the EVM. It registers your vote but doesn't go to any candidate.",
        "evms secured": "EVMs are standalone machines that are not connected to the internet or any network. They undergo a rigorous checking process, including mock polls, and are sealed in secure strong rooms guarded by central security forces after voting.",
        "model code of conduct": "The Model Code of Conduct (MCC) is a set of guidelines issued by the ECI to regulate political parties and candidates prior to elections. It ensures a level playing field and prevents the misuse of official machinery.",
        "who can vote": "Any Indian citizen who is 18 years of age or older on the qualifying date, and whose name is enrolled in the electoral roll, is eligible to vote."
    },
    defaultResponse: "That's an interesting question! The Election Commission of India (ECI) has detailed guidelines on all aspects of the election. You can check the 'Process Timeline' or 'Key Terms' tabs for more general information, or try asking about EVMs, NOTA, or the Model Code of Conduct!"
};

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    renderTimeline();
    renderFlashcards();
    initQuiz();
    initChat();
});

// Tab Navigation
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// Render Timeline
function renderTimeline() {
    const container = document.getElementById('timeline-container');
    container.innerHTML = '';
    
    timelineData.forEach(item => {
        const div = document.createElement('div');
        div.className = `timeline-item ${item.side}`;
        div.innerHTML = `
            <div class="timeline-content">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        container.appendChild(div);
    });
}

// Render Flashcards
function renderFlashcards() {
    const container = document.getElementById('flashcards-container');
    container.innerHTML = '';

    flashcardsData.forEach(card => {
        const div = document.createElement('div');
        div.className = 'flashcard';
        div.innerHTML = `
            <div class="flashcard-inner">
                <div class="flashcard-front">
                    <h3>${card.term}</h3>
                    <p>Click to reveal</p>
                </div>
                <div class="flashcard-back">
                    <h3>${card.full}</h3>
                    <p>${card.desc}</p>
                </div>
            </div>
        `;
        
        div.addEventListener('click', () => {
            div.classList.toggle('flipped');
        });

        container.appendChild(div);
    });
}

// Quiz Logic
let currentQuestion = 0;
let score = 0;

function initQuiz() {
    document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
    document.getElementById('next-btn').addEventListener('click', loadNextQuestion);
    document.getElementById('restart-btn').addEventListener('click', resetQuiz);
}

function showQuizState(stateId) {
    document.querySelectorAll('.quiz-state').forEach(el => el.classList.remove('active'));
    document.getElementById(stateId).classList.add('active');
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuizState('quiz-question');
    loadQuestion();
}

function loadQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById('question-tracker').textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    document.getElementById('question-text').textContent = q.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const feedback = document.getElementById('feedback-message');
    feedback.textContent = '';
    feedback.className = 'feedback-message';
    
    document.getElementById('next-btn').classList.add('hidden');

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedIndex, btnElement) {
    // Disable all options
    const options = document.querySelectorAll('.option-btn');
    options.forEach(opt => opt.disabled = true);
    
    const correctIndex = quizData[currentQuestion].answer;
    const feedback = document.getElementById('feedback-message');
    
    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        feedback.textContent = 'Correct!';
        feedback.className = 'feedback-message success';
        score++;
    } else {
        btnElement.classList.add('wrong');
        options[correctIndex].classList.add('correct');
        feedback.textContent = 'Incorrect!';
        feedback.className = 'feedback-message error';
    }
    
    document.getElementById('next-btn').classList.remove('hidden');
    
    if (currentQuestion === quizData.length - 1) {
        document.getElementById('next-btn').textContent = 'Show Results';
    } else {
        document.getElementById('next-btn').textContent = 'Next Question';
    }
}

// Chat Logic
function initChat() {
    renderChatSuggestions();
    
    document.getElementById('send-chat-btn').addEventListener('click', handleChatSubmit);
    
    document.getElementById('chat-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleChatSubmit();
        }
    });
}

function renderChatSuggestions() {
    const container = document.getElementById('chat-suggestions');
    container.innerHTML = '';
    
    chatData.suggestions.forEach(suggestion => {
        const btn = document.createElement('button');
        btn.className = 'suggestion-btn';
        btn.textContent = suggestion;
        btn.onclick = () => {
            document.getElementById('chat-input').value = suggestion;
            handleChatSubmit();
        };
        container.appendChild(btn);
    });
}

function handleChatSubmit() {
    const inputEl = document.getElementById('chat-input');
    const message = inputEl.value.trim();
    
    if (message === '') return;
    
    // Add user message to window
    appendChatMessage(message, 'user');
    inputEl.value = '';
    
    // Process response after a small delay to simulate typing
    setTimeout(() => {
        const response = getChatResponse(message);
        appendChatMessage(response, 'bot');
    }, 500);
}

function getChatResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Simple keyword matching for responses
    for (const key in chatData.responses) {
        if (lowerMessage.includes(key) || key.includes(lowerMessage)) {
            return chatData.responses[key];
        }
    }
    
    return chatData.defaultResponse;
}

function appendChatMessage(text, sender) {
    const windowEl = document.getElementById('chat-window');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}-message`;
    msgDiv.textContent = text;
    
    windowEl.appendChild(msgDiv);
    
    // Auto scroll to bottom
    windowEl.scrollTop = windowEl.scrollHeight;
}

function loadNextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    showQuizState('quiz-results');
    document.getElementById('score-text').textContent = score;
    document.getElementById('total-text').textContent = quizData.length;
    
    const resultMessage = document.getElementById('result-message');
    if (score === quizData.length) {
        resultMessage.textContent = 'Perfect score! You are an election expert.';
    } else if (score >= quizData.length / 2) {
        resultMessage.textContent = 'Good job! You know the basics of the Indian election system.';
    } else {
        resultMessage.textContent = 'Keep exploring the timelines and flashcards to learn more!';
    }
}

function resetQuiz() {
    startQuiz();
}
