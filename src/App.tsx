
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './lib/store'
import Layout from './components/Layout'
import Home from './pages/Home'
import CoursePage from './pages/CoursePage'
import LessonPage from './pages/LessonPage'
import NotebookPage from './pages/NotebookPage'
import WordsPage from './pages/WordsPage'
import PracticePage from './pages/PracticePage'

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter basename="/ruain_french_v1">
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/course" element={<CoursePage />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/notes" element={<NotebookPage />} />
            <Route path="/words" element={<WordsPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
