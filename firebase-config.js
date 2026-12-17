// Fill this with the Web app config from the NEW Firebase project
// created under c.roger.wu@gmail.com (Firebase Console → Project settings
// → Your apps → Web app). Until then the site runs in local demo mode.
// This config is public by design; Firestore rules guard the data.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
