import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SettingsProvider } from './lib/settings'
import Layout from './components/Layout'
import Home from './pages/Home'
import LessonPage from './pages/LessonPage'

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  )
}
