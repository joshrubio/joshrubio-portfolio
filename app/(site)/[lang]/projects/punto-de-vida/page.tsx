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
    Takeaways,
} from "@/components/case-study"

export const metadata = {
    title: "Punto de Vida - Church Website | Josh D. Rubio",
    description: "A website in Spanish, English, German and Arabic for an evangelical church in Benahadux, Almería, with a countdown to the Sunday service, light and dark themes and no database.",
}

const IMG = "/assets/imgs/projects/punto-de-vida"
const LIVE = "https://punto-de-vida-website.vercel.app"

export default function PuntoDeVida() {
    return (
        <ProjectPage>
            <ProjectHeader
                badge={{ label: "Visit Live Site", href: LIVE }}
                status="Live preview · some church details still pending · November 2026"
                title="Punto de Vida - Church Website"
                summary="A one-page front door for an evangelical church in Benahadux, Almería: who they are, what they believe, when they meet and how to get there, in four languages."
                meta={[
                    { label: "Role", value: "Design & Development" },
                    { label: "Client", value: "Iglesia Punto de Vida" },
                    { label: "Stack", value: "Next.js, Tailwind CSS, Framer Motion, GSAP" },
                    { label: "Languages", value: "ES · EN · DE · AR" },
                ]}
                hero={{ src: `${IMG}/screen-hero.webp`, alt: "Punto de Vida home page with the countdown to the Sunday service" }}
            />

            <ProjectBody>
                <Section title="1. Overview">
                    <Paragraph>
                        <strong>Punto de Vida is a mission point of FIEIDE, the Federation of Independent Evangelical Churches of Spain, and this site is the first thing a visitor sees before walking in.</strong> It has one job: answer the questions someone has before their first Sunday.
                    </Paragraph>
                    <Paragraph>
                        I designed and built it in Next.js: a single long page with the church, its pastors and team, its beliefs, meeting times, frequent questions and directions, plus separate pages for giving, the legal notice and privacy.
                    </Paragraph>
                </Section>

                <Section title="2. What It Needed to Do">
                    <Callout tone="danger" title="⚠️ What it needed to do">
                        <BulletList>
                            <li><strong>Say when and where</strong>, without making anyone search for it</li>
                            <li><strong>Welcome people who do not read Spanish</strong>, including readers of Arabic</li>
                            <li><strong>Look like a family, not a template</strong>, using the church&apos;s own photographs</li>
                            <li><strong>Collect nothing from visitors</strong>, since the church has no one to look after a database</li>
                            <li><strong>Stay easy to update</strong> when a time, a name or a photo changes</li>
                        </BulletList>
                    </Callout>
                    <Callout tone="success" title="✓ The approach">
                        <Paragraph>
                            <strong>A static site with its content in JSON files.</strong> No forms, no accounts, no CMS. What the church has not confirmed yet is shown as coming soon instead of being invented.
                        </Paragraph>
                    </Callout>
                    <ProcessSteps
                        steps={[
                            { label: "ARRIVE", hint: "Welcome and countdown" },
                            { label: "MEET", hint: "Church and team" },
                            { label: "PREPARE", hint: "Times and questions" },
                            { label: "VISIT", hint: "Address, call, map" },
                        ]}
                    />
                </Section>

                <Section title="3. The Page">
                    <Paragraph>
                        The hero is a slideshow of the church&apos;s own photos with one line in gold and a countdown below it. Further down, the pace slows: cream backgrounds, a serif for headings and large, calm sections.
                    </Paragraph>
                </Section>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-about.webp`, alt: "Who we are section", caption: "Who we are, with a rotating photo" },
                        { src: `${IMG}/screen-faq.webp`, alt: "Frequent questions accordion", caption: "Before you come: six questions" },
                    ]}
                />
                <Paragraph>
                    Meeting cards and value cards rest in a muted state and light up on hover, with a diagonal glint across them. A phone has no hover, so there the card at the middle of the screen is the one that lights up.
                </Paragraph>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-schedule.webp`, alt: "Meeting times, light theme", caption: "Meeting times, light theme" },
                        { src: `${IMG}/screen-schedule-dark.webp`, alt: "Meeting times, dark theme", caption: "The same section, dark theme" },
                    ]}
                />

                <Section title="4. The Countdown">
                    <Paragraph>
                        The most useful thing on the page is how long until the next service. It is calculated for the church&apos;s own time zone, so it is right for someone reading from Germany or Morocco, and it changes to a different message while the service is on.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/countdown.png`} alt="How the countdown to the Sunday service is calculated" caption="From a weekly slot to an exact instant" />

                <Section title="5. Four Languages">
                    <Paragraph>
                        Spanish is the default and has no prefix; English, German and Arabic live under <code>/en</code>, <code>/de</code> and <code>/ar</code>. Arabic mirrors the whole layout right to left with its own typeface, and the hero title animates by words instead of letters so the script stays joined.
                    </Paragraph>
                </Section>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-arabic.webp`, alt: "Meeting times in Arabic, right to left", caption: "Arabic, right to left" },
                        { src: `${IMG}/screen-german.webp`, alt: "Frequent questions in German", caption: "German" },
                    ]}
                />
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-mobile-hero.webp`, alt: "Hero on a phone", caption: "The hero on a phone", narrow: true },
                        { src: `${IMG}/screen-mobile-arabic.webp`, alt: "Arabic hero on a phone", caption: "In Arabic", narrow: true },
                        { src: `${IMG}/screen-mobile-menu.webp`, alt: "Phone menu with language and theme controls", caption: "Menu, language and theme", narrow: true },
                    ]}
                />
                <Figure src={`${IMG}/structure.png`} alt="From JSON files to the public site" caption="Where the content lives" />

                <Section title="6. Visiting and Giving">
                    <Paragraph>
                        The visit section gives the address, a button that opens Google Maps and another that calls. The embedded map does not load on its own: the visitor reads what Google will receive and presses a button. The giving page is ready for the transfer details, with a button to copy the account number, and says plainly that they are not published yet.
                    </Paragraph>
                </Section>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-visit.webp`, alt: "Map placeholder asking for consent", caption: "The map waits for consent" },
                        { src: `${IMG}/screen-giving.webp`, alt: "Giving page", caption: "Giving, before the bank details arrive" },
                    ]}
                />

                <Section title="7. Key Decisions">
                    <SubHeading>No database, no CMS</SubHeading>
                    <Paragraph>
                        Everything editable is in JSON, and the English, German and Arabic dictionaries are type-checked against the Spanish one. There is nothing to patch or back up. The cost is that a change goes through the repository, not through an admin screen.
                    </Paragraph>
                    <SubHeading>Privacy by leaving things out</SubHeading>
                    <Paragraph>
                        There are no forms, tracking cookies or analytics. The browser stores the light or dark choice, fonts are served from the site itself and Google is only contacted if the visitor asks for the map. The cost is that nobody can say how many people visit.
                    </Paragraph>
                    <SubHeading>Show what is missing</SubHeading>
                    <Paragraph>
                        Two groups have no confirmed day, the serving team has no names yet and the bank details are empty. The site labels each of these as coming soon, so it can be shared now and filled in without a redesign. The cost is that it looks unfinished in those places.
                    </Paragraph>
                    <SubHeading>Motion that can be switched off</SubHeading>
                    <Paragraph>
                        The title reveal, the parallax, the slideshow, the image reveals and the rolling digits all respect the reduced-motion setting of the device.
                    </Paragraph>
                </Section>

                <Section title="8. Outcome">
                    <StatTiles
                        items={[
                            { value: "4", label: "languages, one right to left" },
                            { value: "2", label: "themes, light and dark" },
                            { value: "6", label: "questions answered before a visit" },
                            { value: "0", label: "forms, accounts or databases" },
                        ]}
                    />
                    <Paragraph>
                        The screenshots show the live preview in English, German and Arabic. For the portfolio, the church&apos;s close-up photos were swapped for wide group shots.
                    </Paragraph>
                </Section>

                <Takeaways
                    items={[
                        { title: "Answer the first-visit questions", text: "When, where, what to wear and whether there is coffee matter more than a long history." },
                        { title: "A time zone is part of the content", text: "A countdown that uses the visitor's clock would be wrong for exactly the people who most need it." },
                        { title: "Honest placeholders ship sooner", text: "Labelling what is pending let the site go online while the church gathers the rest." },
                    ]}
                    next="Fill in the pending meeting times, team, contact channels and bank details, and move to the church's own domain."
                />

                <ProjectCTA
                    links={[
                        { label: "Visit Live Site", href: LIVE, icon: "ri-external-link-line" },
                        { label: "Ekklesias", href: "/projects/ekklesias" },
                        { label: "Discuss This Project", href: "/#contact", icon: "ri-arrow-right-line" },
                    ]}
                />
            </ProjectBody>
        </ProjectPage>
    )
}
