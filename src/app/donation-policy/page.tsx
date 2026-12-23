import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'

export const metadata: Metadata = pageMetadata({
  title: 'Donation Policy',
  description: `${siteConfig.name} is a consulting business and does not take donations`,
  path: '/donation-policy',
})

const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'

/**
 * Focus on Free is a business, so this page only says that it takes no
 * donations. Nothing links to it. It stays because the shared site checks
 * expect every site to answer at /donation-policy.
 */
export default function DonationPolicy() {
  return (
    <main id="main-content" className="pt-[130px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
          {siteConfig.name} Donation Policy
        </h1>
        <p className={p}>
          <em>Effective Date: 12-22-2026</em>
        </p>
        <p className={p}>
          {siteConfig.name} is an information technology consulting business. This website does not
          ask for or take donations, and payments for our work are not charitable gifts.
        </p>
        <p className={p}>If you have any questions, please contact us:</p>
        <ContactDetails />
      </div>
    </main>
  )
}
