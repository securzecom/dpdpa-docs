import React, {useMemo, useState} from 'react';
import catalog from '@site/src/data/piiCatalog.json';
import {filterCatalog} from './filterCatalog.mjs';
import styles from './styles.module.css';

const categories = [...new Set(catalog.map((entry) => entry.category))];
const totalSpellings = catalog.reduce((count, entry) => count + entry.aliases.length, 0);

export default function PiiCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [classification, setClassification] = useState('all');

  const results = useMemo(
    () => filterCatalog(catalog, {query, category, classification}),
    [query, category, classification],
  );

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setClassification('all');
  };

  return (
    <section className={styles.catalog} aria-label="PII parameter catalog">
      <div className={styles.controls}>
        <div className={styles.searchField}>
          <label htmlFor="pii-catalog-search">Search the catalog</label>
          <input
            id="pii-catalog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Aadhaar number, bank, or aadhaarNumber"
            autoComplete="off"
          />
        </div>
        <div className={styles.filterField}>
          <label htmlFor="pii-catalog-category">Category</label>
          <select
            id="pii-catalog-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className={styles.filterField}>
          <label htmlFor="pii-catalog-classification">Classification</label>
          <select
            id="pii-catalog-classification"
            value={classification}
            onChange={(event) => setClassification(event.target.value)}
          >
            <option value="all">PII and SPII</option>
            <option value="PII">PII only</option>
            <option value="SPII">SPII only</option>
          </select>
        </div>
        <button className={styles.clearButton} type="button" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      <div className={styles.resultsHeader}>
        <p className={styles.resultCount} role="status" aria-live="polite">
          Showing {results.length} of {catalog.length} data items
        </p>
        <span>{totalSpellings} exact field spellings in the catalog</span>
      </div>

      {results.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>No matching data items</h2>
          <p>Try another field name, category, or classification.</p>
          <button type="button" onClick={clearFilters}>Clear filters</button>
        </div>
      ) : (
        <div className={styles.results} role="list">
          {results.map((entry) => (
            <article key={entry.id} id={entry.id} className={styles.card} role="listitem">
              <div className={styles.cardHeader}>
                <div>
                  <span className={styles.category}>{entry.category}</span>
                  <h2>{entry.item}</h2>
                </div>
                <span className={`${styles.tag} ${entry.tag === 'SPII' ? styles.spii : styles.pii}`}>
                  {entry.tag}
                </span>
              </div>

              <p className={styles.description}>{entry.description}</p>

              <div className={styles.detail}>
                <div className={styles.aliases}>
                  {entry.aliases.map((alias) => <code key={alias}>{alias}</code>)}
                </div>
              </div>

              <details className={styles.sources}>
                <summary>Seen in {entry.seenIn.length} source applications</summary>
                <ul>
                  {entry.seenIn.map((app) => <li key={app}>{app}</li>)}
                </ul>
              </details>

              <div className={styles.detail}>
                <h3>Detection regex</h3>
                <code className={styles.regex}>{entry.valueRegex || entry.contextRegex}</code>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
