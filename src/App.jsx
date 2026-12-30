import PickYourFont from "./pages/case-studies/PickYourFont";
import PneumoniaDetection from './pages/case-studies/PneumoniaDetection'
import Montra from './pages/case-studies/Montra'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MasalaMind from './pages/case-studies/MasalaMind'
import Camviaa from './pages/case-studies/Camviaa'
import CampusBite from './pages/case-studies/CampusBite'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/masalamind" element={<MasalaMind />} />
      <Route path="/work/montra" element={<Montra />} />
      <Route path="/work/camviaa" element={<Camviaa />} />
      <Route path="/work/campus-bite" element={<CampusBite />} />
      <Route path="/work/pneumonia-detection" element={<PneumoniaDetection />} />
      <Route path="/work/pick-your-font" element={<PickYourFont />} />
    </Routes>
  )
}
export default App
