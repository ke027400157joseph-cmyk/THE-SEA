/* 
 * 🌊 Ocean Wonder - Complete JavaScript
 * All features: Projects, Contact, Quiz, Pledges, Video Watchlist
 */

// ===== GLOBAL DATA STORAGE =====
function saveData(key, entry) {
    let data = JSON.parse(localStorage.getItem(key)) || [];
    data.unshift(entry);
    localStorage.setItem(key, JSON.stringify(data));
}

// ===== PROJECT PARTICIPATION =====
function joinProject(projectName) {
    const entry = {
        id: Date.now(),
        date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
        content: "Joined Project: " + projectName,
        type: "Project"
    };

    saveData('oceanData', entry);
    alert("✅ Thank you! You have successfully joined '" + projectName + "'!\n\nYour participation has been saved.");
    loadProjectHistory();
}

function loadProjectHistory() {
    const list = document.getElementById('project-history');
    if (!list) return;
    
    const allData = JSON.parse(localStorage.getItem('oceanData')) || [];
    const projects = allData.filter(item => item.type === "Project");

    if (projects.length === 0) {
        list.innerHTML = '<p style="color:#888; font-size:0.9rem; text-align:center;">No projects joined yet. Click "Join This Project" above!</p>';
        return;
    }

    list.innerHTML = '<div style="margin-bottom:1rem;"><strong>📋 Your Joined Projects:</strong></div>';
    projects.forEach(proj => {
        const html = `
            <div class="project-log-item">
                <strong>📅 ${proj.date}</strong><br>
                ${proj.content}
            </div>
        `;
        list.innerHTML += html;
    });
}

// ===== CONTACT FORM =====
function submitContact() {
    const name = document.getElementById('contact-name')?.value;
    const email = document.getElementById('contact-email')?.value;
    const subject = document.getElementById('contact-subject')?.value || '';
    const message = document.getElementById('contact-message')?.value;
    const statusDiv = document.getElementById('contact-status');

    if (!name || !email || !message) {
        if(statusDiv) {
            statusDiv.style.color = "var(--danger)";
            statusDiv.innerText = "⚠️ Please fill in all required fields.";
        } else {
            alert("⚠️ Please fill in all required fields.");
        }
        return;
    }

    const entry = {
        id: Date.now(),
        date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
        content: `From: ${name} (${email}) - Subject: ${subject} - ${message}`,
        type: "Message"
    };

    saveData('oceanData', entry);
    
    // Clear form
    if(document.getElementById('contact-name')) document.getElementById('contact-name').value = '';
    if(document.getElementById('contact-email')) document.getElementById('contact-email').value = '';
    if(document.getElementById('contact-subject')) document.getElementById('contact-subject').value = '';
    if(document.getElementById('contact-message')) document.getElementById('contact-message').value = '';

    // Show Success
    if(statusDiv) {
        statusDiv.style.color = "var(--success)";
        statusDiv.innerText = "✅ Message sent successfully! (Saved to localStorage)";
    } else {
        alert("✅ Message sent successfully!");
    }
    
    loadContactLogs();
}

function loadContactLogs() {
    const list = document.getElementById('sent-messages-list');
    if (!list) return;
    
    const allData = JSON.parse(localStorage.getItem('oceanData')) || [];
    const messages = allData.filter(item => item.type === "Message");

    if (messages.length === 0) {
        list.innerHTML = '<p style="color:#888; font-size:0.9rem; text-align:center;">No sent messages yet.</p>';
        return;
    }

    list.innerHTML = '<div style="margin-bottom:1rem;"><strong>📬 Your Sent Messages:</strong></div>';
    messages.forEach(msg => {
        const html = `
            <div class="msg-log-item">
                <strong>📅 ${msg.date}</strong><br>
                ${msg.content}
            </div>
        `;
        list.innerHTML += html;
    });
}

// ===== FISH QUIZ =====
const fishQuizData = [
    { name: "Clownfish", isFish: true },
    { name: "Dolphin", isFish: false },
    { name: "Shark", isFish: true },
    { name: "Whale", isFish: false },
    { name: "Goldfish", isFish: true },
    { name: "Starfish", isFish: false },
    { name: "Salmon", isFish: true },
    { name: "Jellyfish", isFish: false },
    { name: "Tuna", isFish: true },
    { name: "Seahorse", isFish: true }
];

let currentQuizIndex = 0;
let quizScore = 0;

function loadQuiz() {
    const animalElement = document.getElementById('quiz-animal');
    if (!animalElement) return;

    if (currentQuizIndex >= fishQuizData.length) {
        animalElement.innerText = "🎉 Quiz Complete! Great job!";
        const btns = document.querySelector('.quiz-buttons');
        if(btns) btns.style.display = 'none';
        return;
    }

    const currentAnimal = fishQuizData[currentQuizIndex];
    animalElement.innerText = `Is a ${currentAnimal.name} a fish?`;
}

function answerQuiz(userSaysYes) {
    const feedback = document.getElementById('quiz-feedback');
    if (!feedback) return;

    const currentAnimal = fishQuizData[currentQuizIndex];
    const isCorrect = (userSaysYes === currentAnimal.isFish);

    if (isCorrect) {
        quizScore++;
        feedback.innerText = "✅ Correct!";
        feedback.className = "feedback-box feedback-correct";
        saveQuizScore();
    } else {
        feedback.innerText = "❌ Wrong!";
        feedback.className = "feedback-box feedback-wrong";
    }

    updateScoreDisplay();
    currentQuizIndex++;
    
    setTimeout(() => {
        feedback.innerText = "";
        loadQuiz();
    }, 1500);
}

function updateScoreDisplay() {
    const scoreElement = document.getElementById('score-count');
    if (scoreElement) {
        scoreElement.innerText = quizScore;
    }
}

function saveQuizScore() {
    localStorage.setItem('fishQuizScore', quizScore);
}

function loadQuizScore() {
    const savedScore = localStorage.getItem('fishQuizScore');
    if (savedScore) {
        quizScore = parseInt(savedScore);
        updateScoreDisplay();
    }
}

function resetScore() {
    if(confirm("Reset your quiz score?")) {
        quizScore = 0;
        currentQuizIndex = 0;
        localStorage.setItem('fishQuizScore', 0);
        updateScoreDisplay();
        const btns = document.querySelector('.quiz-buttons');
        if(btns) btns.style.display = 'flex';
        loadQuiz();
    }
}

// ===== CONSERVATION PLEDGES =====
function togglePledge(pledgeId, pledgeText) {
    const checkbox = document.getElementById(pledgeId);
    if (!checkbox) return;
    
    const isCompleted = checkbox.checked;
    
    let pledges = JSON.parse(localStorage.getItem('conservationPledges')) || {};
    pledges[pledgeId] = isCompleted;
    localStorage.setItem('conservationPledges', JSON.stringify(pledges));

    if (isCompleted) {
        const entry = {
            id: Date.now(),
            date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
            content: "Conservation Pledge: " + pledgeText,
            type: "Pledge"
        };
        saveData('oceanData', entry);
    }

    updatePledgeProgress();
}

function updatePledgeProgress() {
    const countElement = document.getElementById('pledge-count');
    const fillElement = document.getElementById('progress-fill');
    const messageElement = document.getElementById('impact-message');
    
    if (!countElement || !fillElement) return;

    let pledges = JSON.parse(localStorage.getItem('conservationPledges')) || {};
    let completedCount = 0;
    const totalPledges = 5;

    for (let i = 1; i <= 5; i++) {
        if (pledges['pledge' + i]) {
            completedCount++;
            const cb = document.getElementById('pledge' + i);
            if(cb) cb.checked = true;
        }
    }

    countElement.innerText = completedCount;
    const percentage = (completedCount / totalPledges) * 100;
    fillElement.style.width = percentage + "%";

    if (messageElement) {
        if (completedCount === 0) {
            messageElement.innerText = "🌊 Start your journey by selecting a pledge.";
        } else if (completedCount < 3) {
            messageElement.innerText = "🐠 Great start! Every action counts.";
        } else if (completedCount < 5) {
            messageElement.innerText = "🐬 You are making a real difference!";
        } else {
            messageElement.innerText = "🦈 Amazing! You are a true Ocean Guardian!";
        }
    }
}

// ===== VIDEO WATCHLIST =====
function addToWatchlist(videoTitle, videoUrl) {
    let watchlist = JSON.parse(localStorage.getItem('videoWatchlist')) || [];
    
    // Prevent duplicates
    if (watchlist.some(v => v.title === videoTitle)) {
        alert("📺 This video is already in your watchlist!");
        return;
    }
    
    const video = {
        id: Date.now(),
        title: videoTitle,
        url: videoUrl,
        added: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
    };
    
    watchlist.push(video);
    localStorage.setItem('videoWatchlist', JSON.stringify(watchlist));
    
    alert(`✅ "${videoTitle}" added to your watchlist!`);
    loadWatchlist();
}

function removeFromWatchlist(videoId) {
    let watchlist = JSON.parse(localStorage.getItem('videoWatchlist')) || [];
    watchlist = watchlist.filter(v => v.id !== videoId);
    localStorage.setItem('videoWatchlist', JSON.stringify(watchlist));
    loadWatchlist();
}

function loadWatchlist() {
    const container = document.getElementById('watchlist-container');
    if (!container) return;
    
    const watchlist = JSON.parse(localStorage.getItem('videoWatchlist')) || [];
    
    if (watchlist.length === 0) {
        container.innerHTML = '<p style="color:#888; text-align:center; padding:2rem;">📭 No videos saved yet. Click "Add to Watchlist" on any video!</p>';
        return;
    }
    
    let html = `<div style="margin-bottom:1rem; font-weight:600; color:var(--deep-blue);">📺 Your Watchlist (${watchlist.length} video${watchlist.length !== 1 ? 's' : ''}):</div>`;
    
    watchlist.forEach(video => {
        html += `
            <div class="watchlist-item">
                <div>
                    <h4>${video.title}</h4>
                    <small style="color:#888;">Added: ${video.added}</small>
                </div>
                <div class="watchlist-buttons">
                    <button class="watch-btn" onclick="window.open('${video.url}', '_blank')">▶ Watch</button>
                    <button class="remove-btn" onclick="removeFromWatchlist(${video.id})">✕ Remove</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// ===== INITIALIZE ALL FEATURES ON PAGE LOAD =====
function initializeAllFeatures() {
    loadProjectHistory();
    loadContactLogs();
    loadQuizScore();
    loadQuiz();
    updatePledgeProgress();
    loadWatchlist();
}

// Safe DOMContentLoaded handler
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAllFeatures);
} else {
    // DOM already loaded
    setTimeout(initializeAllFeatures, 0);
}