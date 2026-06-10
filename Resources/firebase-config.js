const firebaseConfig = {
  apiKey: "AIzaSyBEfoAN8oJwUeVVBhWg2_x-zFIQ091a0dU",
  authDomain: "buzora.firebaseapp.com",
  projectId: "buzora",
  storageBucket: "buzora.firebasestorage.app",
  messagingSenderId: "769706782701",
  appId: "1:769706782701:web:a80d0e40d4dfd5a181c1e4"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// ✅ Get Firestore reference globally
const db = firebase.firestore();
