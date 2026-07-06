import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import MainLayout from "./layouts/main_layout/MainLayout";
import InterviewLayout from "./layouts/interview_layout/InterviewLayout";
import LoginRegisterLayout from "./layouts/login_register_layout/loginRegisterLayout";
import PresistLogin from "./layouts/Presist_login/PresistLogin";
import RequireAuth from "./layouts/require_auth/RequireAuth";

import Home from "./pages/home/Home";
import Profile from "./pages/profile/Profile";
import Interview from "./pages/interview/Interview";
import HowItWork from "./pages/how_it_work/HowItWork";
import AboutUS from "./pages/about_us/AboutUS";
import History from "./pages/history/History";
import Instructions from "./pages/instructions/Instructions";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import InterviewHome from "./pages/interview_home/InterviewHome";
import InterviewReport from "./pages/interview_report/InterviewReport";
import NotFound from "./pages/not_found/NotFound";
import { AuthProvider } from "./context/AuthProvider";

const router = createBrowserRouter([
  {
    element: <PresistLogin />, // try to login
    children: [
      {
        path: "auth",
        element: <LoginRegisterLayout />,
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> },
          {
            index: true,
            path: "*",
            element: <NotFound />
          }
        ],

      },
      {
        path: "/",
        element: <MainLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: "howitwork", element: <HowItWork /> },
          { path: "aboutus", element: <AboutUS /> },
          {
            element: <RequireAuth />,
            children: [
              // protected routes can be added here
              { path: "profile", element: <Profile /> },
              { path: "history", element: <History /> },
            ]
          },
          {
            path: "*",
            element: <NotFound />
          }
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          // protected routes can be added here
          {
            path: "interview",
            element: <InterviewLayout />,
            children: [
              { index: true, element: <InterviewHome /> },
              { path: "instructions", element: <Instructions /> },
              { path: ":id", element: <Interview /> },
              { path: "report/:id", element: <InterviewReport /> }
            ]
          },
          {
            path: "*",
            element: <NotFound />
          }
        ]
      },
      {
        path: "*",
        element: <NotFound />
      }
    ]
  },

]);

function App() {
  return (
    < >
      <AuthProvider>


        {/* gradient bg */}
        <div className='w-full h-full fixed top-0 z-[-1] -bg-linear-10 to-[#85c4ff] via-white from-[#72bbff]'></div>

        <RouterProvider router={router} />


      </AuthProvider>
    </>
  )
}

export default App
