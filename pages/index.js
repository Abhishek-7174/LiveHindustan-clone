// pages/index.js
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import styles from "../styles/Home.module.css";
import newsData from "../data/news.json";

/* CATEGORY TABS */
function CategoryTabs({ categories, selectedCategory, onSelect }) {
  return (
    <nav className={styles.tabs}>
      {categories.map((tab) => (
        <button
          key={tab}
          className={`${styles.tab} ${
            selectedCategory === tab ? styles.tabActive : ""
          }`}
          onClick={() => onSelect(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
}

/* BOTTOM NAV */
function BottomNav() {
  return (
    <nav className={styles.bottomNav}>
      <div className={styles.bottomItem}>
        <span>🏠</span>
        <span>Home</span>
      </div>
      <div className={styles.bottomItem}>
        <span>📥</span>
        <span>App</span>
      </div>
      <div className={styles.bottomItem}>
        <span>₹</span>
        <span>Offers</span>
      </div>
      <div className={styles.bottomItem}>
        <span>⭐</span>
        <span>Prefer</span>
      </div>
      <div className={styles.bottomItem}>
        <span>👤</span>
        <span>Sign In</span>
      </div>
    </nav>
  );
}

/* HERO (Top Hindi News) */
function Hero({ article }) {
  if (!article) return null;

  return (
    <section className={styles.hero}>
      {article.image ? (
        <div className={styles.heroImageWrapper}>
          <Image
            src={article.image}
            alt={article.title}
            fill
            className={styles.heroImage}
            priority
          />
        </div>
      ) : (
        <div className={styles.heroNoImage}>No image available</div>
      )}

      <div className={styles.heroContent}>
        <p className={styles.heroCategory}>{article.category}</p>
        <h1 className={styles.heroTitle}>{article.title}</h1>
        <p className={styles.heroSummary}>{article.summary}</p>
        <p className={styles.heroMeta}>{article.date}</p>
        <Link href={`/news/${article.slug}`} className={styles.readMore}>
          पूरा पढ़े
        </Link>
      </div>
    </section>
  );
}

/* SMALL NEWS CARD */
function ArticleCard({ article }) {
  return (
    <article className={styles.card}>
      {article.image ? (
        <div className={styles.cardImageWrapper}>
          <Image
            src={article.image}
            alt={article.title}
            width={260}
            height={160}
            className={styles.cardImage}
          />
        </div>
      ) : (
        <div className={styles.cardPlaceholder}>No image</div>
      )}

      <div className={styles.cardBody}>
        <p className={styles.cardCategory}>{article.category}</p>
        <Link href={`/news/${article.slug}`} className={styles.cardTitle}>
          {article.title}
        </Link>
        <p className={styles.cardSummary}>{article.summary}</p>
        <p className={styles.cardMeta}>{article.date}</p>
      </div>
    </article>
  );
}

export default function Home({ articles }) {
  const categories = ["All", ...new Set(articles.map((a) => a.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter by category
  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const heroArticle = filteredArticles[0] || null;
  const topRowArticles = filteredArticles.slice(1, 4);
  const latestNews = filteredArticles.slice(1);

  return (
    <>
      <Head>
        <title>LiveNews Clone – Front Page</title>
        <meta
          name="description"
          content="A simplified front page clone of a Hindi news portal built with Next.js."
        />
      </Head>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button className={styles.menuBtn}>☰</button>
          <span className={styles.logo}>हिन्दुस्तान</span>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.cityBtn}>शहर चुनें</button>
          <span className={styles.bell}>🔔</span>
        </div>
      </header>

      {/* CATEGORY TABS */}
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* MAIN CONTENT */}
      <main className={styles.pageWrapper}>
        <section className={styles.container}>
          <h2 className={styles.sectionTitle}>
            {selectedCategory === "All"
              ? "Top Hindi News"
              : `Category: ${selectedCategory}`}
          </h2>

          {/* HERO */}
          <Hero article={heroArticle} />

          {/* SMALL CARDS BELOW HERO (optional) */}
          <div className={styles.topStoriesRow}>
            {topRowArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* LATEST NEWS GRID */}
          <section id="latest-news" className={styles.section}>
            <h2 className={styles.sectionTitle}>Latest News</h2>
            <div className={styles.grid}>
              {latestNews.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        </section>
      </main>

      <BottomNav />
    </>
  );
}

// Static props
export async function getStaticProps() {
  const articles = newsData;

  return {
    props: {
      articles,
    },
    revalidate: 600,
  };
}
