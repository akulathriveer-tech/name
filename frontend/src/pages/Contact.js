import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className="min-h-screen bg-black py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#121214] border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <h1 className="text-4xl sm:text-5xl font-medium mb-6 tracking-tight">Contact Us</h1>
          <div className="prose prose-invert max-w-none">
            <div className="space-y-6 text-[#A1A1A6] leading-relaxed">
              <p className="text-lg">
                We're here to help! Whether you have questions about our services, need assistance with your account, want to report an issue, or have feedback to share, we're always ready to listen and assist you.
              </p>

              <div className="bg-[#0A0A0B] p-8 rounded-xl border border-white/10 my-8">
                <h2 className="text-2xl font-medium text-white mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2">Phone Support</h3>
                    <p className="text-[#FF3B30] text-xl font-medium">+91 9014556536</p>
                    <p className="text-sm text-[#86868B] mt-1">Available Monday to Saturday, 9:00 AM - 6:00 PM IST</p>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <h3 className="text-lg font-medium text-white mb-2">Business Address</h3>
                    <p className="text-white">
                      <strong>MyGaadiNumber</strong><br />
                      Door No. 302, Chaimina Enclave<br />
                      AS Raju Nagar, Kukatpally<br />
                      Hyderabad, Telangana - 500072<br />
                      India
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">What Can We Help You With?</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg font-medium text-white mb-3">Account Support</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm">
                    <li>Registration assistance</li>
                    <li>Login issues</li>
                    <li>Password recovery</li>
                    <li>Profile update help</li>
                    <li>Account deletion requests</li>
                  </ul>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg font-medium text-white mb-3">Payment & Billing</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm">
                    <li>Payment gateway queries</li>
                    <li>Transaction issues</li>
                    <li>Referral code problems</li>
                    <li>Wallet withdrawal requests</li>
                    <li>Payment receipt requests</li>
                  </ul>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg font-medium text-white mb-3">Technical Issues</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm">
                    <li>Website not loading</li>
                    <li>Search functionality problems</li>
                    <li>Photo upload issues</li>
                    <li>Browser compatibility</li>
                    <li>Mobile access problems</li>
                  </ul>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg font-medium text-white mb-3">Reports & Complaints</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm">
                    <li>Spam reports</li>
                    <li>Abuse or misuse</li>
                    <li>False information reports</li>
                    <li>Privacy concerns</li>
                    <li>Security issues</li>
                  </ul>
                </div>
              </div>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Cancellation Queries</h2>
              <p>
                If you wish to cancel your subscription or have questions about our no-refund policy, please contact us at <strong className="text-white">+91 9014556536</strong>. While we maintain a strict no-refund policy after registration completion (as outlined in our Terms & Conditions), we're happy to discuss your concerns and explore available options.
              </p>
              <p>
                Please note:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Refunds are not provided after registration and payment completion</li>
                <li>You can modify your profile information anytime without additional charges</li>
                <li>Account cancellation requests will result in data deletion within 30 days</li>
                <li>For detailed information, please review our Terms & Conditions</li>
              </ul>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Business & Partnership Inquiries</h2>
              <p>
                We're open to collaborations with:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Emergency medical services and ambulance providers</li>
                <li>Hospitals and blood banks</li>
                <li>Traffic police and road safety organizations</li>
                <li>Insurance companies</li>
                <li>Vehicle registration authorities</li>
                <li>Corporate fleet management companies</li>
              </ul>
              <p>
                For business partnerships and collaboration opportunities, please contact us at <strong className="text-white">+91 9014556536</strong> with your proposal details.
              </p>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Feedback & Suggestions</h2>
              <p>
                Your feedback helps us improve! We welcome suggestions for new features, user experience improvements, and any ideas that can make MyGaadiNumber more effective in serving the community. Share your thoughts with us, and we'll carefully consider each suggestion.
              </p>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Response Time</h2>
              <p>
                We strive to respond to all queries within:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Emergency Issues:</strong> Within 2-4 hours during business hours</li>
                <li><strong>General Queries:</strong> Within 24 hours</li>
                <li><strong>Technical Support:</strong> Within 24-48 hours</li>
                <li><strong>Withdrawal Requests:</strong> Processed within 24-48 hours</li>
              </ul>
              <p>
                Please note that response times may be longer during weekends and public holidays.
              </p>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Before You Contact Us</h2>
              <p>
                To help us serve you better, please:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Have your account username or registered email ready</li>
                <li>Describe your issue or question in detail</li>
                <li>Include any relevant screenshots if reporting a technical issue</li>
                <li>Mention any error messages you've received</li>
                <li>Provide your UPI ID if requesting a withdrawal</li>
              </ul>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Frequently Asked Questions</h2>
              
              <div className="space-y-4">
                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-2">How do I update my blood group information?</h4>
                  <p className="text-sm">
                    Log in to your dashboard, click "Edit Profile," update your blood group, and save changes. There's no additional charge for profile updates.
                  </p>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-2">I forgot my password. What should I do?</h4>
                  <p className="text-sm">
                    Contact us at +91 9014556536 with your registered email or username, and we'll help you reset your password.
                  </p>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-2">How do I withdraw my referral earnings?</h4>
                  <p className="text-sm">
                    Once your wallet balance reaches ₹100 or more, go to your dashboard, click "Request Withdrawal," enter your UPI ID, and submit. You'll receive payment within 24-48 hours.
                  </p>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-2">Can I register multiple vehicles?</h4>
                  <p className="text-sm">
                    Yes! You can register up to 3 vehicles under one account. The first vehicle is mandatory, and vehicles 2 and 3 are optional.
                  </p>
                </div>

                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-2">What if I find incorrect information during an emergency search?</h4>
                  <p className="text-sm">
                    Always verify blood group information with medical professionals before any medical procedure. If you find deliberately false information, please report it to us immediately. Remember, MyGaadiNumber is not responsible for user-provided information accuracy.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Company Information</h2>
              <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                <p className="text-white">
                  <strong>Business Name:</strong> MyGaadiNumber<br />
                  <strong>Registration Address:</strong> Door No. 302, Chaimina Enclave, AS Raju Nagar, Kukatpally, Hyderabad, Telangana - 500072, India<br />
                  <strong>Contact Number:</strong> +91 9014556536<br />
                  <strong>Business Type:</strong> Emergency Blood Group Information Platform<br />
                  <strong>Service Area:</strong> India
                </p>
              </div>

              <div className="bg-[#FF9F0A]/10 border border-[#FF9F0A]/20 rounded-lg p-6 mt-8">
                <h3 className="text-[#FF9F0A] font-medium mb-2">Important Disclaimer</h3>
                <p className="text-[#FF9F0A] text-sm">
                  MyGaadiNumber provides a platform for storing and accessing blood group information. We are not responsible if someone is unaware of our website and fails to access information during an emergency. We are also not responsible for false or inaccurate information provided by users. Always verify medical information with qualified healthcare professionals.
                </p>
              </div>

              <h2 className="text-2xl font-medium text-white mt-12 mb-4">Stay Connected</h2>
              <p>
                We're committed to building a safer community through technology. Your trust and participation make MyGaadiNumber possible. Whether you need help, have questions, or want to share feedback, we're just a phone call away.
              </p>

              <div className="text-center mt-12 p-8 bg-[#0A0A0B] rounded-xl border border-white/10">
                <p className="text-2xl font-medium text-white mb-2">Ready to reach out?</p>
                <p className="text-[#FF3B30] text-3xl font-medium mb-4">+91 9014556536</p>
                <p className="text-sm text-[#86868B]">
                  We're here to help you make the most of MyGaadiNumber
                </p>
              </div>

              <p className="text-center text-sm text-[#86868B] mt-8">
                Thank you for being part of the MyGaadiNumber community. Together, we're making roads safer, one vehicle at a time.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;