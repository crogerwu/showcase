// Cloud mode: Google sign-in + invite-code shared space + Firestore sync.
// Inert until firebase-config.js is filled in (site then runs local demo).
import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

if (isFirebaseConfigured) {
  window.__cloudMode = true;
  const status = (msg) => {
    const el = document.getElementById("cloudStatus");
    if (el) el.textContent = msg;
  };
  const [appMod, authMod, fsMod] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js")
  ]);
  const app = appMod.initializeApp(firebaseConfig);
  const auth = authMod.getAuth(app);
  const db = fsMod.getFirestore(app);
  let spaceId = null;
  let unsub = null;

  // Public showcase for every visitor: published items only.
  try {
    const snap = await fsMod.getDocs(fsMod.collection(db, "publicItems"));
    const pub = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (pub.length && window.__setItems) window.__setItems(pub);
  } catch (e) { /* showcase stays with local demo items */ }

  function subscribeItems() {
    if (unsub) unsub();
    unsub = fsMod.onSnapshot(
      fsMod.collection(db, "spaces", spaceId, "items"),
      (snap) => window.__setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }

  async function enterSpace(user) {
    const profileRef = fsMod.doc(db, "users", user.uid);
    const profile = await fsMod.getDoc(profileRef);
    if (profile.exists() && profile.data().spaceId) {
      spaceId = profile.data().spaceId;
    } else {
      const invite = document.getElementById("inviteCode").value.trim();
      if (invite) {
        spaceId = invite;
        await fsMod.updateDoc(fsMod.doc(db, "spaces", spaceId), {
          members: fsMod.arrayUnion(user.uid)
        });
      } else {
        const ref = fsMod.doc(fsMod.collection(db, "spaces"));
        spaceId = ref.id;
        await fsMod.setDoc(ref, {
          members: [user.uid],
          createdBy: user.uid,
          createdAt: fsMod.serverTimestamp()
        });
      }
      await fsMod.setDoc(profileRef, { spaceId, email: user.email || "" });
    }
    status("Invite code / 邀請碼 / Einladungscode: " + spaceId);
    if (window.__unlockWorkspace) window.__unlockWorkspace();
    subscribeItems();
  }

  window.cloudLogin = async () => {
    try {
      const cred = await authMod.signInWithPopup(auth, new authMod.GoogleAuthProvider());
      await enterSpace(cred.user);
    } catch (e) {
      status("Sign-in failed: " + (e.code || e.message));
    }
  };

  window.cloudSave = async (data) => {
    if (!spaceId) return;
    await fsMod.setDoc(fsMod.doc(db, "spaces", spaceId, "items", data.id), {
      ...data, spaceId, updatedAt: fsMod.serverTimestamp()
    });
    const pubRef = fsMod.doc(db, "publicItems", data.id);
    if (data.status === "published") {
      const { notes, floor, ...pub } = data;  // notes + negotiation floor never go public
      await fsMod.setDoc(pubRef, { ...pub, spaceId });
    } else {
      await fsMod.deleteDoc(pubRef).catch(() => {});
    }
  };

  window.cloudDelete = async (id) => {
    if (!spaceId) return;
    await fsMod.deleteDoc(fsMod.doc(db, "spaces", spaceId, "items", id));
    await fsMod.deleteDoc(fsMod.doc(db, "publicItems", id)).catch(() => {});
  };

  authMod.onAuthStateChanged(auth, async (user) => {
    if (user && !spaceId) {
      const profile = await fsMod.getDoc(fsMod.doc(db, "users", user.uid));
      if (profile.exists() && profile.data().spaceId) await enterSpace(user);
    }
  });
}
