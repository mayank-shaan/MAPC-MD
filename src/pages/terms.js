import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {
  SITE_NAME,
  SITE_URL,
  OWNER,
  CONTACT_EMAIL,
  LEGAL_LAST_UPDATED,
} from '@site/src/data/siteInfo';

export default function Terms() {
  return (
    <Layout title="Terms of Service" description={`Terms for using ${SITE_NAME}.`}>
      <main className="container margin-vert--xl" style={{ maxWidth: 760 }}>
        <h1>Terms of Service</h1>
        <p>
          <em>Last updated: {LEGAL_LAST_UPDATED}</em>
        </p>

        <p>
          These terms apply to {SITE_NAME} at <a href={SITE_URL}>{SITE_URL}</a>, run by{' '}
          {OWNER}. By using the site, you agree to them.
        </p>

        <h2>What the site is</h2>
        <p>
          A free study aid for IGNOU MAPC students. It's an independent project and isn't
          run by, endorsed by or affiliated with Indira Gandhi National Open University.
        </p>

        <h2>Your account</h2>
        <p>
          You sign in with your Google account. Keep that account secure, and don't share your
          access with others. The site owner can limit or remove access at any time.
        </p>

        <h2>Using the content</h2>
        <ul>
          <li>You may use the content for your own study.</li>
          <li>
            Don't copy, republish, sell or bulk-download it, and don't scrape the site.
          </li>
          <li>
            The original course material is the property of IGNOU. The notes, summaries and
            answers here are based on it for educational purposes.
          </li>
        </ul>

        <h2>No guarantees</h2>
        <p>
          We try to keep everything accurate, but the notes and model answers may contain
          mistakes and may not match the latest syllabus. Topic rankings come from past papers
          and say nothing certain about future exams. Always check against the official IGNOU
          material. We can't promise any exam result.
        </p>
        <p>
          The site is provided "as is", without warranties of any kind, and may change or go
          offline at any time.
        </p>

        <h2>Liability</h2>
        <p>
          As far as the law allows, {OWNER} isn't liable for any loss that comes from using or
          relying on the site.
        </p>

        <h2>Privacy</h2>
        <p>
          How we handle your sign-in details is explained in the{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms. The date at the top shows when they last changed, and
          continuing to use the site means you accept the current version.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India.</p>

        <h2>Contact</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <hr />
        <p style={{ fontSize: '0.9rem' }}>
          <Link to="/about">About</Link> · <Link to="/privacy">Privacy Policy</Link>
        </p>
      </main>
    </Layout>
  );
}
