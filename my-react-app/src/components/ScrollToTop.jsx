import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router keeps the previous scroll position on navigation — open each page at the top,
// or at the element named after # in the link
function ScrollToTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        // Read here rather than watched, so links within a page keep their own smooth scroll
        const target = document.getElementById(window.location.hash.slice(1))
        if (target) target.scrollIntoView({ behavior: 'instant' })
        else window.scrollTo(0, 0)
    }, [pathname])

    return null
}

export default ScrollToTop
