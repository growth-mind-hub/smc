import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import Footer from "@/Components/Footer/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Singapore Maxi Cabs",
  description:
    "Read the Singapore Maxi Cabs privacy policy regarding personal data collection, booking information, payment security, and PDPA compliance in Singapore.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen flex flex-col w-full bg-white selection:bg-[#C6A45A] selection:text-[#071E3B]">
      <Navbar />

      <section className="w-full bg-[#071E3B] text-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col gap-3">
          <span className="text-xs sm:text-sm font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white font-manrope leading-tight">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl font-manrope">
            Singapore Maxi Cabs is committed to protecting your personal data in accordance with Singapore&apos;s Personal Data Protection Act (PDPA).
          </p>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto w-full px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-8 text-[#475467] font-manrope text-sm sm:text-base leading-relaxed">
        <p>
          This Privacy Policy governs the manner in which SINGAPORE MAXICABS collects, uses, maintains and discloses information collected from users (each, a &quot;User&quot;) of the{" "}
          <span className="font-semibold text-[#071E3B]">https://www.singaporemaxicabs.com.sg</span>{" "}
          website (&quot;Site&quot;). This privacy policy applies to the Site and all products and services offered by SINGAPORE MAXICABS (Reg No. 53374808M).
        </p>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">1. Personal Identification Information</h2>
          <p>
            We may collect personal identification information from Users in a variety of ways, including, but not limited to, when Users visit our website, place a booking, fill out an online booking form or enquiry form, and in connection with other activities, services, features or resources we make available on our Site. Users may be asked for, as appropriate, name, email address, mailing address, and phone number. Users may, however, visit our Site anonymously. We will collect personal identification information from Users only if they voluntarily submit such information to us. Users can always refuse to supply personally identification information, except that it may prevent them from engaging in certain Site related activities.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">2. Non-Personal Identification Information</h2>
          <p>
            We may collect non-personal identification information about Users whenever they interact with our Site. Non-personal identification information may include the browser name, the type of computer and technical information about Users&apos; means of connection to our Site, such as the operating system and the Internet service providers utilized and other similar information.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">3. Web Browser Cookies</h2>
          <p>
            Our Site may use &quot;cookies&quot; to enhance User experience. A User&apos;s web browser places cookies on their hard drive for record-keeping purposes and sometimes to track information about them. Users may choose to set their web browser to refuse cookies, or to alert you when cookies are being sent. If they do so, note that some parts of the Site may not function properly.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">4. How We Use Collected Information</h2>
          <p className="font-semibold text-[#071E3B]">
            SINGAPORE MAXICABS may collect and use Users&apos; personal information for the following purposes:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              <span className="font-semibold text-[#071E3B]">To improve customer service:</span> Information you provide helps us respond to your customer service requests and support needs more efficiently.
            </li>
            <li>
              <span className="font-semibold text-[#071E3B]">To send periodic emails:</span> We may use the email address to send Users information and updates pertaining to their booking or order.
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">5. How We Protect Your Information</h2>
          <p>
            We adopt appropriate data collection, storage and processing practices and security measures to protect against unauthorized access, alteration, disclosure or destruction of your personal information, username, password, transaction information and data stored on our Site.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">6. Sharing Your Personal Information</h2>
          <p>
            We do not sell, trade, or rent Users&apos; personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates and advertisers for the purposes outlined above.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">7. Changes to This Privacy Policy</h2>
          <p>
            SINGAPORE MAXICABS has the discretion to update this privacy policy at any time. When we do, we will post a notification on the main page of our Site. We encourage Users to frequently check this page for any changes to stay informed about how we are helping to protect the personal information we collect. You acknowledge and agree that it is your responsibility to review this privacy policy periodically and become aware of modifications.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">8. Your Acceptance of These Terms</h2>
          <p>
            By using this Site, you signify your acceptance of this policy. If you do not agree to this policy, please do not use our Site. Your continued use of the Site following the posting of changes to this policy will be deemed your acceptance of those changes.
          </p>
        </div>

        <div className="flex flex-col gap-2 p-5 sm:p-6 rounded-2xl bg-[#F9F8F5] border border-[#E9ECEF]">
          <h2 className="text-xl font-bold text-[#071E3B]">9. Contacting Us</h2>
          <p>
            If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at:
          </p>
          <div className="mt-2 flex flex-col gap-1 text-sm text-[#071E3B]">
            <p className="font-bold">SINGAPORE MAXICABS (Registration Number: 53374808M)</p>
            <p>Address: 2 Fowlie Rd, #01-17 Sycamore Tree, Singapore 428505</p>
            <p>
              Phone number:{" "}
              <a href="tel:+6588006006" className="text-[#C6A45A] font-semibold hover:underline">
                +65 8800 6006
              </a>
            </p>
            <p>
              Email address:{" "}
              <a href="mailto:booking@singaporemaxicabs.com.sg" className="text-[#C6A45A] font-semibold underline">
                booking@singaporemaxicabs.com.sg
              </a>
            </p>
            <p>Operation Hours: Monday – Sunday, 0000hrs – 2359hrs</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

