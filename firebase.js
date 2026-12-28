import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
sendEmailVerification,
signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
getFirestore,
doc,
setDoc,
getDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyBLdFGt-FVWIfZhTB-xrePx_qoy48fAt5U",
authDomain: "cipher-and-tifeh.firebaseapp.com",
projectId: "cipher-and-tifeh",
storageBucket: "cipher-and-tifeh.firebasestorage.app",
messagingSenderId: "409953877273",
appId: "1:409953877273:web:367eda7af0045f332b9988"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
sendEmailVerification,
signOut,
doc,
setDoc,
getDoc
};
