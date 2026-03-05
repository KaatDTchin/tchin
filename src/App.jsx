import React from 'react'
import CursorLamp from './components/CursorLamp'
import Sidebar from './components/Sidebar'
import Content from './components/Content'

/**
 * App — Root layout
 *
 * Structure:
 *   ┌─────────────────────────────┐
 *   │  CursorLamp (fixed overlay) │
 *   │  ┌──────────┬──────────────┐│
 *   │  │ Sidebar  │   Content    ││
 *   │  │  (40%)   │    (60%)     ││
 *   │  └──────────┴──────────────┘│
 *   └─────────────────────────────┘
 */
export default function App() {
    return (
        <>
            <CursorLamp />
            <main className="main-container">
                <Sidebar />
                <Content />
            </main>
        </>
    )
}
