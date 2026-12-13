import PickYourFont from "./pages/case-studies/PickYourFont";
import PneumoniaDetection from './pages/case-studies/PneumoniaDetection'
import Montra from './pages/case-studies/Montra'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MasalaMind from './pages/case-studies/MasalaMind'

function PendingCaseStudy({ projectName }) {
  return (
    <main className="pending-case-study">
      <h1>{projectName}</h1>
      <p>This case study is currently being built.</p>
      <a href="/#work">← BACK TO SELECTED WORK</a>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/work/masalamind"
        element={<MasalaMind />}
      />

      <Route
  path="/work/montra"
  element={<Montra />}
/>

      <Route
  path="/work/pneumonia-detection"
  element={<PneumoniaDetection />}
/>

      <Route
  path="/work/pick-your-font"
  element={<PickYourFont />}
/>

    </Routes>
  )
}

export default App
