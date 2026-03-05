import { useRef } from 'react'

/**
 * ProjectCard — Individual project with image→video hover
 *
 * On hover over the media area the static image fades out
 * and a looping video clip fades in (autoplays, muted).
 *
 * Props:
 *   image — path to thumbnail image
 *   video — path to short video clip
 *   title — project title
 *   desc  — short description
 *   tags  — array of technology strings
 */
export default function ProjectCard({ image, video, title, desc, tags }) {
    const videoRef = useRef(null)

    const handleMouseEnter = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0
            videoRef.current.play().catch(() => { })
        }
    }

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause()
        }
    }

    return (
        <div className="project-card">
            <div
                className="project-card__media"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <img className="project-card__img" src={image} alt={title} />
                <video
                    className="project-card__video"
                    ref={videoRef}
                    src={video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                />
            </div>

            <div className="project-card__info">
                <h3 className="project-card__title">{title}</h3>
                <p className="project-card__desc">{desc}</p>
                <div className="project-card__tags">
                    {tags.map((tag) => (
                        <span className="tag" key={tag}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}
