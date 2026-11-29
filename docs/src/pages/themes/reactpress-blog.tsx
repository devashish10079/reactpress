import React, { useEffect, type PropsWithChildren } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { track } from '@vercel/analytics/react';
import Layout from '@theme/Layout';

const WORDPRESS_THEME_URL = 'https://wordpress.org/themes/reactpress-blog/';
const PREVIEW_URL = 'https://wp-themes.com/reactpress-blog/';
const GITHUB_REPO_URL = 'https://github.com/reactpressjs/reactpress-theme-for-wordpress';
const SUPPORT_FORUM_URL = 'https://wordpress.org/support/theme/reactpress-blog/';
const CONTACT_EMAIL = 'admin@gaoredu.com';
const CONTACT_PATH = '/contact/';
const PRODUCT_NAME = 'ReactPress Blog';

const DESCRIPTION =
  'Build a beautiful blog with ReactPress Blog, a modern WordPress theme designed for creators, writers, and publishers. Start for free.';
const PAGE_TITLE = 'ReactPress Blog – Free Modern WordPress Blog Theme';

function inquiryUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type CtaProps = PropsWithChildren<{
  href: string;
  variant?: 'primary' | 'secondary' | 'quiet';
  event?: string;
  buttonLocation: string;
  serviceType?: string;
  external?: boolean;
  className?: string;
}>;

function trackCta(event: string | undefined, buttonLocation: string, serviceType?: string) {
  if (!event) {
    return;
  }
  track(event, {
    page_location: `/themes/reactpress-blog/`,
    button_location: buttonLocation,
    product_name: PRODUCT_NAME,
    ...(serviceType ? { service_type: serviceType } : {}),
  });
}

function Cta({
  href,
  children,
  variant = 'primary',
  event,
  buttonLocation,
  serviceType,
  external = false,
  className = '',
}: CtaProps): React.JSX.Element {
  const classes = ['rpbl-button', `rpbl-button--${variant}`, className].filter(Boolean).join(' ');
  const onClick = () => trackCta(event, buttonLocation, serviceType);

  if (href.startsWith('mailto:') || href.startsWith('http') || href.startsWith('#')) {
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} to={href} onClick={onClick}>
      {children}
    </Link>
  );
}

const trustItems = [
  { label: 'Listed on WordPress.org', icon: '✓' },
  { label: 'Full Site Editing block theme', icon: '▦' },
  { label: 'GPLv2 or later', icon: '◎' },
  { label: 'Translation ready', icon: '文' },
];

const features = [
  {
    title: 'Responsive layouts',
    body: 'Adaptive desktop, tablet and mobile views keep the focus on your writing, wherever your readers are.',
    icon: '▭',
  },
  {
    title: 'Readable typography',
    body: 'A fluid type scale and a focused 720px content width make long-form articles comfortable to read.',
    icon: 'Aa',
  },
  {
    title: 'Block-powered',
    body: 'Edit templates, template parts, navigation and styles in the WordPress Site Editor — no extra plugin required.',
    icon: '◫',
  },
  {
    title: 'Real customization',
    body: 'Set brand colors, sidebar width, posts per page and feed behavior in Appearance → Customize → ReactPress Blog.',
    icon: '◈',
  },
  {
    title: 'WordPress native',
    body: 'Works with WordPress 6.4+ and PHP 7.4+, with core comments, menus, custom logos and featured images.',
    icon: 'W',
  },
  {
    title: 'Content first',
    body: 'A hero carousel, category filters, article cards and a recommended/tags sidebar put your stories up front.',
    icon: '✎',
  },
];

const steps = [
  {
    number: '01',
    title: 'Install',
    body: 'Download ReactPress Blog from WordPress.org and install it on your WordPress website.',
    link: WORDPRESS_THEME_URL,
    linkLabel: 'Open WordPress.org',
    event: 'click_free_download',
  },
  {
    number: '02',
    title: 'Customize',
    body: 'Adjust the available theme settings, colors, templates and navigation to match your brand.',
    link: `${GITHUB_REPO_URL}#install`,
    linkLabel: 'Read the setup guide',
    event: 'click_documentation',
  },
  {
    number: '03',
    title: 'Publish',
    body: 'Create your content, choose a category, and share your ideas with the world.',
    link: PREVIEW_URL,
    linkLabel: 'See a live example',
    event: 'click_live_demo',
  },
];

const freeBenefits = [
  'Core ReactPress Blog block theme',
  'Responsive homepage, post and archive templates',
  'Available theme customization options',
  'WordPress.org distribution',
  'Community support on WordPress.org',
];

const proPlans = [
  'Additional layouts',
  'Advanced design customization',
  'More content presentation options',
  'Enhanced publishing experience',
  'Priority support',
];

const starterScope = [
  'WordPress theme installation',
  'Basic theme configuration',
  'Brand color setup',
  'Typography configuration',
  'Basic homepage configuration',
  'Final setup check',
];

const proScope = [
  'Everything in Starter Setup',
  'Homepage layout adjustments',
  'Additional visual customization',
  'Agreed content migration assistance',
  'Final configuration review',
];

const faqs = [
  {
    question: 'Is ReactPress Blog free?',
    answer:
      'Yes. ReactPress Blog is a free WordPress theme available on WordPress.org, licensed under GPLv2 or later. You can download and use it without a paid license.',
  },
  {
    question: 'How do I install ReactPress Blog?',
    answer:
      'In wp-admin, go to Appearance → Themes → Add New and search for ReactPress Blog, or download the ZIP from WordPress.org and upload it under Appearance → Themes → Add New → Upload Theme. Then activate the theme. The theme repository has step-by-step instructions.',
  },
  {
    question: 'Is ReactPress Blog mobile-friendly?',
    answer:
      'Yes. The theme stylesheet includes responsive rules for tablet and mobile widths, and the live preview shows the two-column layout adapting to a narrow screen.',
  },
  {
    question: 'Can I customize the theme?',
    answer:
      'Yes. Use Appearance → Editor for templates, styles and navigation. In Appearance → Customize → ReactPress Blog you can set brand colors, header identity, sidebar width, posts per page, infinite scroll, the GitHub icon and login/register buttons. A Dark style variation is available under Styles.',
  },
  {
    question: 'Is there a Pro version?',
    answer:
      'Not yet. A Pro version is being considered with additional layouts and advanced customization, but it is not available today and no payment is collected. Contact us if you would like updates about future releases.',
  },
  {
    question: 'Do you offer customization services?',
    answer:
      'Yes, by inquiry. Starter Setup is $99 and Professional Customization is $199. Scope, indicative delivery time and one revision round are confirmed by email before work begins. Hosting, domains, premium plugins and third-party licenses are excluded.',
  },
  {
    question: 'Where can I get support?',
    answer:
      'For theme bugs and questions, use the WordPress.org support forum. For private project inquiries, email admin@gaoredu.com or use the ReactPress contact page.',
  },
];

export default function ReactPressBlogLanding(): React.JSX.Element {
  const { siteConfig, i18n } = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh';
  const canonicalUrl = `${siteConfig.url}${isZh ? '/zh' : ''}/themes/reactpress-blog/`;
  const asset = (file: string) => `${siteConfig.baseUrl}img/reactpress-blog/${file}`;

  useEffect(() => {
    track('view_blog_landing', {
      page_location: canonicalUrl,
      product_name: PRODUCT_NAME,
    });
  }, [canonicalUrl]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!IntersectionObserver) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        'url': canonicalUrl,
        'name': PAGE_TITLE,
        'description': DESCRIPTION,
        'inLanguage': isZh ? 'zh-CN' : 'en',
        'isPartOf': { '@id': `${siteConfig.url}/#website` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${canonicalUrl}#theme`,
        'name': PRODUCT_NAME,
        'applicationCategory': 'WebApplication',
        'description':
          'Official ReactPress block theme for WordPress — hero carousel, category filter, article cards, and recommended sidebar.',
        'softwareVersion': '1.3.14',
        'url': canonicalUrl,
        'downloadUrl': WORDPRESS_THEME_URL,
        'author': { '@type': 'Organization', 'name': 'ReactPress', 'url': siteConfig.url },
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD',
          'url': WORDPRESS_THEME_URL,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        'url': canonicalUrl,
        'mainEntity': faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          'name': question,
          'acceptedAnswer': { '@type': 'Answer', 'text': answer },
        })),
      },
    ],
  };

  return (
    <Layout description={DESCRIPTION} wrapperClassName="blog-landing">
      <Head
        children={
          <>
            <title>{PAGE_TITLE}</title>
            <meta name="description" content={DESCRIPTION} />
            <link rel="canonical" href={canonicalUrl} />
            <meta name="robots" content="index, follow, max-image-preview:large" />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={PAGE_TITLE} />
            <meta property="og:description" content={DESCRIPTION} />
            <meta property="og:url" content={canonicalUrl} />
            <meta name="twitter:title" content={PAGE_TITLE} />
            <meta name="twitter:description" content={DESCRIPTION} />
            <meta name="twitter:url" content={canonicalUrl} />
            <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
          </>
        }
      />

      <main className="rpbl" id="top">
        <section className="rpbl-hero" aria-labelledby="hero-title">
          <div className="rpbl-shell rpbl-hero__grid">
            <div className="rpbl-hero__copy" data-reveal>
              <p className="rpbl-eyebrow">
                <span className="rpbl-eyebrow__dot" aria-hidden="true" />
                Free WordPress block theme
              </p>
              <h1 id="hero-title">A Better Way to Build Your Blog.</h1>
              <p className="rpbl-lead">
                A modern WordPress blog theme designed for creators, writers, and publishers who care about content and
                design.
              </p>
              <div className="rpbl-actions">
                <Cta href={WORDPRESS_THEME_URL} event="click_free_download" buttonLocation="hero" external>
                  Get Started Free
                </Cta>
                <Cta href={PREVIEW_URL} variant="secondary" event="click_live_demo" buttonLocation="hero" external>
                  Live Demo
                </Cta>
              </div>
              <p className="rpbl-hero__note">No signup required · GPLv2 or later · Requires WordPress 6.4+</p>
            </div>

            <div className="rpbl-hero__visual" data-reveal>
              <figure className="rpbl-hero__desktop">
                <img
                  src={asset('hero-desktop.webp')}
                  alt="ReactPress Blog homepage in the WordPress live preview, showing the hero carousel, category filters and article cards"
                  width={1440}
                  height={900}
                />
              </figure>
              <figure className="rpbl-hero__mobile">
                <img
                  src={asset('hero-mobile.webp')}
                  alt="ReactPress Blog homepage on a mobile screen, showing the carousel and stacked article cards"
                  width={390}
                  height={844}
                  loading="eager"
                />
                <figcaption>Responsive by design</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="rpbl-trust" aria-label="Product attributes">
          <div className="rpbl-shell rpbl-trust__row">
            {trustItems.map((item) => (
              <div className="rpbl-trust__item" key={item.label}>
                <span className="rpbl-trust__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rpbl-section" id="showcase" aria-labelledby="showcase-title">
          <div className="rpbl-shell">
            <header className="rpbl-section__head" data-reveal>
              <p className="rpbl-kicker">The product</p>
              <h2 id="showcase-title">Designed for Content. Built for Creators.</h2>
              <p className="rpbl-section__intro">
                Real screens from the theme, from the front page to the reading experience.
              </p>
            </header>

            <div className="rpbl-showcase">
              <figure className="rpbl-showcase__wide" data-reveal>
                <img
                  src={asset('showcase-home.webp')}
                  alt="ReactPress Blog homepage with hero carousel, category filter bar, article cards and a recommended readings sidebar"
                  width={1200}
                  height={900}
                  loading="lazy"
                />
                <figcaption>
                  <strong>Homepage</strong> — a clear path into your latest stories.
                </figcaption>
              </figure>
              <div className="rpbl-showcase__pair">
                <figure data-reveal>
                  <img
                    src={asset('showcase-post.webp')}
                    alt="A ReactPress Blog single post page with a featured image, article body, tags and sidebar"
                    width={1440}
                    height={900}
                    loading="lazy"
                  />
                  <figcaption>
                    <strong>Single post</strong> — typography that stays out of the way.
                  </figcaption>
                </figure>
                <figure data-reveal>
                  <img
                    src={asset('showcase-archive.webp')}
                    alt="A ReactPress Blog category archive with category filters and a list of article cards"
                    width={1440}
                    height={900}
                    loading="lazy"
                  />
                  <figcaption>
                    <strong>Archive</strong> — categories keep large libraries browsable.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="rpbl-section rpbl-section--tint" id="features" aria-labelledby="features-title">
          <div className="rpbl-shell">
            <header className="rpbl-section__head" data-reveal>
              <p className="rpbl-kicker">Features</p>
              <h2 id="features-title">Everything You Need to Build a Better Blog.</h2>
              <p className="rpbl-section__intro">
                A focused set of WordPress-native tools for publishing, not a page builder you have to assemble first.
              </p>
            </header>
            <div className="rpbl-features">
              {features.map((feature) => (
                <article className="rpbl-feature" key={feature.title} data-reveal>
                  <span className="rpbl-feature__icon" aria-hidden="true">
                    {feature.icon}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="rpbl-section" id="how-it-works" aria-labelledby="steps-title">
          <div className="rpbl-shell">
            <header className="rpbl-section__head" data-reveal>
              <p className="rpbl-kicker">How it works</p>
              <h2 id="steps-title">Start Your Blog in Three Simple Steps.</h2>
            </header>
            <ol className="rpbl-steps">
              {steps.map((step) => (
                <li className="rpbl-step" key={step.number} data-reveal>
                  <span className="rpbl-step__number" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="rpbl-step__body">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                    <Cta
                      href={step.link}
                      variant="quiet"
                      event={step.event}
                      buttonLocation={`step-${step.number}`}
                      external
                    >
                      {step.linkLabel} <span aria-hidden="true">→</span>
                    </Cta>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rpbl-section rpbl-section--tint" id="pricing" aria-labelledby="pricing-title">
          <div className="rpbl-shell">
            <header className="rpbl-section__head" data-reveal>
              <p className="rpbl-kicker">Pricing</p>
              <h2 id="pricing-title">Simple Pricing. Start for Free.</h2>
              <p className="rpbl-section__intro">
                The WordPress.org theme is free today. A Pro edition is planned, but not yet available.
              </p>
            </header>
            <div className="rpbl-pricing">
              <article className="rpbl-price-card rpbl-price-card--free" data-reveal>
                <div className="rpbl-price-card__top">
                  <h3>Free</h3>
                  <p className="rpbl-price-card__price">$0</p>
                  <p className="rpbl-price-card__desc">Everything you need to get started.</p>
                </div>
                <ul className="rpbl-checklist">
                  {freeBenefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <Cta href={WORDPRESS_THEME_URL} buttonLocation="pricing-free" event="click_free_download" external>
                  Download Free
                </Cta>
              </article>

              <article className="rpbl-price-card rpbl-price-card--pro" data-reveal>
                <div className="rpbl-price-card__top">
                  <div className="rpbl-price-card__label">
                    <h3>Pro</h3>
                    <span className="rpbl-badge">Coming soon</span>
                  </div>
                  <p className="rpbl-price-card__price">
                    $39 <span className="rpbl-price-card__planned">planned</span>
                  </p>
                  <p className="rpbl-price-card__desc">More flexibility and control for growing blogs.</p>
                </div>
                <ul className="rpbl-checklist rpbl-checklist--planned">
                  {proPlans.map((benefit) => (
                    <li key={benefit}>
                      <span className="rpbl-plan-tag">Planned</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Cta
                  href={inquiryUrl(
                    'ReactPress Blog Pro updates',
                    'Hello ReactPress team,\n\nI would like to hear when ReactPress Blog Pro is released.\n\nThank you.'
                  )}
                  variant="secondary"
                  buttonLocation="pricing-pro"
                  event="click_pro_updates"
                >
                  Get Pro Updates
                </Cta>
                <p className="rpbl-price-card__fineprint">No payment is collected today.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="rpbl-section" id="services" aria-labelledby="services-title">
          <div className="rpbl-shell">
            <header className="rpbl-section__head" data-reveal>
              <p className="rpbl-kicker">Customization services</p>
              <h2 id="services-title">Need a Blog That Feels Truly Yours?</h2>
              <p className="rpbl-section__intro">
                Let us help you turn ReactPress Blog into a website that matches your brand and publishing goals.
              </p>
            </header>
            <div className="rpbl-services">
              <article className="rpbl-service" data-reveal>
                <div className="rpbl-service__head">
                  <h3>Starter Setup</h3>
                  <p className="rpbl-service__price">$99</p>
                </div>
                <p className="rpbl-service__desc">A clean, ready-to-write foundation.</p>
                <ul className="rpbl-checklist">
                  {starterScope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Cta
                  href={inquiryUrl(
                    'Starter Setup inquiry — ReactPress Blog',
                    'Hello ReactPress team,\n\nI would like to request Starter Setup ($99) for ReactPress Blog.\n\nWebsite URL (optional):\nProject description:\nPreferred timeline:\n\nThank you.'
                  )}
                  buttonLocation="services-starter"
                  event="click_customization"
                  serviceType="starter-setup"
                >
                  Get Starter Setup
                </Cta>
              </article>

              <article className="rpbl-service rpbl-service--featured" data-reveal>
                <div className="rpbl-service__head">
                  <h3>Professional Customization</h3>
                  <p className="rpbl-service__price">$199</p>
                </div>
                <p className="rpbl-service__desc">More room to shape the site around your content.</p>
                <ul className="rpbl-checklist">
                  {proScope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Cta
                  href={inquiryUrl(
                    'Professional Customization inquiry — ReactPress Blog',
                    'Hello ReactPress team,\n\nI would like to request Professional Customization ($199) for ReactPress Blog.\n\nWebsite URL (optional):\nProject description:\nPreferred timeline:\n\nThank you.'
                  )}
                  buttonLocation="services-professional"
                  event="click_customization"
                  serviceType="professional-customization"
                >
                  Get Professional Customization
                </Cta>
              </article>
            </div>
            <div className="rpbl-service-terms" data-reveal>
              <p>
                <strong>Before you inquire:</strong> indicative delivery is 3–5 business days after we receive access
                and content; one revision round is included. Exact scope, timing and revisions are confirmed by email
                before any work begins.
              </p>
              <p>
                Hosting, domain names, premium plugins, paid stock assets and third-party licenses are not included.
                Requests are inquiries only — no booking or payment is confirmed until we reply and agree the scope.
              </p>
              <p>
                Prefer a different channel? <Link to={CONTACT_PATH}>Visit the contact page</Link> or email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="rpbl-section rpbl-section--tint" id="faq" aria-labelledby="faq-title">
          <div className="rpbl-shell rpbl-faq-shell">
            <header className="rpbl-section__head" data-reveal>
              <p className="rpbl-kicker">FAQ</p>
              <h2 id="faq-title">Frequently Asked Questions</h2>
            </header>
            <div className="rpbl-faq" data-reveal>
              {faqs.map((faq, index) => (
                <details className="rpbl-faq__item" key={faq.question} open={index === 0}>
                  <summary>
                    {faq.question}
                    <span className="rpbl-faq__icon" aria-hidden="true" />
                  </summary>
                  <div className="rpbl-faq__answer">{faq.answer}</div>
                </details>
              ))}
            </div>
            <p className="rpbl-faq__more" data-reveal>
              Still have a question? <Link to={CONTACT_PATH}>Contact us</Link> or{' '}
              <a href={SUPPORT_FORUM_URL} target="_blank" rel="noopener noreferrer">
                ask in the WordPress.org support forum
              </a>
              .
            </p>
          </div>
        </section>

        <section className="rpbl-final" aria-labelledby="final-title">
          <div className="rpbl-shell rpbl-final__inner" data-reveal>
            <h2 id="final-title">Your Blog Deserves a Better Design.</h2>
            <p>Start building a beautiful WordPress blog with ReactPress.</p>
            <div className="rpbl-actions rpbl-actions--center">
              <Cta href={WORDPRESS_THEME_URL} buttonLocation="final-cta" event="click_free_download" external>
                Get Started Free
              </Cta>
              <Cta href="#services" variant="secondary" buttonLocation="final-cta" event="click_customization">
                Explore Customization Services
              </Cta>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
