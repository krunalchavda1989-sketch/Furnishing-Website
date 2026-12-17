import React, { useState, useEffect } from 'react';
import { CORE_COLLECTIONS } from '../../data/categoriesData';
import { SHOWROOMS_DATA } from '../../data/brandsData';
import type {
  CategoryInfo,
  CategorySlug,
  FooterLinkItem,
  FooterSettings,
  Showroom,
  SiteSettings
} from '../../types';
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Phone,
  Compass,
  Smartphone
} from 'lucide-react';
import {
  InstagramIcon,
  PinterestIcon,
  LinkedInIcon,
  YouTubeIcon,
  FacebookIcon,
  TwitterIcon,
  WhatsAppIcon
} from '../ui/SocialIcons';
import {
  subscribeNewsletterInSupabase,
  fetchSiteSettingsFromSupabase,
  fetchShowroomsFromSupabase,
  fetchFooterSettingsFromSupabase,
  getCachedFooterSettings,
  getCachedSiteSettings,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_FOOTER_SETTINGS
} from '../../lib/supabase';
import { useToast } from '../ui/ToastNotification';
import { sanitizeExternalUrl } from '../../utils/security';

interface FooterProps {
  siteSettings?: SiteSettings;
  footerSettings?: FooterSettings;
  collections?: CategoryInfo[];
  onNavigate: (tab: string, categorySlug?: CategorySlug) => void;
}

export const Footer: React.FC<FooterProps> = ({
  siteSettings: initialSettings,
  footerSettings: initialFooterSettings,
  collections: _collections = CORE_COLLECTIONS,
  onNavigate
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(
    () => initialSettings || getCachedSiteSettings()
  );
  const [footerSettings, setFooterSettings] = useState<FooterSettings>(
    () => initialFooterSettings || getCachedFooterSettings()
  );
  const [primaryShowroom, setPrimaryShowroom] = useState<Showroom>(SHOWROOMS_DATA[0]);
  const { showToast } = useToast();

  useEffect(() => {
    if (initialSettings) {
      setSiteSettings(initialSettings);
    }
  }, [initialSettings]);

  useEffect(() => {
    if (initialFooterSettings) {
      setFooterSettings(initialFooterSettings);
    }
  }, [initialFooterSettings]);

  useEffect(() => {
    const loadFooterData = async () => {
      try {
        const [settings, shws, footerRes] = await Promise.all([
          fetchSiteSettingsFromSupabase(),
          fetchShowroomsFromSupabase(),
          fetchFooterSettingsFromSupabase()
        ]);
        if (settings) setSiteSettings(settings);
        if (footerRes) setFooterSettings(footerRes);
        if (shws && shws.length > 0) {
          const flagship = shws.find((s) => s.isFlagship) || shws[0];
          setPrimaryShowroom(flagship);
        }
      } catch (e) {
        console.warn('Error loading footer contact data:', e);
      }
    };
    loadFooterData();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'atelier_site_settings' || e.key === 'atelier_contact_settings') {
        loadFooterData();
      }
      if (e.key === 'atelier_footer_settings') {
        fetchFooterSettingsFromSupabase().then((res) => {
          if (res) setFooterSettings(res);
        });
      }
    };
    const handleFooterUpdated = () => {
      fetchFooterSettingsFromSupabase().then((res) => {
        if (res) setFooterSettings(res);
      });
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('atelier_footer_updated', handleFooterUpdated);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('atelier_footer_updated', handleFooterUpdated);
    };
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;
    const lastSub = Number(sessionStorage.getItem('atelier_last_newsletter_ts') || '0');
    if (Date.now() - lastSub < 15000) {
      showToast('Please Wait', 'Please wait a few seconds before submitting again.', 'info');
      return;
    }
    setIsSubmitting(true);
    await subscribeNewsletterInSupabase(email, 'Footer Gazette');
    sessionStorage.setItem('atelier_last_newsletter_ts', String(Date.now()));
    setSubscribed(true);
    showToast('Subscribed to Gazette', `Lookbook sent to ${email}`, 'success');
    setEmail('');
    setIsSubmitting(false);
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleFooterLinkAction = (link: FooterLinkItem) => {
    if (link.isExternal || link.target === 'external') {
      const url = (link.externalUrl || '').trim();
      if (!url) return;
      if (url.startsWith('mailto:') || url.startsWith('tel:')) {
        window.location.href = url;
      } else {
        const safeUrl = sanitizeExternalUrl(url);
        if (safeUrl) {
          window.open(safeUrl, '_blank', 'noopener,noreferrer');
        }
      }
      return;
    }

    if (link.target === 'swatches') {
      onNavigate('contact');
      return;
    }

    if (link.target === 'category') {
      onNavigate('category', (link.categorySlug || 'drapes-curtains') as CategorySlug);
      return;
    }

    onNavigate(link.target || 'home');
  };

  const handleShowroomCta = () => {
    const target = footerSettings.ctaButtonTarget || 'contact';
    if (target === 'external') {
      const safeUrl = sanitizeExternalUrl(footerSettings.ctaButtonUrl);
      if (safeUrl) window.open(safeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (target === 'swatches') {
      onNavigate('contact');
      return;
    }
    onNavigate(target);
  };

  const footerLogoSrc =
    footerSettings.brandLogoImage !== undefined
      ? footerSettings.brandLogoImage
      : siteSettings.footerLogoImage || siteSettings.headerLogoImage;
  const footerLogoHeight =
    footerSettings.brandLogoHeight || siteSettings.footerLogoHeight || 40;
  const hasFooterLogoImage = Boolean(footerLogoSrc && footerLogoSrc.trim() !== '');
  const brandTitle =
    footerSettings.brandLogoTitle || siteSettings.footerLogoTitle || 'Atelier Living';
  const brandMonogram =
    footerSettings.brandLogoMonogram || siteSettings.footerLogoMonogram || 'A';
  const brandBio =
    footerSettings.brandDescription !== undefined
      ? footerSettings.brandDescription
      : siteSettings.footerDescription || DEFAULT_FOOTER_SETTINGS.brandDescription;

  const socials = siteSettings.socialLinks || DEFAULT_SITE_SETTINGS.socialLinks;
  const visibleCollectionLinks = (footerSettings.collectionLinks || []).filter(
    (l) => l.isVisible !== false && l.label.trim().length > 0
  );
  const visibleQuickLinks = (footerSettings.quickLinks || []).filter(
    (l) => l.isVisible !== false && l.label.trim().length > 0
  );
  const visibleBottomLinks = (footerSettings.bottomLinks || []).filter(
    (l) => l.isVisible !== false && l.label.trim().length > 0 && l.target !== 'admin'
  );

  const effectiveAddress =
    footerSettings.address?.trim() || siteSettings.flagshipAddress?.trim() || '';
  const effectivePhone =
    footerSettings.phone?.trim() || siteSettings.primaryPhone?.trim() || '';
  const effectiveMobile =
    footerSettings.mobile?.trim() || siteSettings.mobileNumber?.trim() || '';
  const effectiveEmail =
    footerSettings.email?.trim() || siteSettings.generalEmail?.trim() || '';

  return (
    <footer className="bg-[#0F1714] text-[#E9DFD1] pt-20 pb-12 border-t border-[#C9A56A]/30 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A56A]/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Newsletter & Banner Section */}
        {footerSettings.newsletterVisible !== false && (
          <div className="bg-[#163129] rounded-3xl p-8 lg:p-12 border border-[#C9A56A]/20 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl">
              {footerSettings.newsletterBadge && (
                <span className="text-xs uppercase tracking-widest text-[#C9A56A] font-medium block mb-2">
                  {footerSettings.newsletterBadge}
                </span>
              )}
              <h3 className="font-serif text-2xl sm:text-3xl text-[#E9DFD1] leading-tight">
                {footerSettings.newsletterHeading || DEFAULT_FOOTER_SETTINGS.newsletterHeading}
              </h3>
              {footerSettings.newsletterSubtitle && (
                <p className="text-sm text-[#8C9A90] mt-2 font-light">
                  {footerSettings.newsletterSubtitle}
                </p>
              )}
            </div>

            <div className="w-full lg:w-auto min-w-[320px] sm:min-w-[400px]">
              {subscribed ? (
                <div className="bg-[#0F1714] text-[#E9DFD1] p-4 rounded-xl border border-[#C9A56A]/40 flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A56A]" />
                  <span className="text-xs tracking-wider uppercase font-medium">
                    {footerSettings.newsletterSuccessText ||
                      DEFAULT_FOOTER_SETTINGS.newsletterSuccessText}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center">
                  <div className="relative w-full">
                    <Mail className="w-4 h-4 text-[#C9A56A] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        footerSettings.newsletterPlaceholder || 'Enter your email address...'
                      }
                      className="w-full bg-[#0F1714] text-[#E9DFD1] placeholder-[#8C9A90] text-sm pl-11 pr-28 py-3.5 rounded-full border border-[#C9A56A]/30 focus:outline-none focus:border-[#C9A56A]"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#C9A56A] text-[#0F1714] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#E6C894] transition-all flex items-center space-x-1 disabled:opacity-50 cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Joining...'
                          : footerSettings.newsletterButtonLabel || 'Join'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Navigation & Branding Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-3 group text-left focus:outline-none cursor-pointer"
            >
              {hasFooterLogoImage ? (
                <div className="flex items-center">
                  <img
                    src={footerLogoSrc}
                    alt={brandTitle}
                    style={{ maxHeight: `${footerLogoHeight}px` }}
                    className="w-auto object-contain"
                  />
                </div>
              ) : (
                <>
                  <div className="w-9 h-9 rounded-full border border-[#C9A56A] flex items-center justify-center bg-[#C9A56A]/10 group-hover:bg-[#C9A56A] transition-colors">
                    <span className="font-serif font-bold text-base text-[#C9A56A] group-hover:text-[#0F1714] transition-colors">
                      {brandMonogram}
                    </span>
                  </div>
                  <span className="font-serif tracking-widest text-xl font-semibold uppercase text-[#E9DFD1] group-hover:text-[#C9A56A] transition-colors">
                    {brandTitle}
                  </span>
                </>
              )}
            </button>

            {brandBio && (
              <p className="text-xs text-[#8C9A90] leading-relaxed font-light pr-6">{brandBio}</p>
            )}

            {/* Managed Social Media Icons */}
            {footerSettings.showSocialLinks !== false && (
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                {socials.instagram?.enabled && socials.instagram?.url && (
                  <a
                    href={socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Atelier"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}

                {socials.pinterest?.enabled && socials.pinterest?.url && (
                  <a
                    href={socials.pinterest.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest Archives"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="Pinterest"
                  >
                    <PinterestIcon className="w-4 h-4" />
                  </a>
                )}

                {socials.linkedin?.enabled && socials.linkedin?.url && (
                  <a
                    href={socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Atelier"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                )}

                {socials.youtube?.enabled && socials.youtube?.url && (
                  <a
                    href={socials.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube Channel"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="YouTube"
                  >
                    <YouTubeIcon className="w-4 h-4" />
                  </a>
                )}

                {socials.facebook?.enabled && socials.facebook?.url && (
                  <a
                    href={socials.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Atelier"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                )}

                {socials.twitter?.enabled && socials.twitter?.url && (
                  <a
                    href={socials.twitter.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X / Twitter"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="X / Twitter"
                  >
                    <TwitterIcon className="w-4 h-4" />
                  </a>
                )}

                {socials.whatsapp?.enabled && socials.whatsapp?.url && (
                  <a
                    href={socials.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Concierge"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all"
                    title="WhatsApp Concierge"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                )}

                <button
                  onClick={() => onNavigate('contact')}
                  aria-label="Navigation Hub"
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#8C9A90] hover:text-[#0F1714] hover:bg-[#C9A56A] hover:border-[#C9A56A] transition-all cursor-pointer"
                  title="Atelier Directory"
                >
                  <Compass className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* OUR COLLECTIONS Column */}
          <div>
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#C9A56A] mb-4 font-semibold">
              {footerSettings.collectionsHeading || 'OUR COLLECTIONS'}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#8C9A90]">
              {visibleCollectionLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleFooterLinkAction(link)}
                    className="hover:text-[#C9A56A] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS Column */}
          <div>
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#C9A56A] mb-4 font-semibold">
              {footerSettings.quickLinksHeading || 'Quick Links'}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#8C9A90]">
              {visibleQuickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleFooterLinkAction(link)}
                    className="hover:text-[#C9A56A] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom & Contact Coordinates */}
          <div>
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#C9A56A] mb-4 font-semibold">
              {footerSettings.showroomHeading || `${primaryShowroom.city} Atelier`}
            </h4>
            <div className="space-y-3 text-xs text-[#8C9A90]">
              {effectiveAddress && (
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-[#C9A56A] shrink-0 mt-0.5" />
                  <span>{effectiveAddress}</span>
                </div>
              )}
              {effectivePhone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#C9A56A] shrink-0" />
                  <span>{effectivePhone}</span>
                </div>
              )}
              {effectiveMobile && (
                <div className="flex items-center space-x-2">
                  <Smartphone className="w-4 h-4 text-[#C9A56A] shrink-0" />
                  <span>{effectiveMobile}</span>
                </div>
              )}
              {footerSettings.showEmail !== false && effectiveEmail && (
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#C9A56A] shrink-0" />
                  <a
                    href={`mailto:${effectiveEmail}`}
                    className="hover:text-[#C9A56A] transition-colors truncate"
                  >
                    {effectiveEmail}
                  </a>
                </div>
              )}
              {footerSettings.showCtaButton !== false && footerSettings.ctaButtonLabel && (
                <button
                  type="button"
                  onClick={handleShowroomCta}
                  className="w-full mt-2 py-2 rounded-lg bg-[#C9A56A]/10 border border-[#C9A56A]/40 text-[#C9A56A] text-[11px] font-semibold tracking-wider uppercase hover:bg-[#C9A56A] hover:text-[#0F1714] transition-all cursor-pointer"
                >
                  {footerSettings.ctaButtonLabel}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & System Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8C9A90] gap-4">
          <p>
            {footerSettings.copyrightText ||
              siteSettings.footerCopyright ||
              `© ${new Date().getFullYear()} Atelier Living Ltd. All rights reserved.`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {visibleBottomLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleFooterLinkAction(link)}
                className="hover:text-[#C9A56A] transition-colors cursor-pointer"
              >
                <span>{link.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
