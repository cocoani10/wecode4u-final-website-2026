import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BOOKING_URL, BOOKING_LABEL } from "@/lib/site"

const h2 = "text-xl font-semibold text-[#1a1916] tracking-[-0.03em] mt-10 mb-3"
const p = "text-[#6b6a67] leading-relaxed text-base"
const li = "text-[#6b6a67] leading-relaxed text-base"
const strong = "font-semibold text-[#1a1916]"
const cell = "p-3 border border-[#e7e5e4]"

export default function SampleReviewPage() {
  return (
    <>
      <section className="pt-32 pb-10 lg:pt-40 lg:pb-12 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <span className="text-sm font-semibold text-[#fb6e3e] tracking-wide uppercase mb-4 block">
            Sample
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold text-[#1a1916] tracking-[-0.04em] mb-5">
            What you get from a technical review
          </h1>
          <p className="text-lg text-[#6b6a67] leading-relaxed">
            A real format, a fictional company. After every review you get a note like this within a few days.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#fafaf9]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <article className="bg-white border border-[#e7e5e4] rounded-xl p-6 sm:p-10">
            <h2 className="text-3xl font-bold text-[#1a1916] tracking-[-0.04em] mb-5">Technical Review Note</h2>

            <p className={p}>
              <span className={strong}>Sample. Fictional company, for illustration.</span> &ldquo;Harlow &amp; Pine Supply&rdquo; is an invented 120-person distribution firm. All numbers below are made up for this example.
            </p>
            <p className={`${p} mt-4`}>
              <span className={strong}>Prepared for:</span> CFO and COO, Harlow &amp; Pine Supply (fictional)
              <br />
              <span className={strong}>Prepared by:</span> WeCode4U, after a free 30-minute technical review
            </p>

            <h2 className={h2}>Context</h2>
            <p className={p}>
              They brought us a month-end close that takes 6 business days. Data is pulled by hand from QuickBooks and a legacy Access database, then stitched together in Excel.
            </p>

            <h2 className={h2}>What we saw</h2>
            <ol className="list-decimal pl-6 space-y-2 marker:text-[#6b6a67]">
              <li className={li}><span className={strong}>Manual exports.</span> Four people export inventory, AR and purchasing data each month. The Excel consolidation file has about 40 linked tabs and one person who understands it.</li>
              <li className={li}><span className={strong}>Access database on a shared drive.</span> It holds order adjustments that QuickBooks never sees. It has no backup schedule and no change history.</li>
              <li className={li}><span className={strong}>No single definition of &ldquo;revenue.&rdquo;</span> Sales and finance each use their own cut of the data, so reconciling takes 1 to 2 days of the 6.</li>
            </ol>

            <h2 className={h2}>Top 3 risks (ranked)</h2>
            <ol className="list-decimal pl-6 space-y-2 marker:text-[#6b6a67]">
              <li className={li}><span className={strong}>Single-person dependency on the Excel model.</span> If that person leaves or is out at close, the books slip and nobody can fix errors quickly.</li>
              <li className={li}><span className={strong}>Unprotected Access file.</span> A corrupted or overwritten file loses order adjustments with no way to restore them.</li>
              <li className={li}><span className={strong}>Manual copy and paste errors.</span> Silent mistakes reach the board pack, and reconciliation hides them until late.</li>
            </ol>

            <h2 className={h2}>What we&rsquo;d do first</h2>
            <ol className="list-decimal pl-6 space-y-2 marker:text-[#6b6a67]">
              <li className={li}><span className={strong}>Back up and document the Access file, then freeze its structure.</span> About 1 week.</li>
              <li className={li}><span className={strong}>Automate the QuickBooks and Access pulls into one SQL Server reporting database</span>, with a scheduled nightly refresh and row-count checks. About 4 weeks.</li>
              <li className={li}><span className={strong}>Replace the Excel consolidation with a finance dashboard</span> on the same data, using one agreed revenue definition. About 3 weeks.</li>
            </ol>
            <p className={`${p} mt-4`}>Each step works on its own, and none requires replacing QuickBooks.</p>

            <h2 className={h2}>What it&rsquo;s worth (example numbers)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#fafaf9]">
                  <tr>
                    <th className={cell}></th>
                    <th className={`${cell} font-semibold text-[#1a1916]`}>Today</th>
                    <th className={`${cell} font-semibold text-[#1a1916]`}>After steps 1 to 3</th>
                  </tr>
                </thead>
                <tbody className="text-[#6b6a67]">
                  <tr>
                    <td className={cell}>Month-end close</td>
                    <td className={cell}>6 business days</td>
                    <td className={cell}>2 business days</td>
                  </tr>
                  <tr>
                    <td className={cell}>Manual hours per month (4 people)</td>
                    <td className={cell}>about 130</td>
                    <td className={cell}>about 30</td>
                  </tr>
                  <tr>
                    <td className={cell}>Hours saved per year</td>
                    <td className={cell}></td>
                    <td className={`${cell} ${strong}`}>about 1,200</td>
                  </tr>
                  <tr>
                    <td className={cell}>Value at $45 per hour, loaded</td>
                    <td className={cell}></td>
                    <td className={`${cell} ${strong}`}>about $54,000 a year</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={`${p} mt-4`}>
              <span className={strong}>Payback:</span>{" "}if the build costs less than one year of saved hours, it pays for itself within 12 months. That&rsquo;s before counting the lower risk of a key-person absence or a lost Access file.
            </p>

            <h2 className={h2}>Quick wins this month</h2>
            <ul className="list-disc pl-6 space-y-2 marker:text-[#6b6a67]">
              <li className={li}>Copy the Access file to a versioned, access-controlled location nightly (a scheduled task is enough).</li>
              <li className={li}>Write down the 10 steps of the close checklist, with an owner and a time for each, so a second person can run it.</li>
            </ul>

            <h2 className={h2}>If you want help</h2>
            <p className={p}>
              An optional 2-week discovery sprint, fixed price agreed upfront. If the plan isn&rsquo;t something you&rsquo;d act on, you don&rsquo;t pay.
            </p>
            <p className={`${p} mt-6`}>Shashwat Gupta, WeCode4U</p>
          </article>

          <div className="mt-10 text-center">
            <Button asChild size="lg" className="font-semibold px-8 h-12">
              <Link href={BOOKING_URL}>{BOOKING_LABEL}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
