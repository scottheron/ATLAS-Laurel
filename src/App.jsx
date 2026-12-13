import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import OurDifferencePage from './pages/OurDifferencePage'
import MeetOurTeamPage from './pages/MeetOurTeamPage'
import MeetOurDoctorsPage from './pages/MeetOurDoctorsPage'
import ContentPage from './pages/ContentPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import NotFoundPage from './pages/NotFoundPage'
import pages from './data/pages.json'

const DEDICATED_SLUGS = new Set([
  'home',
  'blog',
  'our-difference',
  'meet-our-team',
  'meet-our-doctors',
])
const contentSlugs = Object.keys(pages).filter((s) => !DEDICATED_SLUGS.has(s))

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/our-difference" element={<OurDifferencePage />} />
        <Route path="/meet-our-team" element={<MeetOurTeamPage />} />
        <Route path="/meet-our-doctors" element={<MeetOurDoctorsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        {contentSlugs.map((slug) => (
          <Route key={slug} path={`/${slug}`} element={<ContentPage slug={slug} />} />
        ))}
        <Route path="/:slug" element={<BlogPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}
