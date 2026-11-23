import { definePage } from '../../lib/guide-types';

// Campagne 2027 (2026-11-23): what is official for 2027 (VA allowance for deaths in federal fiscal year
// 2027, Social Security lump sum, 2027 estate and gift exclusions of Rev. Proc. 2026-35), and the
// 2027 funeral cost, which nobody publishes in advance: an estimate, said so, with its method.

export default definePage({
  id: 'funeral-costs-2027',
  group: 'costs',
  order: 115,
  tool: { kind: 'mini:y2027' },
  related: ['funeral-costs-by-state', 'funeral-cost-inflation', 'va-burial-benefits', 'life-insurance-taxes'],
  sources: ['bls_cpi', 'census_ec', 'va_burial', 'ssa_cfr', 'irs_rp2635', 'irs_estate'],
  slug: 'funeral-costs-2027',
  nav: 'Funeral costs in 2027',
  card: 'The 2027 funeral cost estimated by state from the federal price index, and the VA, Social Security and estate tax figures for 2027.',
  title: 'Funeral Costs 2027: Estimate by State, VA and Estate Limits',
  description: 'Funeral costs 2027: average by state carried forward on the BLS funeral price index (an estimate), VA allowance for 2027 deaths and the 2027 estate exclusion.',
  h1: 'Funeral costs in 2027: the estimate by state and the official 2027 figures',
  intro: 'Pick a state to see its average funeral cost carried to mid-2027 on the federal funeral price index. The 2027 cost is an estimate; the VA, Social Security and estate tax figures below are the official ones for 2027.',
  resume: (h) => {
    const t = h.E.funeralTrend(), us = h.today('US'), us27 = h.E.grow(us, t, h.E.yearsTo2027Mid());
    const va = h.E.vaAllowance('nonService');
    return `No one publishes a funeral price for 2027 in advance: funeral homes set their own prices, and the federal funeral price index is published month by month. This page therefore carries today's figures forward and says so. Funeral homes, cemeteries and crematories took in ${h.m(us)} per death across the United States at ${h.month} prices; at the ${h.P.cpi.trendFrom}-${h.P.cpi.trendTo} pace of the funeral index, ${h.pc(t, 1)} a year, that becomes about ${h.m(us27)} by mid-2027, an estimate. The official figures are fixed already. For a veteran's death not caused by service between ${h.D.vaFrom} and September 30, 2027, the VA pays up to ${h.m(va.burial)} toward the burial and ${h.m(va.plot)} toward the plot; for a death caused by service, up to ${h.m(h.E.vaAllowance('service').total)}. Social Security still pays a one-time ${h.m(h.P.ssa.lumpSum)} to an eligible spouse or child. For deaths in 2027, the federal estate tax exclusion rises to ${h.m(h.P.estate2027.basicExclusion)}.`;
  },
  faqs: (h) => {
    const t = h.E.funeralTrend();
    return [
      { q: 'How much will a funeral cost in 2027?', a: `About ${h.m(h.E.grow(h.today('US'), t, h.E.yearsTo2027Mid()))} on average across the United States by mid-2027, counting every kind of funeral from a direct cremation to a full burial. That is an estimate: today's Census and BLS figure grown at the ${h.pc(t, 1)} yearly pace of the funeral price index. A single funeral can cost far less or far more; the price list of the funeral home is what counts.` },
      { q: 'What is the VA burial allowance for a death in 2027?', a: `For a death not caused by service from ${h.D.vaFrom} through September 30, 2027, the VA pays up to ${h.m(h.E.vaAllowance('nonService').burial)} for the burial and ${h.m(h.E.vaAllowance('nonService').plot)} for the plot, if a VA condition is met. The amounts change every October 1, so a death from October 1, 2027 will use new rates, not yet published.` },
      { q: 'Does the estate tax exclusion change in 2027?', a: `Yes. Revenue Procedure 2026-35 sets the basic exclusion at ${h.m(h.P.estate2027.basicExclusion)} for people dying in 2027, against ${h.m(h.P.estate.basicExclusion)} in ${h.P.year}, and the yearly gift exclusion at ${h.m(h.P.estate2027.annualGiftExclusion)} per person. Very few estates reach it, so a funeral or a life insurance payout rarely triggers federal estate tax.` },
    ];
  },
  body: (h) => {
    const t = h.E.funeralTrend(), yrs = h.E.yearsTo2027Mid();
    const rk = h.E.ranking();
    const pick = [...rk.slice(0, 5), ...rk.slice(-5)].map((x) => x.s);
    const rows = [['United States', h.m(h.today('US')), h.m(h.E.grow(h.today('US'), t, yrs))], ...pick.map((s) => [h.E.stateName(s), h.m(h.today(s)), h.m(h.E.grow(h.today(s), t, yrs))])];
    const va = h.E.vaAllowance('nonService');
    return `
<h2>Funeral costs 2027 by state, estimated</h2>
<p>The base is the ${h.src('census_ec', '2022 Economic Census')}: what funeral homes, cemeteries and crematories in each state took in, divided by the deaths of the year. The ${h.src('bls_cpi', 'BLS funeral price index')} brings it to ${h.month}, its latest month. To reach July 2027, the page applies the average yearly rise of the index from ${h.P.cpi.trendFrom} to ${h.P.cpi.trendTo}, ${h.pc(t, 1)}. The last column is an estimate made by this site, not a published figure; the real index for 2027 will differ, as it did in years of fast inflation.</p>
${h.table(['State', `Today (${h.month})`, 'Mid-2027, estimate'], rows, `Five most and five least expensive states. Average spending per death, every kind of funeral. Estimate: ${h.pc(t, 1)} a year from ${h.month} to July 2027.`, ['l', 'r', 'r'])}
<p>The other states are on the ${h.a('funeral-costs-by-state', 'state cost page')}, and the calculator above gives the 2027 estimate for any of them. The ${h.a('funeral-cost-inflation', 'inflation page')} shows the index year by year, including the years when funeral prices rose faster or slower than the trend used here.</p>

<h2>VA, Social Security and estate tax: the figures for 2027</h2>
<p>Unlike the cost, the help toward it is fixed in advance. The ${h.src('va_burial', 'VA burial allowance page')} sets amounts by date of death, reset each October 1; the amounts below cover deaths from ${h.D.vaFrom} to September 30, 2027, which takes in most of 2027. The Social Security lump sum is fixed in the regulation (${h.src('ssa_cfr', '20 CFR 404.390')}) and has not changed in decades. The estate figures come from ${h.src('irs_rp2635', 'Revenue Procedure 2026-35')}, the yearly list of inflation adjustments, released on November 5, 2026.</p>
${h.table(['Figure', 'For 2027'], [
    ['VA burial allowance, death not caused by service', h.m(va.burial)],
    ['VA plot allowance, death not caused by service', h.m(va.plot)],
    ['VA burial allowance, death caused by service', h.m(h.E.vaAllowance('service').total)],
    ['VA headstone or marker allowance', h.m(h.E.headstoneAllowance())],
    ['Social Security lump-sum death payment', h.m(h.P.ssa.lumpSum)],
    ['Federal estate tax basic exclusion', `<strong>${h.m(h.P.estate2027.basicExclusion)}</strong> (${h.m(h.P.estate.basicExclusion)} in ${h.P.year})`],
    ['Yearly gift exclusion, per person', `<strong>${h.m(h.P.estate2027.annualGiftExclusion)}</strong> (${h.m(h.P.estate.annualGiftExclusion)} in ${h.P.year})`],
  ], `VA amounts for deaths from ${h.D.vaFrom} to September 30, 2027. Estate and gift: Rev. Proc. 2026-35, calendar year 2027.`, ['l', 'r'])}
<p>The VA pays only when one of its conditions is met, for example a veteran on a VA pension or disability pay, or a death in VA care; the ${h.a('va-burial-benefits', 'VA burial page')} walks through them. The Social Security payment goes only to a spouse who lived with the person or to a child who can receive benefits on their record. A death on or after October 1, 2027 will use the VA amounts of the next federal fiscal year, which the VA has not published yet.</p>

<h2>What the 2027 figures leave to the family</h2>
<p>Set against the estimated 2027 average, the help is small. A veteran's family that qualifies for the full burial and plot allowance and the Social Security payment would have about ${h.m(va.total + h.P.ssa.lumpSum)} toward a bill near ${h.m(h.E.grow(h.today('US'), t, yrs))}; a family with no veteran has the ${h.m(h.P.ssa.lumpSum)} only, if it qualifies. The rest comes from savings, a prepaid plan or a small life insurance policy. The ${h.a('home', 'funeral cost calculator')} takes the state, the age and these payments together and gives the gap.</p>
<p>The estate tax rarely enters the picture: the 2027 exclusion is far above most estates, and a life insurance payout counts in the estate only when the person who died owned the policy. The ${h.a('life-insurance-taxes', 'life insurance tax page')} has the details and a calculator at the ${h.P.year} amounts. Funeral expenses paid from the estate are deductible on an estate tax return, which matters only for the few estates above the exclusion.</p>
`;
  },
});
