export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
              Terms of Service
            </h1>
            <p className="text-lg text-slate-600">
              Last updated: December 4, 2025
            </p>
          </div>

          {/* Terms Content */}
          <div className="space-y-8 text-slate-700">
            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="mb-4">
                By accessing and using Revealian, you accept and agree to be
                bound by the terms and provision of this agreement.
              </p>
              <p>
                If you do not agree to abide by the above, please do not use
                this service.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                2. Use License
              </h2>
              <p className="mb-4">
                Permission is granted to temporarily download one copy of the
                materials (information or software) on Revealian for personal,
                non-commercial transitory viewing only. This is the grant of a
                license, not a transfer of title, and under this license you may
                not:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Modifying or copying the materials</li>
                <li>
                  Using the materials for any commercial purpose or for any
                  public display
                </li>
                <li>
                  Attempting to decompile or reverse engineer any software
                  contained on Revealian
                </li>
                <li>
                  Removing any copyright or other proprietary notations from the
                  materials
                </li>
                <li>
                  Transferring the materials to another person or "mirroring"
                  the materials on any other server
                </li>
              </ul>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                3. Disclaimer
              </h2>
              <p className="mb-4">
                The materials on Revealian are provided on an 'as is' basis.
                Revealian makes no warranties, expressed or implied, and hereby
                disclaims and negates all other warranties including, without
                limitation, implied warranties or conditions of merchantability,
                fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                4. Limitations
              </h2>
              <p className="mb-4">
                In no event shall Revealian or its suppliers be liable for any
                damages (including, without limitation, damages for loss of data
                or profit, or due to business interruption) arising out of the
                use or inability to use the materials on Revealian, even if
                Revealian or an authorized representative has been notified
                orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                5. Accuracy of Materials
              </h2>
              <p className="mb-4">
                The materials appearing on Revealian could include technical,
                typographical, or photographic errors. Revealian does not
                warrant that any of the materials on the site are accurate,
                complete, or current. Revealian may make changes to the
                materials contained on this site at any time without notice.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                6. Links
              </h2>
              <p className="mb-4">
                Revealian has not reviewed all of the sites linked to its
                website and is not responsible for the contents of any such
                linked site. The inclusion of any link does not imply
                endorsement by Revealian of the site. Use of any such linked
                website is at the user's own risk.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                7. Modifications
              </h2>
              <p className="mb-4">
                Revealian may revise these terms of service for this website at
                any time without notice. By using this website, you are agreeing
                to be bound by the then current version of these terms of
                service.
              </p>
            </section>

            <section className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                8. Governing Law
              </h2>
              <p className="mb-4">
                These terms and conditions are governed by and construed in
                accordance with the laws of the jurisdiction in which Revealian
                operates, and you irrevocably submit to the exclusive
                jurisdiction of the courts in that location.
              </p>
            </section>

            <section className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">Questions?</h2>
              <p className="mb-6">
                If you have any questions about these Terms of Service, please
                contact us at support@revealian.com
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
