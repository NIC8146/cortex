import { useNavigate } from "react-router";

import FrostyGlass from "../../components/FrostyGlass";
import interview from '../../assets/interview.png';
import candidate from '../../assets/candidate.png';
import WaveThreads from "../../components/WaveThreads"
import DenseThreads from "../../components/DenseThreads";

const Home = () => {
  const navigate = useNavigate()

  return (
    <>
      {/* behind card secton */}
      <div className='w-[80%] h-10 bg-blue-500 absolute top-155 sm:top-130 z-[-1] left-1/2 -translate-x-1/2'></div>


      <FrostyGlass className="mt-20 px-4 md:px-8">
        <div className="hidden sm:block absolute top-15 w-[98%] h-full">
          <DenseThreads />
        </div>
        <div className="absolute top-180 w-[96%] h z-[-1] hidden sm:block">

          <WaveThreads />
        </div>


        <div className="max-w-300 mx-auto space-y-5 sm:space-y-10 pb-10">


          {/* HERO SECTION */}
          <section className="flex flex-col lg:flex-row items-center justify-between gap-10 py-16 sm:py-30 border-b-2 border-blue-200">

            {/* LEFT */}
            <div className="max-w-4xl text-center lg:text-left">

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 leading-tight">
                Build confidence before <br />
                the <span className="text-blue-700 md:text-5xl lg:text-6xl">Interview</span> even begins
              </h1>

              <p className="text-sm md:text-md text-zinc-500 mt-6">
                No pressure. No waiting. Just smart interview practice with instant feedback.
              </p>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mt-8">

                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-md font-semibold shadow-md" onClick={() => { navigate("/interview") }}>
                  Start Your First Interview
                </button>

              </div>

            </div>


            {/* RIGHT */}
            <div className="rounded-3xl flex items-center justify-center shadow-xl backdrop-blur-2xl max-w-lg  md:max-w-1xl">
              <img src={candidate} alt="candidate" className="w-full h-auto" />
            </div>

          </section>



          {/* FEATURES SECTION */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-blue-50 rounded-2xl p-6 border-t-4 border-blue-600 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-zinc-700 mb-3">
                Practice That Improves You
              </h3>
              <p className="text-zinc-500 text-sm">
                Every question is designed to stretch your thinking and sharpen how you respond.
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6 border-t-4 border-blue-600 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-zinc-700 mb-3">
                Feedback You Can Act On
              </h3>
              <p className="text-zinc-500 text-sm">
                Know exactly what worked and what didn’t after every session.
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6 border-t-4 border-blue-600 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-zinc-700 mb-3">
                Built for Your Career Path
              </h3>
              <p className="text-zinc-500 text-sm">
                Your role and experience shape the questions you get.
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6 border-t-4 border-blue-600 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-zinc-700 mb-3">
                24x7 availablity
              </h3>
              <p className="text-zinc-500 text-sm">
                The more you practice, the more natural interviews start to feel.
              </p>
            </div>

          </section>



          {/* TIMELINE SECTION */}
          <section className="bg-white rounded-3xl shadow-lg py-16 px-6 md:px-10">

            <div className="text-center max-w-3xl mx-auto mb-14">

              <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 mb-4">
                Your Interview Confidence Grows With Every Step
              </h2>

              <p className="text-md text-zinc-500">
                Practice real questions, receive feedback, and improve continuously.
              </p>

            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

              {/* STEP */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shadow">
                  1
                </div>
                <div className="mt-5 bg-blue-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-md text-zinc-800">Choose Role</h3>
                  <p className="text-sm text-zinc-500 mt-2">
                    Select the job role you want to prepare for.
                  </p>
                </div>
              </div>

              {/* STEP */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shadow">
                  2
                </div>
                <div className="mt-5 bg-blue-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-md text-zinc-800">Start Interview</h3>
                  <p className="text-sm text-zinc-500 mt-2">
                    Answer realistic interview questions.
                  </p>
                </div>
              </div>

              {/* STEP */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shadow">
                  3
                </div>
                <div className="mt-5 bg-blue-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-md text-zinc-800">Get Feedback</h3>
                  <p className="text-sm text-zinc-500 mt-2">
                    Receive detailed feedback on your answers.
                  </p>
                </div>
              </div>

              {/* STEP */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-lg shadow">
                  4
                </div>
                <div className="mt-5 bg-green-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-md text-zinc-800">Improve</h3>
                  <p className="text-sm text-zinc-500 mt-2">
                    Practice again with higher confidence.
                  </p>
                </div>
              </div>

            </div>

          </section>

          {/* VIDEO SECTION */}
          <section className="bg-white rounded-3xl shadow-md py-12 px-6 md:px-10 flex flex-col lg:flex-row items-center gap-10">

            {/* VIDEO */}
            <div className="w-full lg:w-1/2 border border-blue-300 p-2 rounded-xl">
              <img src={interview} alt="Interview demo" className="rounded-lg w-full" />
            </div>

            {/* TEXT */}
            <div className="max-w-xl text-center lg:text-left">

              <h2 className="text-2xl md:text-3xl font-semibold text-zinc-800">
                Interview Practice That Feels Real
              </h2>

              <p className="text-md text-zinc-500 leading-relaxed">
                Experience interview practice that feels real. Respond to questions and think
                on your feet. Understand your strengths and weak areas and improve with every session.
              </p>

            </div>

          </section>


        </div>
      </FrostyGlass >
    </>
  );
};

export default Home;
