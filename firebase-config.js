// ============================================
// CONFIGURACIÓN FIREBASE - DestinTrainer
// ============================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAyrJT07zEYZM5LpTGGqzgHjAUabiNfc_Y",
  authDomain: "destintrainer.firebaseapp.com",
  projectId: "destintrainer",
  storageBucket: "destintrainer.firebasestorage.app",
  messagingSenderId: "1053541230168",
  appId: "1:1053541230168:web:3453a2d37c39713a328c2d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
