// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

// Firebase config
   const firebaseConfig = {
    apiKey: "AIzaSyBH4TTAWFeAO2TfH9xu9ndFUGN6gqBPldA",
    authDomain: "food-df2c7.firebaseapp.com",
    projectId: "food-df2c7",
    storageBucket: "food-df2c7.firebasestorage.app",
    messagingSenderId: "1053226777445",
    appId: "1:1053226777445:web:a7fbe536a1f411444b7f8c",
    measurementId: "G-5SSYGE1WGL"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signUpform = document.getElementById("signupform");
const errorMessage = document.getElementById("error-message");

const pwd = document.getElementById("password");
const rules = {
  length: document.getElementById("length"),
  upper: document.getElementById("upper"),
  number: document.getElementById("number")
};

pwd.addEventListener("input", e => {
  const v = e.target.value;
  rules.length.className = v.length >= 8 ? "text-green-600" : "text-red-600";
  rules.upper.className = /[A-Z]/.test(v) ? "text-green-600" : "text-red-600";
  rules.number.className = /\d/.test(v) ? "text-green-600" : "text-red-600";
});

pwd.addEventListener("focus", () => document.getElementById("password-hints").classList.remove("hidden"));



signUpform.addEventListener("submit", async (e) => {
  e.preventDefault();
  console.log("Signup form submitted");

  const emailEl = document.getElementById("email").value.trim();
  const firstNameEl = document.getElementById("firstName").value.trim();
  const lastNameEl = document.getElementById("lastName").value.trim();
  const passwordEl = document.getElementById("password").value.trim();

  errorMessage.textContent = "";

  try {
    console.log("Creating user...");
    const userCredential = await createUserWithEmailAndPassword(auth, emailEl, passwordEl);
    const user = userCredential.user;
    console.log("User created:", user.uid);

    await setDoc(doc(db, "users", user.uid), {
      firstName: firstNameEl,
      lastName: lastNameEl,
      email: emailEl,
      createdAt: new Date().toISOString(),
    });

    alert("Account created successfully!");
    
    window.location.href = "./mainpage.html";

  } catch (error) {
    console.error("Error saving user:", );
    errorMessage.textContent = error.message;
  } finally {
    console.log("DONE!");
  }
});
