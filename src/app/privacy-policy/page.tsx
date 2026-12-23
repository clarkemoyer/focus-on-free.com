import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import ContactEmail from '@/components/policy/ContactEmail'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const li = 'text-[14px] text-[#666] leading-[24px] font-[500]'
const h3 = 'text-[18px] text-[#333] pb-[10px] leading-[24px] font-[700]'

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Privacy Policy</strong>
          </h1>
          <p className={p}>
            <em>Effective Date: 12-22-2026</em>
          </p>
          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Introduction</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            At {siteConfig.name}, accessible from{' '}
            {/* siteUrl(), not siteConfig.url -- see ContactDetails: the origin alone drops the GitHub Pages base path and links off this site. */}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
            , your privacy is one of our primary concerns. This Privacy Policy document contains
            types of information we collect and record, and how we use it. By using our website, you
            hereby consent to our Privacy Policy and agree to its terms.
          </p>
          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Are</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Our website address is:{' '}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
          </p>
          <p className={p}>
            {siteConfig.name} is an information technology consulting business. It is responsible
            for this website and for the personal data described in this policy.
          </p>
          <SupportingOrgDisclosure analyticsEnabled={false} />
          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Information We Collect</strong>
              </h2>
            </li>
          </ol>
          <h3 className={h3}>3.1. Appointment Form and Email</h3>
          <p className={p}>
            When you ask for an appointment, the form asks for your name, email address, phone
            number and areas of interest. The form does not send anything by itself. It opens your
            own email app with a message to us, and we receive those details only if you send that
            message. If you write to us directly, we receive your email address and whatever you put
            in the message.
          </p>
          <h3 className={h3}>3.2. Cookies</h3>
          <p className={p}>
            Our website sets one cookie, which remembers your answer to the cookie notice. It loads
            no analytics or advertising tags. See our{' '}
            <Link href="/cookie-policy" className="text-[#0062cc] underline">
              Cookie Policy
            </Link>{' '}
            for details.
          </p>
          <h3 className={h3}>3.3. Embedded Content from Other Websites</h3>
          <p className={p}>
            The reviews box near the bottom of our pages is embedded content from Synup. Embedded
            content from other websites behaves as if you have visited the other website directly.
            These websites may:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>Collect data about you.</li>
            <li className={li}>Use cookies.</li>
            <li className={li}>Embed additional third-party tracking.</li>
            <li className={li}>
              Monitor your interaction with the embedded content, including tracking your
              interaction if you have an account and are logged in to that website.
            </li>
          </ul>
          <h3 className={h3}>3.4. What This Website Does Not Have</h3>
          <p className={p}>
            This website has no comments, user accounts, file uploads or online payments. The site
            search runs in your browser, and we do not receive what you search for.
          </p>
          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Your Information</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>We use the collected information for various purposes:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>To Operate and Maintain Our Website:</strong> Ensuring smooth functionality
              and user experience.
            </li>
            <li className={li}>
              <strong>To Improve Customer Service:</strong> Your information helps us respond to
              your requests and support needs more efficiently.
            </li>
            <li className={li}>
              <strong>To Provide Our Services:</strong> We use it to set up appointments and to
              carry out consulting work you ask us for.
            </li>
          </ul>
          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Share Your Data With</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We respect your privacy and do not sell, trade, or rent your personal identification
            information to others. However:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Service Providers:</strong> We may share your information with third-party
              service providers to help us operate our website or administer activities on our
              behalf, such as our email provider.
            </li>
            <li className={li}>
              <strong>Legal Obligations:</strong> We may disclose your information if required to do
              so by law or in response to valid requests by public authorities.
            </li>
          </ul>
          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Data Retention</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We keep emails and appointment requests for as long as we need them to respond to you,
            to do work you asked for, or to meet a legal obligation. You can ask us to delete them
            sooner.
          </p>
          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your Rights Over Your Data</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>You have the following data protection rights:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Access and Portability:</strong> Request a copy of the personal data we hold
              about you.
            </li>
            <li className={li}>
              <strong>Correction:</strong> Request that we correct any personal information if it is
              inaccurate or incomplete.
            </li>
            <li className={li}>
              <strong>Erasure:</strong> Request that we erase your personal data, under certain
              conditions.
            </li>
            <li className={li}>
              <strong>Restrict Processing:</strong> Object to our processing of your personal data,
              under certain conditions.
            </li>
            <li className={li}>
              <strong>Withdraw Consent:</strong> Withdraw your consent at any time where we relied
              on your consent to process your personal information.
            </li>
          </ul>
          <p className={p}>
            To exercise these rights, please contact us at{' '}
            <ContactEmail className="text-[#0062cc] underline" />.
          </p>
          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Security Measures</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We implement measures to maintain the safety of your personal information:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Secure Socket Layer (SSL) Technology:</strong> To encrypt information sent
              between your browser and this website.
            </li>
            <li className={li}>
              <strong>Access Controls:</strong> Limited access to your personal data to those who
              have a business need to know.
            </li>
          </ul>
          <p className={p}>
            However, please note that no method of transmission over the Internet or method of
            electronic storage is 100% secure. Please do not send passwords or other sensitive
            details by email.
          </p>
          {/* Section 9 */}
          <ol className="list-decimal list-inside pb-[1em]" start={9}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Third-Party Links</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Our website contains links to other sites and services, such as our review page and
            business scan tool. We have no control over and assume no responsibility for the
            content, privacy policies, or practices of any third-party sites or services. We
            encourage you to review the Privacy Policy of every site you visit.
          </p>
          {/* Section 10 */}
          <ol className="list-decimal list-inside pb-[1em]" start={10}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Children’s Privacy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>Protecting the privacy of young children is especially important:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Age Restrictions:</strong> Our services are not intended for individuals under
              the age of 13.
            </li>
            <li className={li}>
              <strong>Parental Consent:</strong> We do not knowingly collect personal information
              from children under 13 without parental consent. If you believe we might have any
              information from or about a child under 13, please contact us immediately.
            </li>
          </ul>
          {/* Section 11 */}
          <ol className="list-decimal list-inside pb-[1em]" start={11}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>International Data Transfers</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Your information may be transferred to, and maintained on, computers located outside of
            your state, province, country, or other governmental jurisdiction where data protection
            laws may differ:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Consent to Transfer:</strong> Your consent to this Privacy Policy followed by
              your submission of such information represents your agreement to that transfer.
            </li>
            <li className={li}>
              <strong>Compliance with Laws:</strong> We will take all steps reasonably necessary to
              ensure that your data is treated securely and in accordance with this Privacy Policy.
            </li>
          </ul>
          {/* Section 12 */}
          <ol className="list-decimal list-inside pb-[1em]" start={12}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Changes to This Privacy Policy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>We may update our Privacy Policy from time to time:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Notification of Changes:</strong> Any changes will be posted on this page with
              an updated effective date.
            </li>
            <li className={li}>
              <strong>Review Periodically:</strong> We encourage users to frequently check this page
              for any changes to stay informed about how we are helping to protect the personal
              information we collect.
            </li>
          </ul>
          {/* Section 13 */}
          <ol className="list-decimal list-inside pb-[1em]" start={13}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ContactDetails />
          <p className={`${p} pt-[10px]`}>
            Your trust matters to us, and we are committed to protecting your personal information
            and using it responsibly.
          </p>{' '}
        </div>
      </div>
    </main>
  )
}
