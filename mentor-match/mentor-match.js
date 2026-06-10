
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore, collection, addDoc, query, where, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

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

// Mock mentor database (In production, this would be in Firestore)
const mentorDatabase = [
    {
        id: 1,
        name: "Priya Sharma",
        title: "Ex-Flipkart VP | E-commerce Expert",
        industry: ["ecommerce", "tech"],
        expertise: ["fundraising", "product", "growth"],
        stage: ["mvp", "launched", "growth"],
        bio: "15 years scaling e-commerce businesses. Raised $50M+ in funding. Helped 30+ startups go from idea to Series A.",
        matchScore: 0,
        experience: "15 years",
        companies: ["Flipkart", "Amazon India"]
    },
    {
        id: 2,
        name: "Rahul Mehta",
        title: "FinTech Founder | Angel Investor",
        industry: ["fintech", "tech"],
        expertise: ["fundraising", "legal", "product"],
        stage: ["idea", "mvp", "launched"],
        bio: "Built and sold 2 FinTech startups. Active angel investor with 20+ portfolio companies. Expert in regulatory compliance.",
        matchScore: 0,
        experience: "12 years",
        companies: ["PayU", "Pine Labs"]
    },
    {
        id: 3,
        name: "Ananya Krishnan",
        title: "Growth Hacker | Marketing Strategist",
        industry: ["marketing", "tech", "ecommerce"],
        expertise: ["marketing", "sales", "growth"],
        stage: ["launched", "growth"],
        bio: "Grew 5 startups from 0 to 1M users. Expertise in viral marketing, SEO, and paid acquisition strategies.",
        matchScore: 0,
        experience: "10 years",
        companies: ["Razorpay", "CRED"]
    },
    {
        id: 4,
        name: "Vikram Patel",
        title: "Healthcare Innovation Leader",
        industry: ["healthcare", "tech"],
        expertise: ["product", "legal", "fundraising"],
        stage: ["idea", "mvp"],
        bio: "20 years in healthcare tech. Built India's first telemedicine platform. Deep knowledge of healthcare regulations.",
        matchScore: 0,
        experience: "20 years",
        companies: ["Practo", "1mg"]
    },
    {
        id: 5,
        name: "Sneha Reddy",
        title: "EdTech Pioneer | Curriculum Designer",
        industry: ["education", "tech"],
        expertise: ["product", "marketing", "hiring"],
        stage: ["idea", "mvp", "launched"],
        bio: "Founded 2 successful EdTech startups. Expert in creating engaging learning experiences and teacher training.",
        matchScore: 0,
        experience: "8 years",
        companies: ["BYJU'S", "Unacademy"]
    },
    {
        id: 6,
        name: "Arjun Singh",
        title: "Food Industry Veteran | Cloud Kitchen Expert",
        industry: ["food", "ecommerce"],
        expertise: ["sales", "product", "hiring"],
        stage: ["mvp", "launched", "growth"],
        bio: "Built India's largest cloud kitchen network. 100+ restaurants launched. Expert in food supply chain and operations.",
        matchScore: 0,
        experience: "14 years",
        companies: ["Swiggy", "Zomato"]
    },
    {
        id: 7,
        name: "Kavya Nair",
        title: "Legal & Compliance Expert",
        industry: ["tech", "fintech", "healthcare"],
        expertise: ["legal", "fundraising"],
        stage: ["idea", "mvp", "launched"],
        bio: "Corporate lawyer specializing in startup law. Helped 100+ startups with incorporation, funding rounds, and IP protection.",
        matchScore: 0,
        experience: "12 years",
        companies: ["Khaitan & Co", "AZB Partners"]
    },
    {
        id: 8,
        name: "Rohan Gupta",
        title: "Product Management Leader",
        industry: ["tech", "ecommerce", "fintech"],
        expertise: ["product", "hiring", "growth"],
        stage: ["mvp", "launched", "growth"],
        bio: "Led product teams at top Indian unicorns. Expert in building 0-to-1 products and hiring rockstar teams.",
        matchScore: 0,
        experience: "11 years",
        companies: ["Ola", "PhonePe"]
    }
];

window.findMentors = async function() {
    const industry = document.getElementById('industry').value;
    const stage = document.getElementById('stage').value;
    const helpNeeded = Array.from(document.querySelectorAll('.checkbox-group input:checked')).map(cb => cb.value);
    
    if (!industry || !stage || helpNeeded.length === 0) {
        alert('Please fill in all fields');
        return;
    }
    
    // Show step 2
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    document.getElementById('loading').style.display = 'block';
    
    // AI Matching Algorithm
    setTimeout(() => {
        const matches = calculateMatches(industry, stage, helpNeeded);
        displayMentors(matches);
        document.getElementById('loading').style.display = 'none';
        
        // Save search to Firestore
        saveSearchToFirestore(industry, stage, helpNeeded, matches);
    }, 2000);
}

function calculateMatches(industry, stage, helpNeeded) {
    return mentorDatabase.map(mentor => {
        let score = 0;
        
        // Industry match (40% weight)
        if (mentor.industry.includes(industry)) {
            score += 40;
        }
        
        // Stage match (30% weight)
        if (mentor.stage.includes(stage)) {
            score += 30;
        }
        
        // Expertise match (30% weight)
        const expertiseMatches = helpNeeded.filter(need => mentor.expertise.includes(need)).length;
        score += (expertiseMatches / helpNeeded.length) * 30;
        
        return {
            ...mentor,
            matchScore: Math.round(score)
        };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 6);
}

function displayMentors(mentors) {
    const container = document.getElementById('mentorResults');
    container.innerHTML = mentors.map(mentor => `
        <div class="mentor-card" onclick="connectWithMentor(${mentor.id})">
            <div class="mentor-header">
                <div class="mentor-avatar">${mentor.name.charAt(0)}</div>
                <div class="mentor-info">
                    <h3>${mentor.name}</h3>
                    <p>${mentor.title}</p>
                </div>
            </div>
            <div class="match-score">${mentor.matchScore}% Match</div>
            <div class="mentor-expertise">
                ${mentor.expertise.map(exp => `<span class="expertise-tag">${exp}</span>`).join('')}
            </div>
            <p class="mentor-bio">${mentor.bio}</p>
            <button class="btn-connect">Connect Now</button>
        </div>
    `).join('');
}

async function saveSearchToFirestore(industry, stage, helpNeeded, matches) {
    try {
        const user = auth.currentUser;
        if (user) {
            await addDoc(collection(db, "mentorSearches"), {
                userId: user.uid,
                industry,
                stage,
                helpNeeded,
                topMatches: matches.slice(0, 3).map(m => m.id),
                timestamp: new Date()
            });
        }
    } catch (error) {
        console.error("Error saving search:", error);
    }
}

window.connectWithMentor = async function(mentorId) {
    const user = auth.currentUser;
    if (!user) {
        alert('Please log in to connect with mentors');
        window.location.href = '/login/login.html';
        return;
    }
    
    try {
        await addDoc(collection(db, "mentorConnections"), {
            userId: user.uid,
            mentorId,
            status: 'pending',
            requestedAt: new Date()
        });
        
        alert('Connection request sent! The mentor will be notified and will reach out to you soon.');
    } catch (error) {
        console.error("Error connecting with mentor:", error);
        alert('Error sending connection request. Please try again.');
    }
}