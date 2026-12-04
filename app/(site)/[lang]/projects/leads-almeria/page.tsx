import {
    BulletList,
    Callout,
    FeatureList,
    Figure,
    FigureGrid,
    Paragraph,
    ProcessSteps,
    ProjectBody,
    ProjectCTA,
    ProjectHeader,
    ProjectPage,
    Section,
    StatTiles,
    SubHeading,
    TableOfContents,
    Takeaways,
} from "@/components/case-study"

export const metadata = {
    title: "Leads Almería - Local Sales Tool | Josh D. Rubio",
    description: "A local tool for a small web studio that decides which business to visit next in Almería: scoring with a stated reason, a walking-distance map, follow-up, printable proposals and budgets.",
}

const IMG = "/assets/imgs/projects/leads-almeria"

const SECTIONS = [
    "1. Overview",
    "2. The Problem",
    "3. Who Is Worth Visiting",
    "4. Home and Map",
    "5. Preparing the Visit",
    "6. Proposals and Pricing",
    "7. Budgets and Follow-Up",
    "8. Key Decisions",
    "9. Outcome",
]

export default function LeadsAlmeria() {
    return (
        <ProjectPage>
            <ProjectHeader
                status="Internal tool · runs locally · not yet validated with sales · November 2026"
                title="Leads Almería - Local Sales Tool"
                summary="A sales desk for a small web studio: it ranks local businesses by how likely they are to need a website or a custom app, says why, and follows each one from first visit to signed budget."
                meta={[
                    { label: "Role", value: "Design & Development" },
                    { label: "Client", value: "Tentwright" },
                    { label: "Stack", value: "Python, Flask, SQLite, Leaflet" },
                    { label: "Interface", value: "Spanish" },
                ]}
                hero={{ src: `${IMG}/screen-home.webp`, alt: "Leads Almería home screen with fictional businesses, funnel and customer profile" }}
            />

            <ProjectBody>
                <TableOfContents items={SECTIONS} />

                <Section title={SECTIONS[0]}>
                    <Paragraph>
                        <strong>Leads Almería answers one question for Tentwright: which door should I knock on next?</strong> It gathers public listings of local businesses in the city, works out who each one is, scores the opportunity and turns that into a day of visits.
                    </Paragraph>
                    <Paragraph>
                        I designed and built it end to end. It is a Flask application over a SQLite file that runs on one computer, with plain HTML, CSS and JavaScript on top. The screenshots on this page use invented businesses, an invented walking base and example prices.
                    </Paragraph>
                </Section>

                <Section title={SECTIONS[1]}>
                    <Callout tone="danger" title="⚠️ A long list is not a sales plan">
                        <BulletList>
                            <li><strong>A city has thousands of businesses</strong> and one person can only visit a few a day</li>
                            <li><strong>Many cannot buy</strong>: chains, franchises and public bodies decide somewhere else</li>
                            <li><strong>A visit needs a reason</strong> that can be said in one sentence at the counter</li>
                            <li><strong>A price improvised on the spot</strong> is different every time</li>
                            <li><strong>Follow-ups get lost</strong> when they live in memory</li>
                        </BulletList>
                    </Callout>
                    <Callout tone="success" title="✓ One loop, from list to budget">
                        <Paragraph>
                            <strong>Rank, visit, record, propose.</strong> Every business has a score with its reason, a pitch for its kind of owner, a suggested price and a next action with a date.
                        </Paragraph>
                    </Callout>
                    <ProcessSteps
                        steps={[
                            { label: "RANK", hint: "Score and tier" },
                            { label: "PLAN", hint: "Close on foot" },
                            { label: "PITCH", hint: "Profile and proposal" },
                            { label: "FOLLOW", hint: "Funnel and budget" },
                        ]}
                    />
                </Section>

                <Section title={SECTIONS[2]}>
                    <Paragraph>
                        Before scoring, each listing is classified: independent, several sites under one owner, a franchise that decides for itself, chain, franchise, public body, institution or &quot;to review&quot;. Those that cannot be sold to are hidden, and a correction made by hand overrides the automatic answer.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/scoring.png`} alt="From a public listing to a scored and tiered business" caption="Classify first, score second" />
                <Paragraph>
                    The tiers separate two kinds of sale: A1 is a website with local SEO in sectors that can pay more, A2 is the quicker and cheaper version for high-volume trades, B is a custom system for businesses with several sites or repetitive operations, and C waits.
                </Paragraph>

                <Section title={SECTIONS[3]}>
                    <Paragraph>
                        Home shows how many businesses can be sold to, how they split into tiers, the funnel, the sectors where most businesses lack their own website and short visit lists: follow-ups due, each tier, those within a quarter of an hour on foot and those with good reviews and no site.
                    </Paragraph>
                    <Paragraph>
                        The map filters by sector, tier and distance. Walking time is an estimate from a base the user chooses (straight line plus a detour margin), enough to group visits without a routing service. Opening a business shows its score, the reason, an indicative price and its follow-up.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/screen-map.webp`} alt="Map with a business card open, using fictional businesses" caption="A business card on the map: score, reason, price and walking time" />
                <Figure src={`${IMG}/screen-sectors.webp`} alt="Sector comparison table" caption="Sectors compared, to choose where to spend the week" />

                <Section title={SECTIONS[4]}>
                    <Paragraph>
                        A score does not help in front of the owner, so there are 27 customer profiles with an avatar drawn in code. Each one can be read wearing four &quot;hats&quot;: what to say and which objections to expect, what to offer, how much that profile weighs in the business, and who decides and what hurts day to day.
                    </Paragraph>
                </Section>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-profile-sales.webp`, alt: "Customer profile, sales view", caption: "Sales: the 30-second script", narrow: true },
                        { src: `${IMG}/screen-profile-product.webp`, alt: "Customer profile, product view", caption: "Product: user stories and offer", narrow: true },
                        { src: `${IMG}/screen-profile-strategy.webp`, alt: "Customer profile, strategy view", caption: "Strategy: weight and tiers", narrow: true },
                        { src: `${IMG}/screen-profile-client.webp`, alt: "Customer profile, daily life view", caption: "Their day: who decides and what hurts", narrow: true },
                    ]}
                />

                <Section title={SECTIONS[5]}>
                    <Paragraph>
                        One button turns a business into a printable proposal with what was observed about it and two exclusive options, a website with local SEO or a custom tool, plus work phases and how the improvement would be measured. Discount plans, payment in one go or instalments and optional upkeep recalculate on the page, and proposals can also be produced in batches.
                    </Paragraph>
                </Section>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-proposal.webp`, alt: "Printable proposal for a fictional business", caption: "What was observed, then the choice" },
                        { src: `${IMG}/screen-proposal-options.webp`, alt: "Option A of the proposal with its services and phases", caption: "Option A: services and phases" },
                    ]}
                />
                <Figure src={`${IMG}/pricing.png`} alt="Four steps behind a suggested price" caption="How the suggested price is built" />
                <Figure src={`${IMG}/screen-pricing.webp`} alt="Price calculator with example ranges" caption="A calculator that shows every step (example prices)" />

                <Section title={SECTIONS[6]}>
                    <Paragraph>
                        Each business moves through new, contacted, meeting, proposal, won or discarded, with notes, a next action and its date. Discarding asks for a reason and winning records the amount, so that after enough visits the data can say which assumptions were wrong. The list can be exported to CSV, with spreadsheet formulas neutralised.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/funnel.png`} alt="How a budget state updates the sales funnel" caption="Budget and funnel stay in step" />
                <Figure src={`${IMG}/screen-budgets.webp`} alt="Budgets list with states and totals, example data" caption="Budgets with their number, plan, totals and state" />

                <Section title={SECTIONS[7]}>
                    <SubHeading>Explain every number</SubHeading>
                    <Paragraph>
                        Scores keep a written reason and prices show their steps. The cost is that the rules have to stay simple enough to be written down.
                    </Paragraph>
                    <SubHeading>Local, with one file</SubHeading>
                    <Paragraph>
                        The server only listens on the same computer and stops itself after half an hour without requests. There is nothing to host or secure online, and the cost is that there is no login and no use from a phone on the street. A server deployment is written down as a plan, not built.
                    </Paragraph>
                    <SubHeading>A person has the last word</SubHeading>
                    <Paragraph>
                        Classification from a name, a phone number and a web address will be wrong sometimes. Doubtful cases are marked for review and manual corrections survive recalculation.
                    </Paragraph>
                    <SubHeading>Teach the tool from inside</SubHeading>
                    <Paragraph>
                        Each page opens a short guided tour the first time, figures have tooltips and there is a guide page with the legal cautions for visits and cold contact.
                    </Paragraph>
                </Section>

                <Section title={SECTIONS[8]}>
                    <StatTiles
                        items={[
                            { value: "1,628", label: "businesses in the city that can be sold to" },
                            { value: "27", label: "customer profiles" },
                            { value: "4", label: "tiers, each with a reason" },
                            { value: "2", label: "offers per proposal" },
                        ]}
                    />
                    <FeatureList
                        items={[
                            { title: "What it does today", text: "Ranks the city, plans visits, tracks follow-ups and produces proposals and numbered budgets." },
                            { title: "What it does not prove", text: "There are no sales yet to check the score against, and the price factors are unvalidated assumptions." },
                        ]}
                    />
                </Section>

                <Takeaways
                    items={[
                        { title: "Rank by what can be bought", text: "A visit to a chain branch is wasted however high it scores, so those are removed before anything is ranked." },
                        { title: "A score is a hypothesis", text: "Until visits produce results it only orders the work, and the page should say so." },
                        { title: "Design for the doorstep", text: "The useful output is a sentence, a price and a reason, not a dashboard." },
                    ]}
                    next="Make the first visits, record why each one goes the way it does and correct the weights and prices with that evidence."
                />

                <ProjectCTA
                    links={[
                        { label: "More Work", href: "/work" },
                        { label: "Discuss This Project", href: "/#contact", icon: "ri-arrow-right-line" },
                    ]}
                />
            </ProjectBody>
        </ProjectPage>
    )
}
