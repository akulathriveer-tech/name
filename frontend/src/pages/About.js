import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-black py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#121214] border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <h1 className="text-4xl sm:text-5xl font-medium mb-6 tracking-tight">About MyGaadiNumber</h1>
          <div className="prose prose-invert max-w-none">
            <div className="space-y-6 text-[#A1A1A6] leading-relaxed">
              <p className="text-lg">
                MyGaadiNumber is an innovative emergency blood group information platform designed to save lives by connecting vehicle owners with their critical health information. In emergency situations, every second counts, and having immediate access to blood group information can make the difference between life and death.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Our Mission</h2>
              <p>
                Our mission is to create a comprehensive database that links vehicle registration numbers with their owners' blood group information, making it instantly accessible to emergency responders, hospitals, and concerned citizens during critical situations. We believe that technology can bridge the gap between emergency and assistance, and MyGaadiNumber is our contribution to building a safer, more responsive community.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">How It Works</h2>
              <p>
                The platform operates on a simple yet powerful principle: Users register their personal details, including their blood group, and associate this information with their vehicle registration numbers. In case of an emergency, any authenticated user can search for a vehicle number and instantly access the owner's blood group information along with family members' details.
              </p>
              <p>
                This system is particularly valuable in traffic accidents, medical emergencies on the road, or situations where the victim is unable to communicate their blood type. By simply knowing the vehicle number, emergency responders can quickly determine the blood group needed, potentially saving precious time in arranging blood transfusions.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Key Features</h2>
              <p>
                Our platform offers a comprehensive set of features designed to make emergency information access as smooth as possible:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Vehicle-Based Search:</strong> Quick emergency search using vehicle registration numbers</li>
                <li><strong>Family Information:</strong> Store blood group details for up to 3 family members who might travel with you</li>
                <li><strong>Multi-Vehicle Support:</strong> Register up to 3 vehicles under one account</li>
                <li><strong>Lifetime Subscription:</strong> One-time payment of just ₹150 for lifetime access</li>
                <li><strong>Referral System:</strong> Earn ₹50 for every friend you refer, while they get ₹25 discount</li>
                <li><strong>Wallet System:</strong> Accumulate referral earnings and withdraw when you reach ₹100</li>
                <li><strong>Privacy Protected:</strong> Information only accessible to registered and authenticated users</li>
                <li><strong>Editable Profiles:</strong> Update your information anytime without additional charges</li>
              </ul>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Why MyGaadiNumber?</h2>
              <p>
                In India, road traffic accidents are one of the leading causes of death and injury. According to government statistics, thousands of lives are lost every year in road accidents, and many of these deaths could be prevented with timely medical intervention. One of the critical factors in emergency medical response is knowing the patient's blood group.
              </p>
              <p>
                Traditional methods of carrying blood group information, such as ID cards or medical bracelets, are often forgotten or lost. However, vehicle registration numbers are always present at the accident scene. MyGaadiNumber leverages this constant presence to provide a reliable, always-available source of critical medical information.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Community Impact</h2>
              <p>
                By joining MyGaadiNumber, you're not just protecting yourself and your family; you're contributing to a larger ecosystem of mutual aid and community safety. Every registered user becomes a potential lifesaver, as their information might be crucial in helping fellow citizens during emergencies.
              </p>
              <p>
                The platform also serves as a social responsibility initiative, encouraging people to be prepared for emergencies and to think about the welfare of others. The referral system is designed not just as a reward mechanism but as a way to spread awareness and increase the database, making the entire system more effective.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Security and Privacy</h2>
              <p>
                We understand that sharing personal medical information requires trust. That's why we've implemented robust security measures to protect your data. Only authenticated users who have registered on the platform can search for information, preventing unauthorized access and misuse.
              </p>
              <p>
                When you register, you explicitly consent to sharing your blood group information in emergency situations. This consent-based model ensures that you're in control of your data while still allowing it to be used for its intended life-saving purpose.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Affordable and Accessible</h2>
              <p>
                We've kept the subscription cost minimal at just ₹150 for lifetime access. This one-time payment ensures that the platform remains accessible to everyone, regardless of their economic background. There are no hidden charges, no renewal fees, and you can modify your information as many times as needed without any additional cost.
              </p>
              <p>
                The referral discount system makes it even more affordable, and our wallet feature allows active community members to earn back their subscription cost and more by spreading awareness about the platform.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Future Vision</h2>
              <p>
                As we grow, we envision expanding our services to include integration with emergency response systems, hospitals, and ambulance services. We're working towards building partnerships with traffic police and emergency medical services to make MyGaadiNumber a standard tool in emergency response protocols.
              </p>
              <p>
                We also plan to introduce additional features such as emergency contact notifications, medical history storage, and allergy information, creating a comprehensive emergency medical information system built around the simple, always-present vehicle registration number.
              </p>

              <h2 className="text-2xl font-medium text-white mt-8 mb-4">Join Us Today</h2>
              <p>
                Every journey begins with a single step, and every life saved begins with someone caring enough to be prepared. By registering with MyGaadiNumber, you're taking that step. You're choosing to be part of a community that looks out for each other, that values life, and that understands the importance of being prepared.
              </p>
              <p>
                Register today, share your referral code with friends and family, and help us build a network that can truly make a difference. Together, we can create a safer tomorrow, one vehicle registration at a time.
              </p>

              <p className="text-white font-medium mt-8">
                MyGaadiNumber - Because Every Second Counts, Every Life Matters.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;