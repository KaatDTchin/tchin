import { useEffect, useRef } from 'react'

/**
 * CursorLamp — A radial light that follows the cursor everywhere.
 *
 * Renders two fixed-position elements:
 *   1. A large soft glow (#cursor-lamp)
 *   2. A tiny bright dot (#cursor-dot)
 *
 * Uses requestAnimationFrame for smooth 60fps tracking.
 */
export default function CursorLamp() {
    const lampRef = useRef(null)
    const dotRef = useRef(null)

    useEffect(() => {
        let x = 0
        let y = 0
        let lampX = 0
        let lampY = 0

        const handleMouseMove = (e) => {
            x = e.clientX
            y = e.clientY

            // Dot follows cursor instantly
            if (dotRef.current) {
                dotRef.current.style.left = `${x}px`
                dotRef.current.style.top = `${y}px`
            }
        }

        // Smooth lag on the lamp glow
        const animate = () => {
            lampX += (x - lampX) * 0.12
            lampY += (y - lampY) * 0.12

            if (lampRef.current) {
                lampRef.current.style.left = `${lampX}px`
                lampRef.current.style.top = `${lampY}px`
            }

            requestAnimationFrame(animate)
        }

        window.addEventListener('mousemove', handleMouseMove)
        const rafId = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            cancelAnimationFrame(rafId)
        }
    }, [])

    return (
        <>
            <div id="cursor-lamp" ref={lampRef} />
            <div id="cursor-dot" ref={dotRef} />
        </>
    )
}
