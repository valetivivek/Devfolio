import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useGithubRepos } from './hooks/useGithubRepos';
import { siteConfig } from './config/siteConfig';

// Lazy load the heaviest section
const Projects = lazy(() => import('./components/Projects'));

function App() {
  const { repos, loading, error, rateLimited, totalStars } = useGithubRepos(
    siteConfig.githubUsername
  );

  return (
    <div className="min-h-screen bg-(--color-primary) text-(--color-text-body) transition-colors duration-300">
      <Navbar />

      <main>
        <Hero />
        <About totalRepos={repos.length} totalStars={totalStars} />
        <Skills />

        <Suspense
          fallback={
            <section className="py-20 px-4 bg-(--color-secondary)">
              <div className="flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-(--color-border) border-t-(--color-accent) rounded-full animate-spin" />
              </div>
            </section>
          }
        >
          <Projects
            repos={repos}
            loading={loading}
            error={error}
            rateLimited={rateLimited}
          />
        </Suspense>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
