import { HashRouter, Route, Routes } from 'react-router'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home'
import Career from './pages/Career'
import Works from './pages/Works'
import WorkDetail from './pages/WorkDetail'
import NotFound from './pages/NotFound'
import DiamondPreview from './pages/dev/DiamondPreview'
import BadgePreview from './pages/dev/BadgePreview'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="career" element={<Career />} />
          <Route path="works" element={<Works />} />
          <Route path="works/:projectId" element={<WorkDetail />} />
          {import.meta.env.DEV && (
            <>
              <Route path="_components/diamond" element={<DiamondPreview />} />
              <Route path="_components/badge" element={<BadgePreview />} />
            </>
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
