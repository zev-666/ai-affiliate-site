import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          用 AI 自動化，找回你的時間
        </Heading>
        <p className="hero__subtitle">
          實測、教學、比較 — 幫你挑出真正值得付費的 AI 自動化工具
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/blog">
            看最新教學文章
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="首頁"
      description="AI 自動化工具實測、教學與比較">
      <HomepageHeader />
      <main>
        <div className="container margin-vert--lg">
          <p>
            這裡是一個持續更新的 AI 自動化工具評測站，涵蓋工作流程自動化、
            AI 文案生成、AI 影片製作等分類。從 <Link to="/docs/intro">工具終極指南</Link> 開始，
            或直接前往 <Link to="/blog">部落格</Link> 閱讀最新教學。
          </p>
        </div>
      </main>
    </Layout>
  );
}
