import ProjectCard from './ProjectCard'

/**
 * Projects — Grid of project cards
 *
 * ✏️  Edit the PROJECTS array to add/remove projects.
 *     - image   : path to the thumbnail (goes in /public)
 *     - video   : path to a short clip (goes in /public) — shown on hover
 *     - title   : project name
 *     - desc    : one-liner description
 *     - tags    : array of technologies / languages
 */

const PROJECTS = [
    {
        image: '/project1.jpg',
        video: '/project1.mp4',
        title: 'AI-Driven SQL Query Optimizer',
        desc: 'Developed a machine learning model to predict SQL query execution time based on query structure and database metrics.',
        tags: ['Python', 'Machine Learning', 'Reinforcement Learning', 'SQL'],
    },
    {
        image: '/DjezzyProject.png',
        video: '/project1.mp4',
        title: 'AI-Driven 5G alarms supervisor',
        desc: ' Applied Artificial Intelligence techniques to analyze 5G network alarms for Djezzy, identifying correlations between alarms and improving root cause detection accuracy.',
        tags: ['Python', 'Machine Learning', 'Reinforcement Learning', 'SQL'],
    },
    {
        image: '/asaSchool.png',
        video: '/project2.mp4',
        title: 'Online Exam Simulator Platform',
        desc: 'Built a full-stack online examination platform enabling students to take timed assessments with automated grading and result tracking.',
        tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    },
    {
        image: '/TICTACTOE.png',
        video: '/project3.mp4',
        title: 'Tic Tac Toe game',
        desc: 'Tic Tac Toe game built with Java It is built with JavaBeans , RMI , Sockets to be an interactive desktop app',
        tags: ['JAVA', 'JAVA SWING', 'WEB SOCKETS', 'RMI'],
    },
    {
        image: '/schoolManagement.png',
        video: '/project3.mp4',
        title: 'Thesis of students reviewer',
        desc: 'A simple desktop app built with java, sql where the professors supervise the thesis of students .',
        tags: ['JAVA', 'JAVA SWING', 'SQL', 'PHP'],
    },
]

export default function Projects() {
    return (
        <section className="section" id="projects">
            <h2 className="section__heading">Projects</h2>

            {PROJECTS.map((project, i) => (
                <ProjectCard key={i} {...project} />
            ))}
        </section>
    )
}
