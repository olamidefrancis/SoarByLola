import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object

 const firebaseConfig = {
  apiKey: "AIzaSyD6I4pGMJ-YErmnv3eJyRiwlVwxUyyVgTk",
  authDomain: "soar-b57a9.firebaseapp.com",
  projectId: "soar-b57a9",
  storageBucket: "soar-b57a9.firebasestorage.app",
  messagingSenderId: "832503658098",
  appId: "1:832503658098:web:edb9ce310d69fe34e9f4eb",
  measurementId: "G-GS1DCTL07D"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
