const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.deleteAccountByUid = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "You must be signed in to delete your account."
    );
  }

  const uid = context.auth.uid;
  console.log("Deleting user:", uid);

  try {
    // Optional Firestore cleanup
    try {
      const db = admin.firestore();
      await db.collection("users").doc(uid).delete();
    } catch (err) {
      console.log("Skipping Firestore delete:", err.message);
    }

    // Delete Auth user
    await admin.auth().deleteUser(uid);

    return { success: true };
  } catch (error) {
    console.error("Delete error:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to delete account"
    );
  }
});
