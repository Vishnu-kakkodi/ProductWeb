import React, { useEffect, useState } from "react";
import {
    getAuth,
    isSignInWithEmailLink,
    sendSignInLinkToEmail,
    signInWithEmailLink,
    onAuthStateChanged,
    deleteUser,
} from "firebase/auth";
import { getFirestore, doc, deleteDoc } from "firebase/firestore";
import { app } from "./firebaseConfig";
import Swal from "sweetalert2";
import "./DeletePage.css";

const DeletePage = () => {
    const auth = getAuth(app);
    const db = getFirestore(app);

    const [email, setEmail] = useState("");
    const [msg, setMsg] = useState("");
    const [user, setUser] = useState(null);
    const [deleteMsg, setDeleteMsg] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLinkFlow, setIsLinkFlow] = useState(false);   // 👈 only true when opened from email link

    const actionCodeSettings = {
        url: `${window.location.origin}/`,
        handleCodeInApp: true,
    };

    const sendLink = async () => {
        if (!email) {
            setMsg("Enter a valid email address.");
            return;
        }

        try {
            setIsSending(true);
            setMsg("Sending verification link...");
            await sendSignInLinkToEmail(auth, email.trim(), actionCodeSettings);
            localStorage.setItem("deleteEmail", email.trim());
            setMsg("Verification link sent. Please check your email inbox.");
        } catch (err) {
            console.error("sendLink error:", err);
            setMsg(`Failed to send link: ${err.code || "unknown error"}`);
        } finally {
            setIsSending(false);
        }
    };

    // Handle return from email link
    useEffect(() => {
        const handleEmailLink = async () => {
            if (!isSignInWithEmailLink(auth, window.location.href)) return;

            // 👇 mark that this visit came from the secure email link
            setIsLinkFlow(true);

            let savedEmail = localStorage.getItem("deleteEmail");

            if (!savedEmail) {
                const result = await Swal.fire({
                    title: "Confirm your email",
                    text: "Enter the email address you used to request deletion.",
                    input: "email",
                    inputPlaceholder: "your@email.com",
                    confirmButtonText: "Confirm",
                    showCancelButton: true,
                    cancelButtonText: "Cancel",
                    allowOutsideClick: false,
                    inputValidator: (value) => {
                        if (!value) return "Email is required.";
                        return null;
                    },
                });

                if (!result.value) {
                    setMsg("Email is required to complete sign-in.");
                    return;
                }

                savedEmail = result.value.trim();
            }

            try {
                setMsg("Signing you in...");
                await signInWithEmailLink(auth, savedEmail, window.location.href);
                console.log("SIGNED IN VIA EMAIL LINK");
                console.log("User UID:", auth.currentUser?.uid);
                console.log("User Email:", auth.currentUser?.email);
                localStorage.removeItem("deleteEmail");
                setMsg("");
            } catch (err) {
                console.error("signIn error:", err);
                setMsg(`Invalid or expired link: ${err.code}`);
            }
        };

        handleEmailLink();
    }, [auth]);

    // Listen to auth state
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => {
            setUser(u);
        });
        return unsub;
    }, [auth]);

    const deleteAccount = async () => {
        const currentUser = auth.currentUser;

        if (!currentUser) {
            setDeleteMsg("No user is signed in.");
            return;
        }

        // Extra safety: only allow deletion if we came via email link
        if (!isLinkFlow) {
            setDeleteMsg("Deletion is only allowed from the secure email link.");
            return;
        }

        const confirm = await Swal.fire({
            title: "Delete account?",
            text: "This action is permanent and cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "da-swal-confirm",
                cancelButton: "da-swal-cancel",
            },
            buttonsStyling: false,
        });

        if (!confirm.isConfirmed) return;

        try {
            setIsDeleting(true);
            setDeleteMsg("Deleting your account...");

            // 1) Delete Firestore user document (optional)
            try {
                await deleteDoc(doc(db, "users", currentUser.uid));
            } catch (firestoreError) {
                console.log(
                    "Skipping Firestore delete or user doc missing:",
                    firestoreError.message
                );
            }

            // 2) Delete Auth user
            await deleteUser(currentUser);

            setDeleteMsg(
                "Your account has been deleted successfully. You can close this page."
            );

            await Swal.fire({
                icon: "success",
                title: "Account deleted",
                text: "Your account has been deleted successfully.",
                customClass: {
                    confirmButton: "da-swal-confirm",
                },
                buttonsStyling: false,
            });
        } catch (e) {
            console.error("delete user error:", e);
            let text =
                e.code === "auth/requires-recent-login"
                    ? "Your session has expired. Please open the email link again and retry."
                    : e.message || e.code || "Failed to delete account.";

            setDeleteMsg(text);

            await Swal.fire({
                icon: "error",
                title: "Deletion failed",
                text,
                customClass: {
                    confirmButton: "da-swal-confirm",
                },
                buttonsStyling: false,
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="da-root">
            <div className="da-card">
                <div className="da-header">
                    <div className="da-icon-wrap">
                        <span className="da-icon">🗑️</span>
                    </div>
                    <h1 className="da-title">Delete your account</h1>
                    <p className="da-subtitle">
                        You can permanently delete your account and associated data. This
                        cannot be undone.
                    </p>
                </div>

                {/* STEP 1 – ONLY when user is not signed in AND not from email link */}
                {!user && !isLinkFlow && (
                    <div className="da-section">
                        <h2 className="da-section-title">Step 1 — Verify your email</h2>
                        <p className="da-text">
                            Enter the email linked to your mobile app account. We’ll send a
                            secure verification link to confirm it’s really you.
                        </p>

                        <div className="da-field-group">
                            <label className="da-label">Email address</label>
                            <input
                                type="email"
                                className="da-input"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <button
                            className="da-button da-button-primary"
                            onClick={sendLink}
                            disabled={isSending}
                        >
                            {isSending ? "Sending link..." : "Send verification link"}
                        </button>

                        {msg && <p className="da-status">{msg}</p>}

                        <div className="da-hint">
                            <strong>Note:</strong> This delete page is only accessible from
                            the secure link sent to your email.
                        </div>
                    </div>
                )}

                {/* STEP 2 – ONLY when visit came from email link AND user is signed in */}
                {user && isLinkFlow && (
                    <div className="da-section">
                        <h2 className="da-section-title">Confirm deletion</h2>
                        <div className="da-summary">
                            <p className="da-summary-label">Signed in as</p>
                            <p className="da-summary-value">{user.email}</p>
                        </div>

                        <ul className="da-list">
                            <li>Your account login will be removed.</li>
                            <li>Profile data stored in the app may be deleted.</li>
                            <li>This action cannot be undone.</li>
                        </ul>

                        <button
                            className="da-button da-button-danger"
                            onClick={deleteAccount}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Deleting..." : "Delete my account"}
                        </button>

                        {deleteMsg && (
                            <p className="da-status da-status-warning">{deleteMsg}</p>
                        )}
                    </div>
                )}

                <div className="da-footer">
                    <p>
                        Need help? Contact{" "}
                        <a href="mailto:support@example.com" className="da-link">
                            support@example.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DeletePage;
