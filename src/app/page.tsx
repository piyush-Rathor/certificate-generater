import Link from "next/link";
import { Award, Zap, Users, FileDown, Lock, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="w-full bg-white">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8 sm:py-12 lg:py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                <div className="space-y-2 sm:space-y-3 lg:space-y-4">
                  <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black tracking-tight text-gray-900 leading-tight">
                    Professional Digital Certificates in Minutes
                  </h1>
                  <p className="text-sm sm:text-base lg:text-xl text-gray-600 leading-relaxed">
                  Create, customize, and download beautiful certificates instantly. Perfect for schools, colleges, companies, and events. No design skills required.
                </p>
              </div>
              
              <div className="flex flex-col gap-2 sm:gap-3">
                <Link
                  href="/generate"
                  className="w-full sm:w-auto inline-block rounded-lg bg-blue-600 px-4 sm:px-8 py-2.5 sm:py-4 text-xs sm:text-base lg:text-lg font-bold text-white shadow-lg hover:bg-blue-700 transition-all duration-200 hover:shadow-xl text-center"
                >
                  Create Free Certificate
                </Link>
                <a
                  href="#features"
                  className="w-full sm:w-auto inline-block rounded-lg border-2 border-gray-900 px-4 sm:px-8 py-2.5 sm:py-4 text-xs sm:text-base lg:text-lg font-bold text-gray-900 hover:bg-gray-50 transition-colors text-center"
                >
                  See How It Works
                </a>
              </div>
              
              <div className="flex flex-wrap gap-3 sm:gap-6 pt-1 sm:pt-2 lg:pt-4">
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">100%</div>
                  <div className="text-xs sm:text-sm text-gray-600">Free & No Sign-up</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">30+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Certificate Templates</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">&lt;1min</div>
                  <div className="text-xs sm:text-sm text-gray-600">Certificate Generation</div>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <Award className="w-40 h-40 text-blue-600 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-8 sm:py-12 lg:py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-10 lg:mb-16">
            <h2 className="text-xl sm:text-2xl lg:text-4xl font-black text-gray-900 mb-2 sm:mb-3 lg:mb-4">
              Why Choose Our Certificate Generator?
            </h2>
            <p className="text-xs sm:text-sm lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to create professional certificates that impress
            </p>
          </div>
          
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Instant Generation",
                desc: "Create certificates in seconds with our lightning-fast certificate maker"
              },
              {
                icon: FileDown,
                title: "PDF & Image Export",
                desc: "Download certificates as high-quality PDF or PNG files for printing or sharing"
              },
              {
                icon: Users,
                title: "Bulk Certificates",
                desc: "Generate certificates for multiple recipients at once - perfect for schools and events"
              },
              {
                icon: Lock,
                title: "100% Secure",
                desc: "Your data is encrypted and never stored. Complete privacy protection for your certificates"
              },
              {
                icon: Award,
                title: "Customizable Templates",
                desc: "Choose from 30+ beautiful templates or customize colors, text, and layout to match your brand"
              },
              {
                icon: Clock,
                title: "No Setup Required",
                desc: "Start creating certificates immediately - no registration, no subscription, completely free"
              }
            ].map((feature, idx) => (
              <div key={idx} className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow">
                <feature.icon className="w-10 sm:w-12 h-10 sm:h-12 text-blue-600 mb-3 sm:mb-4" />
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-gray-50 px-4 py-8 sm:py-12 lg:py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-10 lg:mb-16">
            <h2 className="text-xl sm:text-2xl lg:text-4xl font-black text-gray-900 mb-2 sm:mb-3 lg:mb-4">
              How to Create a Certificate in 3 Steps
            </h2>
            <p className="text-xs sm:text-sm lg:text-lg text-gray-600">Simple, fast, and completely free</p>
          </div>
          
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Choose Template",
                desc: "Select from our professional certificate templates for schools, companies, events, or awards"
              },
              {
                step: "2",
                title: "Customize Details",
                desc: "Add recipient name, achievement date, organization details, and customize colors to match your brand"
              },
              {
                step: "3",
                title: "Download Certificate",
                desc: "Export as PDF or image file instantly. Ready to print, email, or share digitally"
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <div className="flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-blue-600 text-white text-xl sm:text-2xl font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-1 sm:mb-2">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="px-4 py-8 sm:py-12 lg:py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl lg:text-4xl font-black text-gray-900 mb-6 sm:mb-8 lg:mb-12 text-center">
            Perfect For Every Need
          </h2>
          
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {[
              { title: "Schools & Colleges", items: ["Completion certificates", "Merit certificates", "Participation awards", "Degree certificates"] },
              { title: "Companies & Events", items: ["Employee recognition", "Training certificates", "Event participation", "Achievement awards"] },
              { title: "Online Courses", items: ["Course completion", "Skill certificates", "Instructor authentication", "Student achievements"] },
              { title: "Sports & Activities", items: ["Competition winners", "Participation medals", "Achievement records", "Sports awards"] }
            ].map((category, idx) => (
              <div key={idx} className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{category.title}</h3>
                <ul className="space-y-1 sm:space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm sm:text-base text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-8 sm:py-12 lg:py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-xl sm:text-2xl lg:text-4xl font-black text-white mb-3 sm:mb-4 lg:mb-6">
            Ready to Create Beautiful Certificates?
          </h2>
          <p className="text-xs sm:text-sm lg:text-lg text-blue-100 mb-4 sm:mb-6 lg:mb-8">
            Start now - its free, fast, and requires no sign-up or technical skills
          </p>
          <Link
            href="/generate"
            className="inline-block rounded-lg bg-white px-10 py-4 text-lg font-bold text-blue-600 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Create Your First Certificate
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-black text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              { q: "Is it really free?", a: "Yes! Certificate generator is completely free with no hidden charges or subscription required" },
              { q: "Can I customize the design?", a: "Absolutely! Choose from 30+ templates, customize colors, fonts, text, and layout to match your brand" },
              { q: "What formats can I download?", a: "Download certificates as high-quality PDF for printing or PNG images for digital sharing" },
              { q: "Do I need to sign up?", a: "No sign-up required! Create and download certificates immediately without registration" },
              { q: "Can I create bulk certificates?", a: "Yes! Our certificate generator supports batch creation for multiple recipients at once" },
              { q: "Is my data secure?", a: "Your data is encrypted and never stored on our servers, ensuring 100% privacy" }
            ].map((faq, idx) => (
              <div key={idx} className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-4 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Certificate Generator</h3>
              <p className="text-gray-400">Create professional digital certificates instantly</p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/generate" className="hover:text-white">Create Certificate</Link></li>
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#features" className="hover:text-white">Templates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Use Cases</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">For Schools</a></li>
                <li><a href="#" className="hover:text-white">For Companies</a></li>
                <li><a href="#" className="hover:text-white">For Events</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-gray-400">
              © 2026 Certificate Generator. Free certificate maker for schools, colleges, and companies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
