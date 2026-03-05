import { useState } from 'react'
import SidebarNav from './SidebarNav'
import Socials from './Socials'

/**
 * Sidebar — Left column (40%)
 *
 * Contains:
 *   - Name heading
 *   - Subtitle
 *   - Profile photo (circular, border 10px, radius 50%)
 *   - Navigation links (About / Experience / Projects)
 *   - Social icons row
 */
export default function Sidebar() {
    const [activeSection, setActiveSection] = useState('about')

    return (
        <aside className="sidebar">
            <h1 className="sidebar__name">Serim Akram</h1>
            <p className="sidebar__title">Software Engineer</p>

            <div className="sidebar__photo-wrap">
                <img
                    className="sidebar__photo"
                    src="/profile.jpg"
                    alt="Serim Akram — Software Engineer"
                />
            </div>

            <SidebarNav active={activeSection} onChange={setActiveSection} />
            <Socials />
        </aside>
    )
}
