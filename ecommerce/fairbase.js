
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, addDoc, collection, query, onSnapshot , deleteDoc , doc  , updateDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";



const firebaseConfig = {
  apiKey: "AIzaSyDqmy3vlDevBzo35jxxPf8SEI58cH5s2b0",
  authDomain: "hussain-c9284.firebaseapp.com",
  projectId: "hussain-c9284",
  storageBucket: "hussain-c9284.firebasestorage.app",
  messagingSenderId: "468491868967",
  appId: "1:468491868967:web:5339bac7355837b4bc2702"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);

export { firestore, addDoc, collection, query, onSnapshot  , deleteDoc  , doc , updateDoc };

