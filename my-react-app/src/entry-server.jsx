// Used only while building: turns each page into plain HTML for crawlers that don't run JavaScript
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes.jsx'

export { generalFaq } from './data/faq'

export const render = (url) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
