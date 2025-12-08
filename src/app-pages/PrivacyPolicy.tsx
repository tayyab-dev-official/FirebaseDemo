export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
              Privacy Policy
            </h1>
            <p className="text-lg text-slate-600">
              Last updated: December 4, 2025
            </p>
          </div>

          {/* Privacy Content */}
          <div className="space-y-8 text-slate-700">
            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                1. Introduction
              </h2>
              <p className="mb-4">
                Revealian ("we," "us," or "our") operates the Revealian website
                and mobile application. This page informs you of our policies
                regarding the collection, use, and disclosure of personal data
                when you use our service and the choices you have associated
                with that data.
              </p>
              <p>
                We use your data to provide and improve our service. By using
                Revealian, you agree to the collection and use of information in
                accordance with this policy.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                2. Information Collection and Use
              </h2>
              <p className="mb-4">
                We collect several different types of information for various
                purposes:
              </p>

              <h3 className="font-semibold text-slate-900 mb-3">
                Personal Data:
              </h3>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Address, State, Province, ZIP/Postal code, City</li>
                <li>Cookies and Usage Data</li>
              </ul>

              <h3 className="font-semibold text-slate-900 mb-3">Usage Data:</h3>
              <p>
                We may also collect information on how the service is accessed
                and used ("Usage Data"). This may include information such as
                your computer's Internet Protocol address, browser type, browser
                version, the pages you visit, the time and date of your visit,
                and other diagnostic data.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                3. Use of Data
              </h2>
              <p className="mb-4">
                Revealian uses the collected data for various purposes:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>To provide and maintain our service</li>
                <li>To notify you about changes to our service</li>
                <li>
                  To allow you to participate in interactive features of our
                  service when you choose to do so
                </li>
                <li>To provide customer support</li>
                <li>
                  To gather analysis or valuable information so that we can
                  improve our service
                </li>
                <li>To monitor the usage of our service</li>
                <li>To detect, prevent and address technical issues</li>
              </ul>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                4. Security of Data
              </h2>
              <p className="mb-4">
                The security of your data is important to us but remember that
                no method of transmission over the Internet or method of
                electronic storage is 100% secure. While we strive to use
                commercially acceptable means to protect your personal data, we
                cannot guarantee its absolute security.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                5. Changes to This Privacy Policy
              </h2>
              <p className="mb-4">
                We may update our Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the "Last updated" date at the top of
                this Privacy Policy.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                6. Contact Us
              </h2>
              <p className="mb-4">
                If you have any questions about this Privacy Policy, please
                contact us:
              </p>
              <ul className="space-y-2">
                <li>
                  <strong>By email:</strong> privacy@revealian.com
                </li>
                <li>
                  <strong>By phone:</strong> +1 (555) 123-4567
                </li>
                <li>
                  <strong>By mail:</strong> Revealian HQ, City, Country
                </li>
              </ul>
            </section>

            <section className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">Your Privacy Matters</h2>
              <p>
                We are committed to protecting your privacy and ensuring you
                have a positive experience on our platform.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
