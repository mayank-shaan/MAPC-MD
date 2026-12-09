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

export default function Privacy() {
  return (
    <Layout title="Privacy Policy" description={`How ${SITE_NAME} handles your data.`}>
      <main className="container margin-vert--xl" style={{ maxWidth: 760 }}>
        <h1>Privacy Policy</h1>
        <p>
          <em>Last updated: {LEGAL_LAST_UPDATED}</em>
        </p>

        <p>
          This policy covers {SITE_NAME} at <a href={SITE_URL}>{SITE_URL}</a>, run by {OWNER}.
          The short version: the site has no backend and no database. We don't collect,
          sell or share your personal data.
        </p>

        <h2>What we get from Google</h2>
        <p>
          When you choose "Continue with Google", Google sends the site a signed token
          containing:
        </p>
        <ul>
          <li>your name</li>
          <li>your email address, and whether Google has verified it</li>
          <li>your profile photo URL</li>
          <li>your Google account ID</li>
        </ul>
        <p>
          We ask only for basic sign-in information. We get no access to your Gmail, Drive,
          contacts, calendar or any other Google data.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>to check that you're signed in before showing the study pages</li>
          <li>
            to check your email against an access list, if the site owner has set one up
          </li>
          <li>to show your name and photo in the top bar</li>
        </ul>
        <p>We don't use it for advertising, profiling, marketing email or anything else.</p>

        <h2>Where it's stored</h2>
        <p>
          The details above are saved in your own browser's local storage so you stay signed
          in. They're kept for 30 days, or until you click "Sign out" or clear your browser
          data. They aren't sent to or stored on any server we control.
        </p>

        <h2>Third parties</h2>
        <p>Some services are involved in delivering the site:</p>
        <ul>
          <li>
            <strong>Google</strong> handles sign-in and serves your profile photo. Google's
            own{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              privacy policy
            </a>{' '}
            applies to that.
          </li>
          <li>
            <strong>Vercel</strong> and <strong>Cloudflare</strong> host the site and deliver
            it to you. Like any web host, they may log technical data such as your IP address,
            browser type and the pages requested, to run and secure their service.
          </li>
          <li>
            <strong>jsDelivr</strong> serves the stylesheet used to display maths formulas.
          </li>
        </ul>
        <p>The site uses no analytics, advertising or tracking scripts.</p>

        <h2>Cookies</h2>
        <p>
          The site itself sets no cookies. Google may set its own cookies during sign-in, under
          Google's policy.
        </p>

        <h2>Google API Services User Data Policy</h2>
        <p>
          Our use of information received from Google APIs follows the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>

        <h2>Your choices</h2>
        <ul>
          <li>Click "Sign out" to remove your details from your browser.</li>
          <li>
            You can remove the site's access to your Google account at any time at{' '}
            <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">
              myaccount.google.com/connections
            </a>
            .
          </li>
          <li>
            Since we hold no copy of your data, there's nothing for us to delete on our side.
            If you have a question anyway, email us.
          </li>
        </ul>

        <h2>Children</h2>
        <p>
          The site is meant for postgraduate students and isn't directed at children under 18.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, we'll update it on this page and change the date at the top.
        </p>

        <h2>Contact</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <hr />
        <p style={{ fontSize: '0.9rem' }}>
          <Link to="/about">About</Link> · <Link to="/terms">Terms of Service</Link>
        </p>
      </main>
    </Layout>
  );
}
