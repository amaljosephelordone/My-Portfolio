// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbvvbz9mKSPmZtp3gOnSaNU-cs3_nqz68",
  authDomain: "my-portfolio-43d52.firebaseapp.com",
  databaseURL: "https://my-portfolio-43d52-default-rtdb.firebaseio.com",
  projectId: "my-portfolio-43d52",
  storageBucket: "my-portfolio-43d52.firebasestorage.app",
  messagingSenderId: "320129081685",
  appId: "1:320129081685:web:8a07dc4de68360a5cb4fdc",
  measurementId: "G-P3WP0CXQS5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const database = getDatabase(app);

// Contact form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const message = form.querySelector("textarea").value;

    const contactRef = ref(database, "contacts");

    push(contactRef, {
      name: name,
      email: email,
      message: message,
      timestamp: new Date().toISOString()
    })
    .then(() => {
      alert("Message sent successfully!");
      form.reset();
    })
    .catch((error) => {
      alert("Error sending message");
      console.error(error);
    });
  });
});
