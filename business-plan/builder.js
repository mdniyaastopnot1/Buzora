import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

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

let currentSection = 'executive';
let completedSections = [];

// Navigation
window.nextSection = function(sectionId) {
    if (!completedSections.includes(currentSection)) {
        completedSections.push(currentSection);
    }
    
    document.getElementById(currentSection).classList.remove('active');
    document.querySelector(`[data-section="${currentSection}"]`).classList.add('completed');
    
    currentSection = sectionId;
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    updateProgress();
}

window.prevSection = function(sectionId) {
    document.getElementById(currentSection).classList.remove('active');
    document.querySelector(`[data-section="${currentSection}"]`).classList.remove('active');
    
    currentSection = sectionId;
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
}

function updateProgress() {
    const totalSections = 8;
    const progress = (completedSections.length / totalSections) * 100;
    document.querySelector('.progress-bar::before').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '% Complete';
}

// Features management
window.addFeature = function() {
    const featureList = document.getElementById('featureList');
    const div = document.createElement('div');
    div.className = 'feature-item';
    div.innerHTML = `
        <input type="text" placeholder="Feature ${featureList.children.length + 1}" class="feature-input">
        <button onclick="removeFeature(this)">✕</button>
    `;
    featureList.appendChild(div);
}

window.removeFeature = function(btn) {
    btn.parentElement.remove();
}

// Team management
window.addTeamMember = function() {
    const teamMembers = document.getElementById('teamMembers');
    const memberCount = teamMembers.children.length + 1;
    const div = document.createElement('div');
    div.className = 'team-member-form';
    div.innerHTML = `
        <h3>Team Member ${memberCount}</h3>
        <input type="text" placeholder="Name" class="member-name">
        <input type="text" placeholder="Role/Title" class="member-role">
        <textarea placeholder="Background & Expertise" rows="2" class="member-bio"></textarea>
        <button onclick="this.parentElement.remove()" style="background: #f44336; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Remove</button>
    `;
    teamMembers.appendChild(div);
}

// AI Suggestions
window.getAISuggestion = async function(section) {
    const output = document.getElementById(`aiSuggestion-${section}`);
    output.innerHTML = '<p>🤖 AI is thinking...</p>';
    output.classList.add('show');
    
    // Simulate AI response (In production, call Claude API or similar)
    setTimeout(() => {
        const suggestions = getAISuggestionText(section);
        output.innerHTML = `<strong>AI Suggestions:</strong><br>${suggestions}`;
    }, 1500);
}

function getAISuggestionText(section) {
    const suggestions = {
        'executive': 'Consider making your mission statement action-oriented and specific. Instead of "help people," try "empower 1 million students to launch successful startups by 2028." Your vision should paint a vivid picture of the future you\'re creating.',
        'problem': 'Quantify the problem with specific data. How many hours/money do people lose? What\'s the emotional impact? Use the "Before/After" framework to show the transformation your solution provides.',
        'solution': 'Focus on benefits, not features. Instead of "AI-powered matching," say "Find your perfect mentor in 60 seconds." Make sure your UVP answers: "Why now? Why you? Why should I care?"',
        'market': 'Use the TAM-SAM-SOM framework. Be realistic about your SOM (what you can actually capture in 3-5 years). Research shows most startups overestimate by 5-10x. Back your numbers with credible sources.',
        'business-model': 'Your LTV should be at least 3x your CAC. If not, your unit economics won\'t work. Consider multiple revenue streams but start with one that\'s easy to execute and scales.',
        'marketing': 'Focus on 2-3 channels max to start. The riches are in the niches. Example: If targeting college students, Instagram + college ambassador program might work better than spreading thin across 8 channels.',
        'financial': 'Be conservative with revenue projections and generous with cost estimates. Investors expect startups to miss their first projections by 30-50%. Show multiple scenarios: best case, realistic, worst case.',
        'team': 'Highlight what makes your team uniquely qualified to solve THIS problem. Domain expertise > fancy degrees. Show complementary skills (tech + business + domain expert = dream team).'
    };
    
    return suggestions[section] || 'AI suggestion not available for this section.';
}

// Save progress
window.saveProgress = async function() {
    const user = auth.currentUser;
    if (!user) {
        alert('Please log in to save your progress');
        return;
    }
    
    const businessPlanData = collectFormData();
    
    try {
        await setDoc(doc(db, "businessPlans", user.uid), {
            ...businessPlanData,
            completedSections,
            lastUpdated: new Date()
        });
        
        alert('✅ Progress saved successfully!');
    } catch (error) {
        console.error("Error saving:", error);
        alert('Error saving progress. Please try again.');
    }
}

function collectFormData() {
    return {
        companyName: document.getElementById('companyName')?.value || '',
        tagline: document.getElementById('tagline')?.value || '',
        mission: document.getElementById('mission')?.value || '',
        vision: document.getElementById('vision')?.value || '',
        problemDescription: document.getElementById('problemDescription')?.value || '',
        targetAudience: document.getElementById('targetAudience')?.value || '',
        marketSize: document.getElementById('marketSize')?.value || '',
        productDescription: document.getElementById('productDescription')?.value || '',
        uvp: document.getElementById('uvp')?.value || '',
        tam: document.getElementById('tam')?.value || '',
        sam: document.getElementById('sam')?.value || '',
        som: document.getElementById('som')?.value || '',
        revenueModel: document.getElementById('revenueModel')?.value || '',
        cac: document.getElementById('cac')?.value || '',
        ltv: document.getElementById('ltv')?.value || '',
        initialCapital: document.getElementById('initialCapital')?.value || ''
    };
}

// Complete plan
window.completePlan = async function() {
    if (completedSections.length < 7) {
        alert('Please complete all sections before finishing your business plan.');
        return;
    }
    
    await saveProgress();
    alert('🎉 Congratulations! Your business plan is complete. You can now export it as PDF or share it with mentors and investors.');
}

// Export as PDF
window.exportBusinessPlan = function() {
    alert('PDF export feature coming soon! For now, you can copy your content or take screenshots of each section.');
    // In production, implement PDF generation using libraries like jsPDF or html2pdf
}

// Load saved progress on page load
auth.onAuthStateChanged(async (user) => {
    if (user) {
        const docRef = doc(db, "businessPlans", user.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
            const data = docSnap.data();
            // Populate form fields with saved data
            Object.keys(data).forEach(key => {
                const element = document.getElementById(key);
                if (element) {
                    element.value = data[key];
                }
            });
            
            completedSections = data.completedSections || [];
            updateProgress();
        }
    }
});