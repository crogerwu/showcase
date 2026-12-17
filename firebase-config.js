// Firebase Web app config for project showcase-d37b9 (c.roger.wu@gmail.com).
// Public by design; Firestore rules guard the data.
export const firebaseConfig = {
  apiKey: "AIzaSyCrpjF8mFlvv2xFZPoA_WTrie7b-0NFeGA",
  authDomain: "showcase-d37b9.firebaseapp.com",
  projectId: "showcase-d37b9",
  storageBucket: "showcase-d37b9.firebasestorage.app",
  messagingSenderId: "81784845707",
  appId: "1:81784845707:web:3631a677d1649c60f32b8e"
};
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
