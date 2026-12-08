import { SectionHeading } from "@/components/SectionHeading";
import { WorkInfo } from "@/components/WorkInfo";
import type { Job, ResumeProp } from "@/types/resume";
import { getSpacingStyle, getWorkSpacingSlots } from "@/lib/resumeLayout";

export function WorkExperience({ resume, jobs = resume.jobs }: ResumeProp & { jobs?: Job[] }) {
    return (
        <section
            className="resume-section flex min-h-0 w-full flex-col gap-y-3 print:gap-y-1"
            style={getSpacingStyle(getWorkSpacingSlots(jobs))}
        >
            <SectionHeading title={resume.sectionTitles.workExperience} />
            <div className="work-list w-full space-y-8 print:space-y-0">
                {jobs.map((job, index) => (
                    <WorkInfo job={job} key={`${job.company}-${job.start}-${index}`} />
                ))}
            </div>
        </section>
    );
}
