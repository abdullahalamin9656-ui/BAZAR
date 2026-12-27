import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export const app=initializeApp({apiKey:"AIzaSyDEeXxBAy-qmvEJudgk6alL_AYfrjqjrLM",authDomain:"bazar-268e3.firebaseapp.com",projectId:"bazar-268e3",storageBucket:"bazar-268e3.firebasestorage.app",messagingSenderId:"1023840578917",appId:"1:1023840578917:web:0cb63a228f5a8d0b74c58c"});
export const db=getFirestore(app);
export const CLOUD="fdskxp7c",PRESET="Bazarshop";
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
