// JavaScript functionality for Music Appreciation App

// Quiz functionality
let userAnswers = {};
let showResults = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    generateQuiz();
});

// Generate quiz questions from data
function generateQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    
    quizData.forEach(question => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.setAttribute('data-question-id', question.id);
        
        questionDiv.innerHTML = `
            <h3 class="question-title">${question.id}. ${question.question}</h3>
            <div class="options-container">
                ${question.options.map(option => `
                    <label class="option-label">
                        <input type="radio" name="q${question.id}" value="${option.value}" onchange="handleAnswerChange(${question.id}, '${option.value}')">
                        <span class="option-text">${option.text}</span>
                    </label>
                `).join('')}
            </div>
            <div id="result-${question.id}" class="result-panel" style="display: none;"></div>
        `;
        
        quizContainer.appendChild(questionDiv);
    });
}

// Handle answer selection
function handleAnswerChange(questionId, answer) {
    userAnswers[questionId] = answer;
}

// Check all answers and show results
function checkAnswers() {
    let score = 0;
    
    quizData.forEach(question => {
        const userAnswer = userAnswers[question.id];
        const isCorrect = userAnswer === question.correct;
        const resultPanel = document.getElementById(`result-${question.id}`);
        
        if (isCorrect) {
            score++;
        }
        
        // Show result for this question
        resultPanel.style.display = 'block';
        
        if (!userAnswer) {
            resultPanel.className = 'result-panel warning';
            resultPanel.innerHTML = `
                <p class="result-status">⚠ Belum dijawab</p>
                <p class="result-explanation">${question.explanation}</p>
            `;
        } else if (isCorrect) {
            resultPanel.className = 'result-panel correct';
            resultPanel.innerHTML = `
                <p class="result-status">✓ Benar!</p>
                <p class="result-explanation">${question.explanation}</p>
            `;
        } else {
            resultPanel.className = 'result-panel incorrect';
            resultPanel.innerHTML = `
                <p class="result-status">✗ Kurang tepat</p>
                <p class="result-explanation">${question.explanation}</p>
            `;
        }
    });
    
    // Show score
    const scoreDisplay = document.getElementById('score-display');
    const scoreText = document.getElementById('score-text');
    scoreText.textContent = `Skor Anda: ${score}/${quizData.length}`;
    scoreDisplay.style.display = 'block';
    
    showResults = true;
}

// Save reflection functionality
function saveReflection() {
    const textarea = document.getElementById('reflection-textarea');
    const output = document.getElementById('reflection-output');
    const reflectionText = textarea.value.trim();
    
    if (reflectionText) {
        output.className = 'reflection-output saved';
        output.textContent = reflectionText;
    } else {
        alert('Silakan tulis refleksi Anda terlebih dahulu.');
    }
}

// Smooth scrolling for internal links (if any)
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// Add some interactive feedback
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add focus effects to form elements
    const formElements = document.querySelectorAll('input, textarea, button');
    formElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #3b82f6';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});