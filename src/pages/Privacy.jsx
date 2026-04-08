import React from "react";
import { ShieldCheck } from "lucide-react";

const Privacy = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative py-32 text-white overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/12188471/pexels-photo-12188471.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-5 rounded-xl border border-white/30 backdrop-blur-sm">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Privacy Policy
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-red-100 leading-relaxed">
            We are committed to protecting your personal information and
            maintaining transparency about how your data is collected, used,
            and securely safeguarded.
          </p>
        </div>
      </section>

      {/* ================= CONTENT SECTION ================= */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-12">

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Consent Policy – Hiregency Staffing Solutions
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Hiregency Staffing Solutions ensures transparency in how we collect,
              store, and process your information. By engaging with our services,
              you consent to receive communications related to job opportunities,
              updates, and support services.
            </p>

            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Brand Name Messaging & Marketing</li>
              <li>Messaging Frequency Updates</li>
              <li>Data Rates & Charges may apply</li>
              <li>Opt-out instructions (Reply STOP anytime)</li>
              <li>Customer Support assistance</li>
            </ul>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              What Information Do We Gather?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We collect information from forms on our website such as contact
              details, employment history, and communication preferences. This
              information helps us provide better staffing services and relevant
              opportunities.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Information Security
            </h2>

            <p className="text-gray-700 mb-4">
              We are committed to protecting your data using advanced encryption
              technologies and secure infrastructure.
            </p>

            <ul className="grid md:grid-cols-2 gap-4 text-gray-600">
              <li>✔ SSL Encrypted Connections</li>
              <li>✔ Secure Data Storage</li>
              <li>✔ Access Control Systems</li>
              <li>✔ Protection from Unauthorized Access</li>
            </ul>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Disclosure of Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We understand the importance of your privacy. We do not sell,
              trade, or rent your personal information. Data may only be shared
              when required by law or for compliance purposes.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              User Consent
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing or using our website, you agree to the terms outlined
              in this Privacy Policy and consent to the collection and use of
              your information accordingly.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Cookies
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our website uses cookies to enhance your browsing experience,
              analyze traffic, and improve services. You can control cookies
              through your browser settings.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Changes to the Privacy Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Any changes or updates to the terms of our Privacy Policy will be
              posted on the website. By using this site, you acknowledge approval
              of this Privacy Policy to all intents and purposes at the time of use.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any concerns about this Privacy Policy or about the use
              of your information, please contact us. We will make all possible
              efforts to address your concerns.
            </p>
          </div>

        </div>
      </section>
    </>
  );
};

export default Privacy;