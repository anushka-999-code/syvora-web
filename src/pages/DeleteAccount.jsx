import React from 'react';

export default function DeleteAccount() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 font-sans text-slate-800 leading-relaxed">

      <h1 className="text-3xl font-bold text-slate-900 border-b pb-4 mb-2">
        Account &amp; Data Deletion — Syvora
      </h1>
      <p className="text-xs text-slate-500 mb-8">
        At Syvora, you have full control over your personal data and can request the deletion of your account at any time.
      </p>

      <div className="space-y-8 text-sm text-slate-700">

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">How to Delete Your Account</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                Option 1: Directly inside the Syvora App
              </h3>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>Open the Syvora app and sign in.</li>
                <li>Go to Profile &gt; Settings &gt; Delete Account.</li>
                <li>Confirm your request to permanently delete your account.</li>
              </ol>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                Option 2: Without the App (via Email)
              </h3>
              <p className="mb-1.5">
                If you have uninstalled the Syvora app or cannot access your account:
              </p>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>Send an email to support@syvora.in from your registered email address.</li>
                <li>Use the subject line: &quot;Delete My Account&quot;.</li>
                <li>Our team will verify your identity and process the deletion within 7 business days.</li>
              </ol>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">
            What Data Gets Deleted vs. Retained
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Permanently Deleted:</strong> Your user profile (name, email, phone number), saved shipping addresses, Smart Fit measurements, wishlist, Event Planner entries, and Weekly Capsule preferences.
            </li>
            <li>
              <strong>Retained (Legal Compliance):</strong> Completed order histories, payment references, and GST invoices are retained solely as required under Indian tax and accounting laws, after which they are securely purged.
            </li>
          </ul>
        </section>

      </div>
    </div>
  );
}