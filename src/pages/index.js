import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import React, { useRef, useEffect } from "react";
import CountdownTimer from "../components/CountdownTimer";
import Heading from '@theme/Heading';
import styles from './index.module.css';

function OfficialBoardBanner() {
  return (
    <div className={styles.disclaimerBanner} role="note" aria-label="Official Data Protection Board of India website notice">
      <div className={styles.disclaimerInner}>
        <span className={styles.disclaimerIcon} aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L3 6.5V11C3 16.25 6.84 21.15 12 22.35C17.16 21.15 21 16.25 21 11V6.5L12 2Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M9 12L11 14L15 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span className={styles.liveBadge}>
          <span className={styles.liveDot} aria-hidden="true"></span>
          LIVE
        </span>
        <p className={styles.disclaimerText}>
          <span className={styles.disclaimerLabel}>Official Update:</span>{' '}
          The official website of the <strong>Data Protection Board of India</strong> is now live
          <span className={styles.disclaimerSep} aria-hidden="true"> &mdash; </span>
          <a
            href="https://dpbi.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.disclaimerLink}
          >
            dpbi.gov.in
            <svg className={styles.externalIcon} width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </p>
      </div>
    </div>
  );
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  // Smooth animated gradient positions
  const targetPos = useRef({ x: 50, y: 50 });     // where the mouse "wants" the gradient
  const currentPos = useRef({ x: 50, y: 50 });    // where the gradient actually is
  const raf = useRef(null);
  const headerRef = useRef(null);

  const handleMove = (e) => {
    const rect = headerRef.current.getBoundingClientRect();
    targetPos.current.x = ((e.clientX - rect.left) / rect.width) * 100;
    targetPos.current.y = ((e.clientY - rect.top) / rect.height) * 100;
  };

  // Smooth animation loop
  useEffect(() => {
    const animate = () => {
      // ease factor - controls smoothness
      const ease = 0.06;

      // move current position slowly toward target
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      // update CSS variables
      if (headerRef.current) {
        headerRef.current.style.setProperty("--pos-x", `${currentPos.current.x}%`);
        headerRef.current.style.setProperty("--pos-y", `${currentPos.current.y}%`);
      }

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(raf.current);
  }, []);

  return (
    <header
      ref={headerRef}
      className={clsx("hero hero--primary", styles.heroBanner)}
      onMouseMove={handleMove}
    >
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>

        <CountdownTimer />

        <img src="img/dpdpa-logo-white.png" width="175" height="100" />

        <p className="hero__subtitle">{siteConfig.tagline}</p>

        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/Overview/Background and Purpose of DPDPA">
            DPDPA Implementation Guide
          </Link>
        </div>

        <br />

        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/Checklists/DPDPA%20Checklists">
            Download Free Checklists
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="DPDPA Guide 2025 | Digital Personal Data Protection Act Explained"
      description="Understand India’s Digital Personal Data Protection Act (DPDPA). Clear explanations, compliance tips, and practical guidance for businesses and professionals.">
      <OfficialBoardBanner />
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
