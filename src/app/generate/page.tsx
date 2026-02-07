"use client";
export const dynamic = "force-dynamic";
import { CertificateForm } from '@/components/forms/CertificateForm';
import { CertificatePreview } from '@/components/certificate/CertificatePreview';
import { ClientProviders } from '@/components/providers/ClientProviders';
import { Navbar } from '@/components/Navbar';
export default function GeneratePage() {
  return (
    <ClientProviders>
      <div className="w-full bg-white min-h-screen">
        <Navbar />
        
        {/* Page Title */}
        <header className="bg-linear-to-br from-blue-50 via-white to-purple-50 border-b border-gray-200 py-4 sm:py-6 lg:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-xl sm:text-2xl lg:text-4xl font-black text-gray-900 text-center">Create Professional Certificate</h1>
            <p className="text-center text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">Customize your certificate and download as PDF or PNG</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-7xl px-3 py-4 sm:px-4 sm:py-6 lg:px-8 lg:py-10">
          <div className="mb-3 sm:mb-4 text-center">
            <p className="text-xs text-gray-600 px-2">Customize your certificate with recipient details, colors, and save it as PDF or PNG</p>
          </div>

          <div className="grid gap-3 sm:gap-4 lg:gap-6 lg:grid-cols-2">
            {/* Form Section */}
            <div className="w-full">
              <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4 lg:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-sm sm:text-base lg:text-xl font-bold text-gray-900 mb-1">Certificate Builder</h2>
                <p className="text-xs text-gray-600 mb-2 sm:mb-3">Fill in the information to customize your certificate design</p>
                <CertificateForm />
              </div>
            </div>

            {/* Preview Section */}
            <div className="w-full">
              <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4 lg:p-6 shadow-sm hover:shadow-md transition-shadow lg:sticky lg:top-20">
                <h2 className="text-sm sm:text-base lg:text-xl font-bold text-gray-900 mb-1">Live Preview</h2>
                <p className="text-xs text-gray-600 mb-2 sm:mb-3">See your certificate in real-time as you make changes</p>
                <CertificatePreview />
              </div>
            </div>
          </div>
        </main>
      </div>
    </ClientProviders>
  );
}
