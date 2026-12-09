import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { SITE_NAME, OWNER, CONTACT_EMAIL } from '@site/src/data/siteInfo';

const courses = [
  ['MPC-001', 'Cognitive Psychology, Learning and Memory'],
  ['MPC-002', 'Life Span Psychology'],
  ['MPC-003', 'Personality: Theories and Assessment'],
  ['MPC-004', 'Advanced Social Psychology'],
  ['MPC-005', 'Research Methods in Psychology'],
  ['MPC-006', 'Statistics in Psychology'],
  ['MPCL-007', 'Practicals'],
];

export default function About() {
  return (
    <Layout
      title="About"
      description="MAPC Study Portal: study notes and exam preparation for IGNOU's MA in Psychology (MAPC) programme."
    >
      <main className="container margin-vert--xl" style={{ maxWidth: 760 }}>
        <h1>{SITE_NAME}</h1>
        <p style={{ fontSize: '1.15rem' }}>
          A free study site for students of IGNOU's MA in Psychology (MAPC). It turns the
          official course books into readable notes and builds exam preparation out of past
          question papers.
        </p>

        <h2>What you'll find here</h2>
        <ul>
          <li>
            <strong>Course notes.</strong> Each unit of the MAPC course books, rewritten as
            organised pages with summaries, tables and diagrams.
          </li>
          <li>
            <strong>Exam preparation.</strong> Every question from the June and December
            papers since 2011, grouped by topic and ranked by how often it has come up, with
            model answers written to the exam's word limits.
          </li>
          <li>
            <strong>Search.</strong> Full-text search across all courses, run inside your
            browser.
          </li>
        </ul>

        <h2>Courses covered</h2>
        <ul>
          {courses.map(([code, name]) => (
            <li key={code}>
              <strong>{code}</strong>: {name}
            </li>
          ))}
        </ul>

        <h2>Signing in</h2>
        <p>
          The study pages ask you to sign in with your Google account. We only use your name,
          email address and profile photo to show who is signed in. Nothing is stored on a
          server. See the <Link to="/privacy">Privacy Policy</Link> for the details.
        </p>

        <h2>Not an official IGNOU site</h2>
        <p>
          This portal is an independent student project. It isn't run by or affiliated with
          Indira Gandhi National Open University. The original course material belongs to
          IGNOU. For official information, go to{' '}
          <a href="https://ignou.ac.in" target="_blank" rel="noopener noreferrer">
            ignou.ac.in
          </a>
          .
        </p>

        <h2>Contact</h2>
        <p>
          Built and maintained by {OWNER}. Questions or corrections:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        <p style={{ marginTop: '2rem' }}>
          <Link className="button button--primary" to="/">
            Go to the study portal
          </Link>
        </p>

        <hr />
        <p style={{ fontSize: '0.9rem' }}>
          <Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link>
        </p>
      </main>
    </Layout>
  );
}
