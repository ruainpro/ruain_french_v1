import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { StoreProvider } from './lib/store'
import Layout from './components/Layout'
import Home from './pages/Home'
import ExamPage from './pages/ExamPage'
import LearnHome from './pages/LearnHome'
import SyllabusPage from './pages/SyllabusPage'
import UnitsPage from './pages/UnitsPage'
import FastTrackPage from './pages/FastTrackPage'
import HowToLearnPage from './pages/HowToLearnPage'
import LinksPage from './pages/LinksPage'
import SoundLabPage from './pages/SoundLabPage'
import LevelsPage from './pages/LevelsPage'
import MyLearningPage from './pages/MyLearningPage'
import UnitPage from './pages/UnitPage'
import CombosPage from './pages/CombosPage'
import BuildPage from './pages/BuildPage'
import WallPosterPage from './pages/WallPosterPage'
import GalleryPage from './pages/GalleryPage'
import LessonSheetsPage from './pages/LessonSheetsPage'
import LessonPage from './pages/LessonPage'
import ToolsPage from './pages/ToolsPage'
import ProgressPage from './pages/ProgressPage'
import PracticePage from './pages/PracticePage'
import ExamTrainerPage from './pages/ExamTrainerPage'
import WordsPage from './pages/WordsPage'
import VocabularyPage from './pages/VocabularyPage'
import PocketPage from './pages/PocketPage'
import NotebookPage from './pages/NotebookPage'
import AboutPage from './pages/AboutPage'

const OldList = () => <Navigate to={`/vocabulary/${useParams().id}`} replace />

// Five subjects, like a tutorial site:
//   /levels/*  French by level (A1 → B2)
//   /my/*  My learning (own sections)
//   /exam/*  TEF / TCF        /learn, /lesson/*  French Course        /vocabulary/*, /words  Vocabulary        /tools, /practice, /notes  Practice
export default function App() {
  return (
    <StoreProvider>
      {/* basename = the `base` in vite.config.ts, so links work under /ruain_french_v1/ on GitHub Pages */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/pocket" element={<PocketPage />} />
            <Route path="/levels" element={<LevelsPage />} />
            <Route path="/levels/:level" element={<LevelsPage />} />
            <Route path="/levels/:level/:topic" element={<LevelsPage />} />
            <Route path="/my" element={<MyLearningPage />} />
            <Route path="/my/combinations" element={<CombosPage />} />
            <Route path="/my/build" element={<BuildPage />} />
            <Route path="/my/poster" element={<WallPosterPage />} />
            <Route path="/my/gallery" element={<GalleryPage />} />
            <Route path="/my/sheets" element={<LessonSheetsPage />} />
            <Route path="/my/:id" element={<MyLearningPage />} />
            <Route path="/my/unit/:unit" element={<UnitPage />} />
            <Route path="/my/unit/:unit/:page" element={<UnitPage />} />
            <Route path="/exam" element={<ExamPage />} />
            <Route path="/exam/:page" element={<ExamPage />} />
            <Route path="/learn" element={<LearnHome />} />
            <Route path="/learn/syllabus" element={<SyllabusPage />} />
            <Route path="/learn/units" element={<UnitsPage />} />
            <Route path="/learn/fast-track" element={<FastTrackPage />} />
            <Route path="/learn/method" element={<HowToLearnPage />} />
            <Route path="/learn/links" element={<LinksPage />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/tools/routine" element={<ToolsPage />} />
            <Route path="/tools/progress" element={<ProgressPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/exam" element={<ExamTrainerPage />} />
            <Route path="/practice/sounds" element={<SoundLabPage />} />
            <Route path="/words" element={<WordsPage />} />
            <Route path="/vocabulary" element={<VocabularyPage />} />
            <Route path="/vocabulary/:id" element={<VocabularyPage />} />
            <Route path="/notes" element={<NotebookPage />} />
            <Route path="/about" element={<AboutPage />} />
            {/* old addresses */}
            <Route path="/lists" element={<Navigate to="/vocabulary" replace />} />
            <Route path="/lists/:id" element={<OldList />} />
            <Route path="/course" element={<Navigate to="/learn" replace />} />
            <Route path="/syllabus" element={<Navigate to="/learn/syllabus" replace />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
