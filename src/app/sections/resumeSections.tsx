import type { ResumeProp } from "@/types/resume";
import { About } from "./about";
import { Education } from "./education";
import { GeneralInfo } from "./generalInfo";
import { Project } from "./project";
import { Skills } from "./skill";
import { WorkExperience } from "./workExperience";

interface ResumeSectionsProps extends ResumeProp {
    editorialPrint?: boolean;
    pageCount?: number;
    showProfilePhoto?: boolean;
}

export function ResumeSections({ resume, editorialPrint = false, pageCount, showProfilePhoto = true }: ResumeSectionsProps) {
    const splitExperience = editorialPrint && pageCount === 2 && resume.jobs.length > 1;
    const profile = (
        <>
            <GeneralInfo resume={resume} showProfilePhoto={showProfilePhoto} />
            <About resume={resume} />
        </>
    );
    const projects = resume.projects && <Project resume={resume} />;
    const supportingSections = (
        <>
            {editorialPrint ? projects : <Education resume={resume} />}
            {!splitExperience && <Skills resume={resume} />}
            {editorialPrint ? <Education resume={resume} /> : projects}
        </>
    );

    return (
        <main className={`resume-document container mx-auto mb-11 overflow-auto p-4 text-body print:mb-0 print:p-0 md:px-8 md:py-16${editorialPrint ? " resume-document--editorial" : ""}`}>
            <section
                className="resume-sheet mx-auto flex max-w-2xl flex-col gap-y-8 print:mx-0 print:max-w-none print:gap-y-3"
                data-page-count={pageCount}
            >
                {pageCount === 2 ? (
                    <>
                        <div className="resume-page">
                            {profile}
                            {splitExperience && <Skills resume={resume} />}
                            <WorkExperience resume={resume} jobs={splitExperience ? resume.jobs.slice(0, 1) : resume.jobs} />
                        </div>
                        <div className="resume-page">
                            {splitExperience && <WorkExperience resume={resume} jobs={resume.jobs.slice(1)} />}
                            {supportingSections}
                        </div>
                    </>
                ) : (
                    <>
                        {profile}
                        <WorkExperience resume={resume} />
                        {supportingSections}
                    </>
                )}
            </section>
        </main>
    );
}
