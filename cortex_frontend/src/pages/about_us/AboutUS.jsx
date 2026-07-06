import { useNavigate } from "react-router";
import { Brain } from 'lucide-react';

import FrostyGlass from "../../components/FrostyGlass";

const AboutUS = () => {
  const navigate = useNavigate();
  return (
    <FrostyGlass className="mt-20">

      {/* HERO SECTION */}
      <section className="py-20 text-center px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-3xl">
        <h1 className="text-5xl font-bold mb-4">
          Empower Your Confidence
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Practice smarter, perform better, and walk into every interview prepared.
        </p>
        <button
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100"
          onClick={() => navigate("/interview/")}
        >
          Get Started
        </button>
      </section>

      {/* ABOUT OUR PLATFORM */}
      <section className="py-10 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-10 text-gray-800">About Our Platform</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Our platform is designed to revolutionize interview preparation by providing a personalized, AI-driven experience. Here's what makes us unique:
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-md text-center">


              <h3 className="text-xl font-semibold mb-2">AI-Powered Interviews</h3>
              <p className="text-gray-600">
                Experience intelligent interviews tailored to your job role, with real-time feedback and analysis.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-md text-center">


              <h3 className="text-xl font-semibold mb-2">Detailed Feedback</h3>
              <p className="text-gray-600">
                Get actionable insights on your performance, highlighting strengths and areas for improvement.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-md text-center">

              <h3 className="text-xl font-semibold mb-2">Personalized Practice</h3>
              <p className="text-gray-600">
                Practice interviews that adapt dynamically to your responses, creating a realistic environment.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl shadow-md text-center">

              <h3 className="text-xl font-semibold mb-2">Resume Enhancement</h3>
              <p className="text-gray-600">
                Optimize your resume with AI-powered suggestions tailored to your skills and job roles.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-2xl shadow-md text-center">

              <h3 className="text-xl font-semibold mb-2">Performance Analytics</h3>
              <p className="text-gray-600">
                Track your progress over time with detailed analytics and reports.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-2xl shadow-md text-center">

              <h3 className="text-xl font-semibold mb-2">Accessible Anywhere</h3>
              <p className="text-gray-600">
                Prepare for interviews anytime, anywhere, with our fully responsive platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-10 bg-gray-50 px-6">
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
            <p className="text-gray-600">
              To help candidates build real confidence by practicing interviews
              in a structured, stress-free environment that mirrors real-world scenarios.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
            <p className="text-gray-600">
              To make interview preparation accessible, personalized, and effective
              for everyone, everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-blue-600 text-white px-6 rounded-b-3xl">
        <h2 className="text-3xl font-bold mb-4">
          Start Your Journey Today
        </h2>
        <p className="mb-6 text-blue-100">
          Build confidence and ace your next interview.
        </p>
        <button
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100"
          onClick={() => navigate("/interview/")}
        >
          Get Started
        </button>
      </section>
    </FrostyGlass>
  );
};

export default AboutUS;