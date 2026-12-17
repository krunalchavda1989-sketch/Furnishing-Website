import { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { ScrollToTop } from './components/ui/ScrollToTop';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { MarketingRuntimeManager } from './components/marketing/MarketingRuntimeManager';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CategoryPage } from './pages/CategoryPage';
import { BrandsPage } from './pages/BrandsPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectModal } from './components/ui/ProjectModal';
import { AdminLoginPage } from './components/admin/AdminLoginPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ToastProvider } from './components/ui/ToastNotification';
import {
  fetchProjectsFromSupabase,
  fetchSiteSettingsFromSupabase,
  getCachedSiteSettings,
  DEFAULT_TESTIMONIALS,
  DEFAULT_BRANDS_DATA,
  DEFAULT_STORY_SETTINGS,
  DEFAULT_HERO_SLIDES,
  DEFAULT_MARKETING_SETTINGS,
  fetchTestimonialsFromSupabase,
  fetchBrandsFromSupabase,
  fetchStorySettingsFromSupabase,
  fetchHeroSlidesFromSupabase,
  fetchMarketingSettingsFromSupabase,
  fetchCollectionsFromSupabase,
  getCachedCollections,
  fetchAtelierExperienceFromSupabase,
  getCachedAtelierExperience,
  fetchWhyAtelierFromSupabase,
  getCachedWhyAtelier,
  fetchDesignersArchitectsFromSupabase,
  getCachedDesignersArchitects,
  fetchFinalCtaFromSupabase,
  getCachedFinalCta,
  fetchHomeSectionLayoutFromSupabase,
  getCachedHomeSectionLayout,
  fetchFooterSettingsFromSupabase,
  getCachedFooterSettings,
  supabase,
  getVerifiedAdminSession,
  logoutAdminFromSupabase
} from './lib/supabase';
import { PROJECTS_DATA } from './data/projectsData';
import type {
  CategorySlug,
  CategoryInfo,
  Project,
  SiteSettings,
  Testimonial,
  BrandPartner,
  StorySettings,
  FurnishingScene,
  MarketingSettings,
  AtelierExperienceSettings,
  WhyAtelierSettings,
  DesignersArchitectsSettings,
  FinalCtaSettings,
  HomeSectionLayoutSettings,
  FooterSettings
} from './types';
import type { AdminUser } from './types/adminTypes';
import { isAllowedImageUrl } from './utils/security';

/**
 * Route parser helper to resolve URL pathname to application tab & category slug
 */
const parseRouteFromLocation = (): { tab: string; categorySlug?: CategorySlug } => {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const lowerPath = pathname.toLowerCase();

  if (lowerPath === '/admin' || lowerPath.startsWith('/admin/')) {
    return { tab: 'admin' };
  }
  if (lowerPath === '/story' || lowerPath === '/our-story' || lowerPath === '/about') {
    return { tab: 'story' };
  }
  if (lowerPath === '/projects' || lowerPath === '/portfolio' || lowerPath === '/our-projects') {
    return { tab: 'projects' };
  }
  if (lowerPath === '/brands' || lowerPath === '/partners' || lowerPath === '/brands-with-us') {
    return { tab: 'brands' };
  }
  if (lowerPath === '/contact' || lowerPath === '/contact-us') {
    return { tab: 'contact' };
  }
  if (lowerPath === '/collections' || lowerPath === '/collection' || lowerPath === '/catalogue' || lowerPath === '/category') {
    return { tab: 'collections' };
  }
  if (lowerPath.startsWith('/category/') || lowerPath.startsWith('/catalogue/') || lowerPath.startsWith('/collection/') || lowerPath.startsWith('/collections/')) {
    const parts = lowerPath.split('/');
    const rawSlug = parts[2] || 'drapes-curtains';
    return { tab: 'category', categorySlug: rawSlug as CategorySlug };
  }
  return { tab: 'home' };
};

export function App() {
  const initialRoute = parseRouteFromLocation();
  const [activeTab, setActiveTab] = useState<string>(initialRoute.tab);
  const [activeCategorySlug, setActiveCategorySlug] = useState<CategorySlug>(initialRoute.categorySlug || 'fabrics');
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [projectsList, setProjectsList] = useState<Project[]>(PROJECTS_DATA);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => getCachedSiteSettings());
  const [testimonialsList, setTestimonialsList] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [brandsList, setBrandsList] = useState<BrandPartner[]>(DEFAULT_BRANDS_DATA);
  const [storySettings, setStorySettings] = useState<StorySettings>(DEFAULT_STORY_SETTINGS);
  const [heroSlidesList, setHeroSlidesList] = useState<FurnishingScene[]>(DEFAULT_HERO_SLIDES);
  const [marketingSettings, setMarketingSettings] = useState<MarketingSettings>(DEFAULT_MARKETING_SETTINGS);
  const [collectionsList, setCollectionsList] = useState<CategoryInfo[]>(() =>
    getCachedCollections()
  );
  const [experienceSettings, setExperienceSettings] = useState<AtelierExperienceSettings>(() =>
    getCachedAtelierExperience()
  );
  const [whySettings, setWhySettings] = useState<WhyAtelierSettings>(() =>
    getCachedWhyAtelier()
  );
  const [designersSettings, setDesignersSettings] = useState<DesignersArchitectsSettings>(() =>
    getCachedDesignersArchitects()
  );
  const [finalCtaSettings, setFinalCtaSettings] = useState<FinalCtaSettings>(() =>
    getCachedFinalCta()
  );
  const [homeSectionLayout, setHomeSectionLayout] = useState<HomeSectionLayoutSettings>(() =>
    getCachedHomeSectionLayout()
  );
  const [footerSettings, setFooterSettings] = useState<FooterSettings>(() =>
    getCachedFooterSettings()
  );
  const pendingHomeAnchorRef = useRef<string | null>(null);

  const loadLiveFooterSettings = async () => {
    try {
      const res = await fetchFooterSettingsFromSupabase();
      if (res) setFooterSettings(res);
    } catch (err) {
      console.warn('Error loading Footer settings:', err);
    }
  };

  const loadLiveHomeSectionLayout = async () => {
    try {
      const res = await fetchHomeSectionLayoutFromSupabase();
      if (res) setHomeSectionLayout(res);
    } catch (err) {
      console.warn('Error loading Homepage Section Layout:', err);
    }
  };

  const loadLiveDesignersSettings = async () => {
    try {
      const res = await fetchDesignersArchitectsFromSupabase();
      if (res) setDesignersSettings(res);
    } catch (err) {
      console.warn('Error loading Designers & Architects section:', err);
    }
  };

  const loadLiveFinalCtaSettings = async () => {
    try {
      const res = await fetchFinalCtaFromSupabase();
      if (res) setFinalCtaSettings(res);
    } catch (err) {
      console.warn('Error loading Final CTA section:', err);
    }
  };

  const loadLiveWhySettings = async () => {
    try {
      const res = await fetchWhyAtelierFromSupabase();
      if (res) {
        setWhySettings(res);
      }
    } catch (err) {
      console.warn('Error loading live Why Atelier Living:', err);
    }
  };

  const loadLiveExperienceSettings = async () => {
    try {
      const exp = await fetchAtelierExperienceFromSupabase();
      if (exp) {
        setExperienceSettings(exp);
      }
    } catch (err) {
      console.warn('Error loading live Atelier Experience:', err);
    }
  };

  const loadLiveCollections = async () => {
    try {
      const data = await fetchCollectionsFromSupabase();
      if (Array.isArray(data)) {
        setCollectionsList(data);
      }
    } catch (err) {
      console.warn('Error loading live collections:', err);
    }
  };

  const loadLiveProjects = async () => {
    try {
      const data = await fetchProjectsFromSupabase();
      if (data && data.length > 0) {
        setProjectsList(data);
      }
    } catch (err) {
      console.warn('Error loading live projects:', err);
    }
  };

  const loadLiveSiteSettings = async () => {
    try {
      const settings = await fetchSiteSettingsFromSupabase();
      if (settings) {
        setSiteSettings(settings);
      }
    } catch (err) {
      console.warn('Error loading live site settings:', err);
    }
  };

  const loadLiveTestimonials = async () => {
    try {
      const data = await fetchTestimonialsFromSupabase();
      if (data && data.length > 0) {
        setTestimonialsList(data);
      }
    } catch (err) {
      console.warn('Error loading live testimonials:', err);
    }
  };

  const loadLiveBrands = async () => {
    try {
      const data = await fetchBrandsFromSupabase();
      if (data && data.length > 0) {
        setBrandsList(data);
      }
    } catch (err) {
      console.warn('Error loading live brands:', err);
    }
  };

  const loadLiveStorySettings = async () => {
    try {
      const story = await fetchStorySettingsFromSupabase();
      if (story) {
        setStorySettings(story);
      }
    } catch (err) {
      console.warn('Error loading live story settings:', err);
    }
  };

  const loadLiveHeroSlides = async () => {
    try {
      const slides = await fetchHeroSlidesFromSupabase();
      if (slides && slides.length > 0) {
        setHeroSlidesList(slides);
      }
    } catch (err) {
      console.warn('Error loading live hero slides:', err);
    }
  };

  const loadLiveMarketingSettings = async () => {
    try {
      const mkt = await fetchMarketingSettingsFromSupabase();
      if (mkt) {
        setMarketingSettings(mkt);
      }
    } catch (err) {
      console.warn('Error loading live marketing settings:', err);
    }
  };

  const loadAllData = useCallback(() => {
    loadLiveProjects();
    loadLiveSiteSettings();
    loadLiveTestimonials();
    loadLiveBrands();
    loadLiveStorySettings();
    loadLiveHeroSlides();
    loadLiveMarketingSettings();
    loadLiveCollections();
    loadLiveExperienceSettings();
    loadLiveWhySettings();
    loadLiveDesignersSettings();
    loadLiveFinalCtaSettings();
    loadLiveHomeSectionLayout();
    loadLiveFooterSettings();
  }, []);

  // Sync state from location on initial load and restore admin session
  useEffect(() => {
    const route = parseRouteFromLocation();
    setActiveTab(route.tab);
    if (route.categorySlug) {
      setActiveCategorySlug(route.categorySlug);
    }

    // Clear any legacy client-only session keys and verify real Supabase Auth session
    localStorage.removeItem('atelier_admin_session');
    localStorage.removeItem('maison_admin_session');

    let isMounted = true;
    getVerifiedAdminSession().then((verifiedUser) => {
      if (isMounted) setAdminUser(verifiedUser);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        if (isMounted) setAdminUser(null);
      } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        getVerifiedAdminSession().then((verifiedUser) => {
          if (isMounted) setAdminUser(verifiedUser);
        });
      }
    });

    loadAllData();
    return () => {
      isMounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, [loadAllData]);

  // Reload data whenever activeTab changes
  useEffect(() => {
    loadAllData();
  }, [activeTab, loadAllData]);

  // Listen to cross-tab / master admin storage updates for projects, site settings, testimonials, brands, story, hero slides, marketing
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'atelier_custom_projects' || e.key === 'atelier_deleted_projects') {
        loadLiveProjects();
      }
      if (e.key === 'atelier_site_settings' || e.key === 'atelier_contact_settings') {
        loadLiveSiteSettings();
      }
      if (e.key === 'atelier_testimonials') {
        loadLiveTestimonials();
      }
      if (e.key === 'atelier_brands_data') {
        loadLiveBrands();
      }
      if (e.key === 'atelier_story_settings') {
        loadLiveStorySettings();
      }
      if (e.key === 'atelier_hero_slides' || e.key === 'atelier_deleted_hero_slides') {
        loadLiveHeroSlides();
      }
      if (e.key === 'atelier_marketing_settings') {
        loadLiveMarketingSettings();
      }
      if (e.key === 'atelier_collections_cache' || e.key === 'atelier_deleted_collections') {
        loadLiveCollections();
      }
      if (
        e.key === 'atelier_experience_settings' ||
        e.key === 'atelier_deleted_experience_steps'
      ) {
        loadLiveExperienceSettings();
      }
      if (
        e.key === 'atelier_why_settings' ||
        e.key === 'atelier_deleted_why_pillars'
      ) {
        loadLiveWhySettings();
      }
      if (e.key === 'atelier_designers_architects') {
        loadLiveDesignersSettings();
      }
      if (e.key === 'atelier_final_cta') {
        loadLiveFinalCtaSettings();
      }
      if (e.key === 'atelier_home_section_layout') {
        loadLiveHomeSectionLayout();
      }
      if (e.key === 'atelier_footer_settings') {
        loadLiveFooterSettings();
      }
    };
    const handleCollectionsUpdated = () => {
      loadLiveCollections();
    };
    const handleExperienceUpdated = () => {
      loadLiveExperienceSettings();
    };
    const handleWhyUpdated = () => {
      loadLiveWhySettings();
    };
    const handleDesignersUpdated = () => {
      loadLiveDesignersSettings();
    };
    const handleFinalCtaUpdated = () => {
      loadLiveFinalCtaSettings();
    };
    const handleHomeLayoutUpdated = () => {
      loadLiveHomeSectionLayout();
    };
    const handleFooterUpdated = () => {
      loadLiveFooterSettings();
    };
    const handleSiteSettingsUpdated = () => {
      setSiteSettings(getCachedSiteSettings());
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('atelier_site_settings_updated', handleSiteSettingsUpdated);
    window.addEventListener('atelier_collections_updated', handleCollectionsUpdated);
    window.addEventListener('atelier_experience_updated', handleExperienceUpdated);
    window.addEventListener('atelier_why_updated', handleWhyUpdated);
    window.addEventListener('atelier_designers_updated', handleDesignersUpdated);
    window.addEventListener('atelier_final_cta_updated', handleFinalCtaUpdated);
    window.addEventListener('atelier_home_layout_updated', handleHomeLayoutUpdated);
    window.addEventListener('atelier_footer_updated', handleFooterUpdated);
    return () => {
      window.removeEventListener('storage', handleStorage);
    window.removeEventListener('atelier_site_settings_updated', handleSiteSettingsUpdated);
      window.removeEventListener('atelier_collections_updated', handleCollectionsUpdated);
      window.removeEventListener('atelier_experience_updated', handleExperienceUpdated);
      window.removeEventListener('atelier_why_updated', handleWhyUpdated);
      window.removeEventListener('atelier_designers_updated', handleDesignersUpdated);
      window.removeEventListener('atelier_final_cta_updated', handleFinalCtaUpdated);
      window.removeEventListener('atelier_home_layout_updated', handleHomeLayoutUpdated);
      window.removeEventListener('atelier_footer_updated', handleFooterUpdated);
    };
  }, []);

  // Dynamically sync browser tab favicon from siteSettings
  useEffect(() => {
    const rawUrl = (siteSettings.faviconUrl || '').trim();
    const safeHref = rawUrl && isAllowedImageUrl(rawUrl) ? rawUrl : '/favicon.svg';
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    if (safeHref === '/favicon.svg') {
      link.type = 'image/svg+xml';
    } else {
      link.removeAttribute('type');
    }
    link.href = safeHref;
  }, [siteSettings.faviconUrl]);

  // Listen to popstate (browser Back / Forward buttons) to seamlessly sync tab & view
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRouteFromLocation();
      setActiveTab(route.tab);
      if (route.categorySlug) {
        setActiveCategorySlug(route.categorySlug);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to top or pending anchor on tab change
  useEffect(() => {
    if (activeTab === 'home' && pendingHomeAnchorRef.current) {
      const anchorId = pendingHomeAnchorRef.current;
      pendingHomeAnchorRef.current = null;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, activeCategorySlug]);

  const handleNavigate = (tab: string, categorySlug?: CategorySlug) => {
    if (tab.startsWith('section:')) {
      const anchorId = tab.replace('section:', '');
      if (activeTab === 'home') {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      pendingHomeAnchorRef.current = anchorId;
      setActiveTab('home');
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
      return;
    }

    let targetPath = '/';
    if (tab === 'admin') {
      targetPath = '/admin';
      setActiveTab('admin');
    } else if ((tab === 'collections' || tab === 'collection' || tab === 'catalogue') && !categorySlug) {
      setActiveTab('collections');
      targetPath = '/collections';
    } else if (tab === 'catalogue' || tab === 'category') {
      const targetSlug = categorySlug || activeCategorySlug || 'drapes-curtains';
      setActiveCategorySlug(targetSlug);
      setActiveTab('category');
      targetPath = `/category/${targetSlug}`;
    } else if (tab === 'home') {
      if (activeTab === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setActiveTab('home');
      targetPath = '/';
    } else {
      setActiveTab(tab);
      targetPath = `/${tab}`;
    }

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  const handleNavigateToCategory = (catSlug: CategorySlug) => {
    setActiveCategorySlug(catSlug);
    setActiveTab('category');
    const targetPath = `/category/${catSlug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  const handleAdminLoginSuccess = (user: AdminUser) => {
    setAdminUser(user);
    setActiveTab('admin');
    if (window.location.pathname !== '/admin') {
      window.history.pushState({}, '', '/admin');
    }
  };

  const handleAdminLogout = async () => {
    await logoutAdminFromSupabase();
    setAdminUser(null);
    localStorage.removeItem('atelier_admin_session');
    localStorage.removeItem('maison_admin_session');
  };

  return (
    <ToastProvider>
      {/* Dynamic SEO, Webmaster, Google Analytics, Pixel & Code Injection Manager */}
      <MarketingRuntimeManager
        activeTab={activeTab}
        activeCategorySlug={activeCategorySlug}
        marketingSettings={marketingSettings}
      />

      {activeTab === 'admin' ? (
        !adminUser ? (
          <AdminLoginPage
            onLoginSuccess={handleAdminLoginSuccess}
            onReturnToSite={() => handleNavigate('home')}
          />
        ) : (
          <AdminDashboard
            user={adminUser}
            onLogout={handleAdminLogout}
            onReturnToSite={() => {
              loadLiveCollections();
              loadLiveExperienceSettings();
              loadLiveWhySettings();
              loadLiveDesignersSettings();
              loadLiveFinalCtaSettings();
              loadLiveHomeSectionLayout();
              loadLiveFooterSettings();
              handleNavigate('home');
            }}
          />
        )
      ) : (
        <SmoothScrollProvider>
          <div className="min-h-screen bg-[#FDFBF7] text-[#1A1918] flex flex-col font-sans selection:bg-[#C5A059]/30 relative">
            {/* Sticky Header Navigation */}
            <Navbar
              activeTab={activeTab}
              siteSettings={siteSettings}
              collections={collectionsList}
              onNavigate={handleNavigate}
            />

            {/* Main Content Area */}
            <main className="grow">
              {activeTab === 'home' && (
                <HomePage
                  projects={projectsList}
                  brands={brandsList}
                  testimonials={testimonialsList}
                  heroSlides={heroSlidesList}
                  collections={collectionsList}
                  experience={experienceSettings}
                  whyAtelier={whySettings}
                  designersArchitects={designersSettings}
                  finalCta={finalCtaSettings}
                  sectionLayout={homeSectionLayout}
                  collectionCardStyle={siteSettings.collectionCardStyle}
                  onNavigate={handleNavigate}
                  onOpenProject={(prj) => setSelectedProjectModal(prj)}
                />
              )}

              {activeTab === 'story' && <StoryPage storySettings={storySettings} />}

              {activeTab === 'projects' && (
                <ProjectsPage
                  projects={projectsList}
                  onOpenProject={(prj) => setSelectedProjectModal(prj)}
                  onNavigateToCategory={handleNavigateToCategory}
                />
              )}

              {activeTab === 'collections' && (
                <CollectionsPage
                  collections={collectionsList}
                  collectionCardStyle={siteSettings.collectionCardStyle}
                  onNavigate={handleNavigate}
                />
              )}

              {activeTab === 'category' && (
                <CategoryPage
                  categorySlug={activeCategorySlug}
                  collections={collectionsList}
                  onNavigate={handleNavigate}
                />
              )}

              {activeTab === 'brands' && <BrandsPage brands={brandsList} />}

              {activeTab === 'contact' && <ContactPage siteSettings={siteSettings} />}
            </main>

            {/* Global Footer */}
            <Footer
              siteSettings={siteSettings}
              footerSettings={footerSettings}
              collections={collectionsList}
              onNavigate={handleNavigate}
            />

            {/* Interactive Lightbox Modal */}
            <ProjectModal
              project={selectedProjectModal}
              onClose={() => setSelectedProjectModal(null)}
              onNavigateToCategory={handleNavigateToCategory}
            />

            {/* Global Floating WhatsApp Concierge Button */}
            <FloatingWhatsApp siteSettings={siteSettings} />

            {/* Animated Luxury Floating Scroll to Top Button */}
            <ScrollToTop siteSettings={siteSettings} />
          </div>
        </SmoothScrollProvider>
      )}
    </ToastProvider>
  );
}

export default App;
