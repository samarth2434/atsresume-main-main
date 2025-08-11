import React, { useState, createContext, useContext } from "react";
import Language from "../components/form/Language";
import Meta from "../components/meta/Meta";
import FormCP from "../components/form/FormCP";
import LoadUnload from "../components/form/LoadUnload";
import Preview from "../components/preview/Preview";
import DefaultResumeData from "../components/utility/DefaultResumeData";
import SocialMedia from "../components/form/SocialMedia";
import WorkExperience from "../components/form/WorkExperience";
import Skill from "../components/form/Skill";
import PersonalInformation from "../components/form/PersonalInformation";
import Summary from "../components/form/Summary";
import Projects from "../components/form/Projects";
import Education from "../components/form/Education";
import dynamic from "next/dynamic";
import Certification from "../components/form/certification";

const ResumeContext = createContext(DefaultResumeData);
const Print = dynamic(() => import("../components/utility/WinPrint"), { ssr: false });

export default function Builder(props) {
  const [resumeData, setResumeData] = useState(DefaultResumeData);
  const [formClose, setFormClose] = useState(false);

  const handleProfilePicture = (e) => {
    const file = e.target.files[0];
    if (file instanceof Blob) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setResumeData({ ...resumeData, profilePicture: event.target.result });
      };
      reader.readAsDataURL(file);
    } else {
      console.error("Invalid file type");
    }
  };

  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ResumeContext.Provider value={{ resumeData, setResumeData, handleProfilePicture, handleChange }}>
        <Meta title="ATSResume | Get hired with an ATS-optimized resume" description="Create an ATS-friendly resume with ease." />

        {/* Navbar */}
        <nav className="bg-fuchsia-600 text-white p-4 shadow-md flex justify-between items-center exclude-print">
          <h1 className="text-2xl font-bold">ATS Resume Builder</h1>
          <div>
            <button className="bg-white text-fuchsia-600 px-4 py-2 rounded-lg shadow-md mr-4">Home</button>
            <button className="bg-white text-fuchsia-600 px-4 py-2 rounded-lg shadow-md mr-4">About</button>
            <button className="bg-white text-fuchsia-600 px-4 py-2 rounded-lg shadow-md exclude-print">Download Resume</button>
          </div>
        </nav>

        <div className="flex flex-col md:flex-row justify-evenly max-w-7xl mx-auto h-screen p-4">
          {!formClose && (
            <form className="p-6 bg-fuchsia-600 shadow-2xl md:max-w-[40%] h-screen overflow-y-scroll rounded-lg exclude-print">
              <LoadUnload className="exclude-print" />
              <PersonalInformation />
              <SocialMedia />
              <Summary />
              <Education />
              <WorkExperience />
              <Projects />
              {resumeData.skills.map((skill, index) => (
                <Skill title={skill.title} key={index} />
              ))}
              <Language />
              <Certification />
            </form>
          )}
          <Preview />
        </div>

        <FormCP formClose={formClose} setFormClose={setFormClose} className="exclude-print" />
        <Print />
      </ResumeContext.Provider>
    </>
  );
}

export { ResumeContext };
