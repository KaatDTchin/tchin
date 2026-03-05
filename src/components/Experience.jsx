/**
 * Experience — Timeline section
 *
 * ✏️  Edit the EXPERIENCES array to add / remove entries.
 *     Each entry needs: date, role, company, description.
 */

const EXPERIENCES = [
    {
        date: 'Jan 2026 — May 2026',
        role: 'Software Engineer',
        company: 'Djezzy.',
        description:
            'Applied Artificial Intelligence techniques to analyze 5G network alarms for Djezzy, identifying correlations between alarms and improving root cause detection accuracy',
    },
    {
        date: 'Sep 2025 - Present',
        role: 'Full-Stack Developement mentor',
        company: 'University of Boumerdes.',
        description:
            'Mentored junior and senior students in full-stack web development, covering React, Node.js, and modern web architecture principles',
    },
    {
        date: 'Sep 2021 — May 2026',
        role: 'Student',
        company: 'University of boumerdes',
        description:
            'Studied computer science the specialized in software engineering getting a masters in the field',
    },
]

export default function Experience() {
    return (
        <section className="section" id="experience">
            <h2 className="section__heading">Experience</h2>

            <div className="timeline">
                {EXPERIENCES.map((exp, i) => (
                    <div className="timeline-item" key={i}>
                        <span className="timeline-item__date">{exp.date}</span>
                        <h3 className="timeline-item__role">{exp.role}</h3>
                        <p className="timeline-item__company">{exp.company}</p>
                        <p className="timeline-item__desc">{exp.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
