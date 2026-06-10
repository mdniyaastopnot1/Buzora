import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBEfoAN8oJwUeVVBhWg2_x-zFIQ091a0dU",
    authDomain: "buzora.firebaseapp.com",
    projectId: "buzora",
    storageBucket: "buzora.firebasestorage.app",
    messagingSenderId: "769706782701",
    appId: "1:769706782701:web:a80d0e40d4dfd5a181c1e4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let mediaRecorder;
let recordedChunks = [];
let stream;
let timerInterval;
let startTime;
let selectedMode = '';

window.selectMode = async function(mode) {
    selectedMode = mode;
    document.getElementById('practiceArea').style.display = 'block';
    document.querySelector('.pitch-modes').style.display = 'none';
    
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        document.getElementById('videoPreview').srcObject = stream;
    } catch (error) {
        console.error("Error accessing camera:", error);
        alert('Please allow camera and microphone access to practice your pitch.');
    }
}

window.startRecording = function() {
    recordedChunks = [];
    
    mediaRecorder = new MediaRecorder(stream);
    
    mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };
    
    mediaRecorder.onstop = analyzePitch;
    
    mediaRecorder.start();
    
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('stopBtn').style.display = 'block';
    
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

window.stopRecording = function() {
    mediaRecorder.stop();
    clearInterval(timerInterval);
    
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('feedbackSection').style.display = 'block';
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const seconds = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById('timer').textContent = `${minutes}:${seconds}`;
}

function analyzePitch() {
    // Simulate AI analysis (In production, send video to AI service)
    setTimeout(() => {
        const scores = generateRandomScores();
        displayFeedback(scores);
    }, 2000);
}

function generateRandomScores() {
    return {
        content: Math.floor(Math.random() * 3) + 7, // 7-9
        delivery: Math.floor(Math.random() * 3) + 6, // 6-8
        timing: Math.floor(Math.random() * 3) + 7, // 7-9
        structure: Math.floor(Math.random() * 3) + 6 // 6-8
    };
}

function displayFeedback(scores) {
    const overall = Math.round((scores.content + scores.delivery + scores.timing + scores.structure) / 4 * 10);
    
    // Overall score animation
    document.getElementById('overallScore').textContent = overall;
    const circumference = 282.7;
    const offset = circumference - (overall / 100) * circumference;
    document.getElementById('scoreCircle').style.strokeDashoffset = offset;
    
    // Category scores
    document.getElementById('contentScore').textContent = `${scores.content}/10`;
    document.getElementById('contentProgress').style.width = `${scores.content * 10}%`;
    document.getElementById('contentFeedback').textContent = getContentFeedback(scores.content);
    
    document.getElementById('deliveryScore').textContent = `${scores.delivery}/10`;
    document.getElementById('deliveryProgress').style.width = `${scores.delivery * 10}%`;
    document.getElementById('deliveryFeedback').textContent = getDeliveryFeedback(scores.delivery);
    
    document.getElementById('timingScore').textContent = `${scores.timing}/10`;
    document.getElementById('timingProgress').style.width = `${scores.timing * 10}%`;
    document.getElementById('timingFeedback').textContent = getTimingFeedback(scores.timing);
    
    document.getElementById('structureScore').textContent = `${scores.structure}/10`;
    document.getElementById('structureProgress').style.width = `${scores.structure * 10}%`;
    document.getElementById('structureFeedback').textContent = getStructureFeedback(scores.structure);
    
    // Recommendations
    const recommendations = document.getElementById('recommendations');
    recommendations.innerHTML = `
        <div><strong>✓ Strengths:</strong> Clear articulation of the problem and confident delivery.</div>
        <div><strong>⚠ Areas for Improvement:</strong> Spend less time on technical details and more on traction/metrics. Investors want to see proof your solution works.</div>
        <div><strong>💡 Actionable Tip:</strong> Practice your opening hook. You have 10 seconds to grab attention. Start with a surprising statistic or a relatable story.</div>
        <div><strong>📊 Data Point:</strong> You mentioned the market size but didn't explain how you'll capture it. Add a clear go-to-market strategy in the next version.</div>
    `;
}

function getContentFeedback(score) {
    if (score >= 8) return "Excellent! Your pitch clearly articulates the problem, solution, and value proposition.";
    if (score >= 6) return "Good content structure. Consider adding more specific examples and data points.";
    return "Your pitch needs more clarity. Focus on defining the problem and your unique solution.";
}

function getDeliveryFeedback(score) {
    if (score >= 8) return "Great delivery! You maintained good eye contact and spoke with confidence.";
    if (score >= 6) return "Good presence. Try to vary your tone more to keep the audience engaged.";
    return "Work on confidence and clarity. Practice maintaining eye contact with the camera.";
}

function getTimingFeedback(score) {
    if (score >= 8) return "Perfect pacing! You covered all key points within the time limit.";
    if (score >= 6) return "Decent timing. Some sections felt rushed - practice to find better balance.";
    return "Timing needs work. Either too fast or too slow. Practice with a timer.";
}

function getStructureFeedback(score) {
    if (score >= 8) return "Excellent structure! Clear introduction, body, and call-to-action.";
    if (score >= 6) return "Good flow. Consider adding a stronger closing statement.";
    return "Structure needs improvement. Follow the Problem-Solution-Traction-Ask framework.";
}

window.tryAgain = function() {
    document.getElementById('feedbackSection').style.display = 'none';
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('timer').textContent = '00:00';
}

window.savePitch = async function() {
    const user = auth.currentUser;
    if (!user) {
        alert('Please log in to save your pitch');
        return;
    }
    
    try {
        await addDoc(collection(db, "pitchPractices"), {
            userId: user.uid,
            mode: selectedMode,
            timestamp: new Date(),
            scores: {
                content: document.getElementById('contentScore').textContent,
                delivery: document.getElementById('deliveryScore').textContent,
                timing: document.getElementById('timingScore').textContent,
                structure: document.getElementById('structureScore').textContent
            }
        });
        
        alert('✅ Pitch saved! You can review it later in your dashboard.');
    } catch (error) {
        console.error("Error saving pitch:", error);
        alert('Error saving pitch. Please try again.');
    }
}

window.shareWithMentor = function() {
    alert('Share feature coming soon! You\'ll be able to send your pitch video directly to your matched mentors for personalized feedback.');
}