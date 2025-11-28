// pages/news/[slug].js
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/Article.module.css";
import newsData from "../../data/news.json";

export default function NewsArticle({ article }) {
  if (!article) {
    return (
      <div className={styles.container}>
        <h1>Article not found</h1>
        <p>
          <Link href="/">Go back to home page</Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{article.title} | LiveNews Clone</title>
        <meta name="description" content={article.summary} />
      </Head>

      <div className={styles.container}>
        <p className={styles.category}>{article.category}</p>
        <h1 className={styles.title}>{article.title}</h1>
        <p className={styles.meta}>{article.date}</p>

        {article.image ? (
          <div className={styles.imageWrapper}>
            <Image
              src={article.image}
              alt={article.title}
              width={800}
              height={450}
              className={styles.image}
            />
          </div>
        ) : (
          <div className={styles.noImage}>No image for this article.</div>
        )}

        <p className={styles.content}>{article.content}</p>

        <p>
          <Link href="/">← Back to home</Link>
        </p>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const paths = newsData.map((article) => ({
    params: { slug: article.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const article =
    newsData.find((article) => article.slug === params.slug) || null;

  return {
    props: { article },
    revalidate: 600,
  };
}
