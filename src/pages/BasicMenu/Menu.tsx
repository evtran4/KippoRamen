import { useEffect, useMemo, useState } from 'react';
import styles from './Menu.module.css';
import { menu as staticMenu, MenuItem, MenuSection } from '../../BasicMenu';

// Set to false to fetch the live menu instead.
const USE_STATIC_MENU = true;
const initialMenu = USE_STATIC_MENU ? staticMenu : [];
const MENU_URL = 'https://getmenu-qrzfpevbxa-uc.a.run.app';

const BADGE_CLASS = {
  VEGETARIAN: styles.badgeVegetarian,
  SPICY: styles.badgeSpicy,
  'MUST TRY': styles.badgeMustTry,
} as const;

function ItemCard({ item, heading: Heading }: {
  item: MenuItem;
  heading: 'h3' | 'h4';
}): JSX.Element {
  return (
    <article className={styles.card}>
      <div className={styles.itemHeader}>
        <div className={styles.itemTitleRow}>
          <Heading className={styles.itemName}>{item.label}</Heading>

          {item.tag && (
            <span
              className={`${styles.badge} ${BADGE_CLASS[item.tag]}`}
            >
              {item.tag}
            </span>
          )}
        </div>
      </div>

      {item.description && (
        <p className={styles.itemDescription}>{item.description}</p>
      )}
    </article>
  );
}

export default function Menu(): JSX.Element {
  const [menu, setMenu] = useState<MenuSection[]>(initialMenu);
  const [active, setActive] = useState(initialMenu[0]?.title ?? '');
  const [loading, setLoading] = useState(!USE_STATIC_MENU);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (USE_STATIC_MENU) return;

    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          MENU_URL
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch menu: ${response.status}`);
        }

        const data = await response.json();
        const sections: MenuSection[] = data.sections ?? [];

        setMenu(sections);

        if (sections.length > 0) {
          setActive(sections[0].title);
        }
      } catch (err) {
        console.error('Failed to fetch menu:', err);
        setError('Unable to load the menu. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const activeSection = useMemo(
    () => menu.find((section) => section.title === active) ?? menu[0],
    [menu, active]
  );

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.heroEyebrow}>KIPPO RAMEN</p>

        <h1 className={styles.heroTitle}>Our Menu</h1>

        <p className={styles.heroSub}>
          Every bowl crafted with care. Explore our menu below.
        </p>

        <div className={styles.heroDivider}>
          <span className={styles.heroDot} />
        </div>
      </header>

      {loading && (
        <div className={styles.section}>
          <p>Loading menu...</p>
        </div>
      )}

      {error && (
        <div className={styles.section}>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && menu.length > 0 && (
        <>
          <div className={styles.tabsWrapper}>
            <nav className={styles.tabs} aria-label="Menu sections">
              {menu.map((section) => (
                <button
                  key={section.title}
                  type="button"
                  className={`${styles.tab} ${
                    active === section.title ? styles.tabActive : ''
                  }`}
                  onClick={() => setActive(section.title)}
                  aria-pressed={active === section.title}
                  aria-controls="menu-items"
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </div>

          <section id="menu-items" className={styles.section}>
            <div className={styles.sectionHeading}>
              <span className={styles.star} aria-hidden="true">
                ✦
              </span>

              <h2 className={styles.sectionTitle}>
                {activeSection.title}
              </h2>

              <span className={styles.star} aria-hidden="true">
                ✦
              </span>
            </div>

            <div className={styles.sectionContainer}>
              {activeSection.subsections ? (
                activeSection.subsections.map((subsection, index) => (
                  <section
                    key={subsection.title}
                    className={styles.subsection}
                    aria-labelledby={`subsection-${index}`}
                  >
                    <h3
                      id={`subsection-${index}`}
                      className={styles.subsectionTitle}
                    >
                      {subsection.title}
                    </h3>

                    {subsection.description && (
                      <p className={styles.subsectionDescription}>
                        {subsection.description}
                      </p>
                    )}

                    <div className={styles.grid}>
                      {subsection.items.map((item) => (
                        <ItemCard key={item.label} item={item} heading="h4" />
                      ))}
                    </div>
                  </section>
                ))
              ) : (
                <div className={styles.grid}>
                  {activeSection.items?.map((item) => (
                    <ItemCard key={item.label} item={item} heading="h3" />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
