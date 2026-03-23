import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBBEwQGe-UjC5qKIOHflRkonl0tUKjKXlg",
  authDomain: "matematica-divertida-1cd71.firebaseapp.com",
  databaseURL: "https://matematica-divertida-1cd71-default-rtdb.firebaseio.com",
  projectId: "matematica-divertida-1cd71",
  storageBucket: "matematica-divertida-1cd71.firebasestorage.app",
  messagingSenderId: "637349192455",
  appId: "1:637349192455:web:a39812606d926f1800dba2"
};

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;

if (typeof window !== 'undefined') {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };