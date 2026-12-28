import React, { useEffect } from "react";

export default function DeleteAccount() {
  useEffect(() => {
    document.title = "Account & Data Deletion — Syvora";
  }, []);

  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 20px", lineHeight: "1.7", color: "#111827" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "16px" }}>
        Account &amp; Data Deletion — Syvora
      </h1>
      <p style={{ marginBottom: "24px", color: "#374151" }}>
        At Syvora, you have full control over your personal data and can request the deletion of your account at any time.
      </p>

      <h2 style={{ fontSize: "1.35rem", fontWeight: "600", marginTop: "28px", marginBottom: "12px" }}>
        How to Delete Your Account
      </h2>

      <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginTop: "16px", marginBottom: "8px" }}>
        Option 1: Directly inside the Syvora App
      </h3>
      <ol style={{ paddingLeft: "22px", marginBottom: "20px" }}>
        <li>Open the Syvora app and sign in.</li>
        <li>Go to <strong>Profile &gt; Settings &gt; Delete Account</strong>.</li>
        <li>Confirm your request to permanently delete your account.</li>
      </ol>

      <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginTop: "16px", marginBottom: "8px" }}>
        Option 2: Without the App (via Email)
      </h3>
      <p style={{ marginBottom: "8px" }}>
        If you have uninstalled the Syvora app or cannot access your account:
      </p>
      <ol style={{ paddingLeft: "22px", marginBottom: "24px" }}>
        <li>
          Send an email to{" "}
          <a
            href="mailto:support@syvora.in?subject=Delete%20My%20Account"
            style={{ color: "#2563EB", textDecoration: "underline" }}
          >
            support@syvora.in
          </a>{" "}
          from your registered email address.
        </li>
        <li>
          Use the subject line: <strong>&quot;Delete My Account&quot;</strong>.
        </li>
        <li>
          Our team will verify your identity and process the deletion within <strong>7 business days</strong>.
        </li>
      </ol>

      <h2 style={{ fontSize: "1.35rem", fontWeight: "600", marginTop: "28px", marginBottom: "12px" }}>
        What Data Gets Deleted vs. Retained
      </h2>
      <ul style={{ paddingLeft: "22px", marginBottom: "24px" }}>
        <li style={{ marginBottom: "10px" }}>
          <strong>Permanently Deleted:</strong> Your user profile (name, email, phone number), saved shipping addresses, Smart Fit measurements, wishlist, Event Planner entries, and Weekly Capsule preferences.
        </li>
        <li>
          <strong>Retained (Legal Compliance):</strong> Completed order histories, payment references, and GST invoices are retained solely as required under Indian tax and accounting laws, after which they are securely purged.
        </li>
      </ul>

      <p style={{ fontSize: "0.95rem", color: "#4B5563", marginTop: "32px" }}>
        Need help? Contact us at{" "}
        <a
          href="mailto:support@syvora.in"
          style={{ color: "#2563EB", textDecoration: "underline" }}
        >
          support@syvora.in
        </a>
        .
      </p>
    </main>
  );
}