import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyD-PlxhgTohEZodmHhRImy5KN7wSVDrhy8",
    authDomain: "buyit-aded6.firebaseapp.com",
    projectId: "buyit-aded6",
    storageBucket: "buyit-aded6.firebasestorage.app",
    messagingSenderId: "809034288019",
    appId: "1:809034288019:web:d74f74106b13cde5f3f666"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const formEl = document.getElementById("login-form");
const errorMessage = document.getElementById("error-message");
 const loginButton = document.getElementById("login-btn");


formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("login successful");

    const emailEl = document.getElementById("email").value.trim();

    const passwordEl = document.getElementById("password").value.trim();

    errorMessage.textContent = "";


    try {
        console.log("Logging user...");

        const userCredential = await signInWithEmailAndPassword(auth, emailEl, passwordEl);
        const user = userCredential.user;
        console.log("Logged In", user.uid);

       await setDoc(doc(db, "users", user.uid),{
        email:emailEl,
        loggedAt: new Date().toISOString(),
       });
       alert("Logged In successfully!");

       window.location.href = "./mainpage.html";

    } catch (error) {
      console.error("Error saving user:", error.message);
    errorMessage.textContent = error.message;
    } finally{
        console.log("DONE!");
        
    }

})