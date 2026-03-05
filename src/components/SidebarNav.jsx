/**
 * SidebarNav — Minimal animated navigation
 *
 * Three links: About · Experience · Projects
 * On click, scrolls the corresponding section into view.
 * Active link has an underline that animates from center outward.
 *
 * Props:
 *   active   — currently active section id
 *   onChange — callback when a link is clicked
 */

const LINKS = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
]

export default function SidebarNav({ active, onChange }) {
    const handleClick = (id) => {
        onChange(id)
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav className="sidebar-nav">
            {LINKS.map((link) => (
                <button
                    key={link.id}
                    className={`sidebar-nav__link${active === link.id ? ' sidebar-nav__link--active' : ''}`}
                    onClick={() => handleClick(link.id)}
                    type="button"
                >
                    {link.label}
                </button>
            ))}
        </nav>
    )
}
