// ==============================
// FIREBASE CONFIGURATION
// ==============================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";

import {
getFirestore,
collection,
addDoc,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {

apiKey: "YOUR_API_KEY",

authDomain: "YOUR_PROJECT.firebaseapp.com",

projectId: "YOUR_PROJECT_ID",

storageBucket: "YOUR_PROJECT.appspot.com",

messagingSenderId: "XXXXXXXX",

appId: "XXXXXXXXXXXX"

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db, collection, addDoc, serverTimestamp };