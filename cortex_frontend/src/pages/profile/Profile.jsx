import useAuth from "../../hooks/useAuth"
import FrostyGlass from "../../components/FrostyGlass"
import { useEffect, useState } from "react"

import useAxiosPrivate from "../../hooks/useAxiosPrivate"

const Profile = () => {
  const { auth } = useAuth()
  const axiosPrivate = useAxiosPrivate()
  const user = auth?.user || {}

  const [details, setDetails] = useState({});
  const [errMsg, setErrMsg] = useState();

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axiosPrivate.get("/userdetails/get/");
        setDetails(response.data?.response_data || {});
      } catch (error) {
        setErrMsg(error.response.data?.message)
      }
    }
    fetch()
  }, [])


  return (
    <FrostyGlass className="mt-25 unselectable">
      <div className="w-full py-12 px-6 flex justify-center">
        <div className="w-full max-w-6xl grid grid-cols-1 gap-6">

          {errMsg && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm md:text-base">
               {errMsg}
            </div>
          )}

          {/* Header */}
          <header className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full">
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-zinc-300" />
              <div>
                <div className="text-2xl font-semibold">
                  {user.first_name} {user.last_name}
                </div>
                <div className="text-zinc-600 text-sm mt-1">{user.email}</div>
                <button className="mt-4 bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm">
                  Edit Profile
                </button>
              </div>
            </div>
          </header>

          {/* Main */}
          <main className="space-y-6 w-full">
            <section className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-3">About</h3>
              <p className="text-zinc-600 min-h-30">
                {details?.about || "Add a short introduction about yourself here."}
              </p>
            </section>

            <div className="grid grid-cols-1 gap-6">

              {/* education section */}
              <section className="bg-white/60 min-h-40 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <h4 className="text-lg font-semibold mb-2">Education</h4>
                {
                  details?.education
                    ? <div className="ml-2">
                      <h5 className="text-lg font-semibold ">{details.education.course}</h5>
                      <p className="text-zinc-600">
                        {details.education.branch} {details.education.start_year}-{details.education.start_year}
                      </p>
                    </div>
                    : <p className="text-zinc-600 text-sm"> "No education added yet." </p>
                }
              </section>

              {/* skills section */}
              <section className="bg-white/60 min-h-40 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <h4 className="text-lg font-semibold mb-2">Skills</h4>

                {
                  details?.skills?.length > 0
                    ? details.skills.map((skill, index) => (
                      <span key={index} className="inline-block bg-zinc-200 text-zinc-800 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                        {skill}
                      </span>
                    ))
                    : <p className="text-zinc-600 text-sm"> "No skills added yet." </p>
                }

              </section>

              {/* Projects section */}
              <section className="bg-white/60 min-h-40 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <h4 className="text-lg font-semibold mb-2">Projects</h4>
                {
                  details?.projects?.length > 0
                    ? details.projects.map((project, index) => (
                      <div key={index} className="mb-4">

                        <section className="ml-2 flex gap-1">

                          <h5 className="font-bold">
                            {index + 1}.
                          </h5>

                          <div>
                            <h5 className="text-md font-semibold">{project.project_title}</h5>
                            <p className="text-zinc-600 text-sm">{project.project_description}</p>
                          </div>
                        </section>
                      </div>
                    ))
                    : <p className="text-zinc-600 text-sm">Add your projects here.</p>
                }
              </section>

              {/* Experience section */}
              <section className="bg-white/60 min-h-40 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <h4 className="text-lg font-semibold mb-2">Experience</h4>
                {
                  details?.experience
                    ? <p>{details?.experience}</p>
                    : <p className="text-zinc-600 text-sm" >Add your experience here.</p>
                }

              </section>

            </div>
          </main>

        </div>
      </div>
    </FrostyGlass>
  )
}

export default Profile
