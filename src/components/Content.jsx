import { useEffect, useRef } from 'react'
import About from './About'
import Experience from './Experience'
import Projects from './Projects'

/**
 * Content — Right column (60%)
 *
 * Wraps the three scrollable sections (About, Experience, Projects)
 * and applies an IntersectionObserver-based reveal animation
 * that fades + slides each section up as you scroll.
 */
export default function Content() {
    const contentRef = useRef(null)

    useEffect(() => {
        const sections = contentRef.current?.querySelectorAll('.section')
        if (!sections) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('section--visible')
                    }
                })
            },
            { threshold: 0.15 }
        )

        sections.forEach((s) => observer.observe(s))
        return () => observer.disconnect()
    }, [])

    return (
        <div className="content" ref={contentRef}>
            <About />
            <Experience />
            <Projects />
        </div>
    )
}
