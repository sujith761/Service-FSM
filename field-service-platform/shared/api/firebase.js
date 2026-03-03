// ============================================================
// FSM Pro — Firebase Initializer
// Global Firebase app and Firestore instance
// ============================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBHYysDlnd_eDaSEKRbZg9mveSPVLJBZCg",
    authDomain: "service-33860.firebaseapp.com",
    projectId: "service-33860",
    storageBucket: "service-33860.firebasestorage.app",
    messagingSenderId: "602284743765",
    appId: "1:602284743765:web:226c43edffe8a45d8f08dc",
    measurementId: "G-G7BQD3J4X6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
export default db;
