export const mockFirebaseAuth = {
  currentUser: null,
  signInWithEmailAndPassword: async (email, password) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (email === "demo@example.com" && password === "password123") {
      const user = { uid: "123", email, displayName: "Demo User" };
      mockFirebaseAuth.currentUser = user;
      return { user };
    }
    throw new Error("Invalid credentials");
  },
  createUserWithEmailAndPassword: async (email, password) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const user = { uid: "456", email, displayName: email.split("@")[0] };
    mockFirebaseAuth.currentUser = user;
    return { user };
  },
  signInWithPopup: async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const user = {
      uid: "789",
      email: "google@user.com",
      displayName: "Google User",
    };
    mockFirebaseAuth.currentUser = user;
    return { user };
  },
  signOut: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    mockFirebaseAuth.currentUser = null;
  },
  onAuthStateChanged: (callback) => {
    if (mockFirebaseAuth.currentUser) {
      callback(mockFirebaseAuth.currentUser);
    } else {
      callback(null);
    }
    return () => {};
  },
};
