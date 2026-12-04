import {
    BulletList,
    Callout,
    Carousel,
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
    title: "Ekklesias - Member Registration for Churches | Josh D. Rubio",
    description: "A multi-church member registry: people sign up from their phone with an NFC card or a QR code, grant each permission separately, and the church team follows up from its own panel.",
}

const IMG = "/assets/imgs/projects/ekklesias"
const REPO = "https://github.com/joshrubio/ekklesias"
const LIVE = "https://ekklesias.vercel.app"

const SECTIONS = [
    "1. Overview",
    "2. The Problem",
    "3. Signing Up",
    "4. Consent",
    "5. The Team's Panel",
    "6. One Platform, Many Churches",
    "7. Who Sees What",
    "8. Key Decisions",
    "9. Outcome and Limits",
]

export default function Ekklesias() {
    return (
        <ProjectPage>
            <ProjectHeader
                badge={{ label: "View on GitHub", href: REPO }}
                status="MVP for demonstrations · fictional data only · November 2026"
                title="Ekklesias - Member Registration for Churches"
                summary="Someone taps a card or scans a code, introduces themselves in a minute and chooses what to share. The church team learns who arrived, who invited them and how they want to hear back."
                meta={[
                    { label: "Role", value: "Design & Development" },
                    { label: "Type", value: "Multi-tenant web app" },
                    { label: "Stack", value: "Next.js, Supabase, Postgres, Tailwind CSS" },
                    { label: "Languages", value: "ES · EN · DE · AR" },
                ]}
                hero={{ src: `${IMG}/screen-landing.webp`, alt: "Ekklesias landing page" }}
            />

            <ProjectBody>
                <TableOfContents items={SECTIONS} />

                <Section title="1. Overview">
                    <Paragraph>
                        <strong>Ekklesias is a membership register for churches, built so that nobody who walks in gets lost between the first visit and the first hello.</strong> It keeps the person, the permissions they gave and the link to whoever invited them.
                    </Paragraph>
                    <Paragraph>
                        I designed and built it as one platform for several churches. Visitors never create an account: they register from a phone and later change their choices through a link. Only the church team signs in.
                    </Paragraph>
                </Section>

                <Section title="2. The Problem">
                    <Callout tone="danger" title="⚠️ The Problem">
                        <BulletList>
                            <li><strong>People arrive because someone invited them</strong>, and that connection is easy to lose</li>
                            <li><strong>Church membership is special category data</strong> under Article 9 of the GDPR, so a spreadsheet of names is a real liability</li>
                            <li><strong>Permission to email is not permission to WhatsApp</strong>, publish a photo or show a phone number to a group leader</li>
                            <li><strong>A visitor will not install an app</strong> or invent a password to say hello</li>
                        </BulletList>
                    </Callout>
                    <Callout tone="success" title="✓ The Solution">
                        <Paragraph>
                            <strong>A phone form behind a personal link, with every permission recorded as its own dated event and the access rules enforced by the database.</strong>
                        </Paragraph>
                    </Callout>
                    <ProcessSteps
                        steps={[
                            { label: "TAP", hint: "NFC card or QR code" },
                            { label: "REGISTER", hint: "A short form on the phone" },
                            { label: "CHOOSE", hint: "Seven separate permissions" },
                            { label: "WELCOME", hint: "The team follows up" },
                        ]}
                    />
                </Section>

                <Section title="3. Signing Up">
                    <Paragraph>
                        Each member gets a personal link, <code>/m/code</code>, to invite others, and the form greets the next person with who invited them. A general link per church, <code>/r/church</code>, serves posters and social media and asks how they found it, with &quot;on my own&quot; as an answer. Both links record whether the visit came from NFC, QR or a plain link.
                    </Paragraph>
                    <Paragraph>
                        Name, email, mobile and birth date are required; address and baptism are optional and say so. No box arrives ticked. A repeated email gets the same thank-you screen, so the form never reveals who is already registered.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/registration.png`} alt="From an NFC card to a saved record" caption="From a tap to one consistent record" />
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-church-lifepoint.webp`, alt: "Church welcome page on a phone", caption: "1. The church's welcome page", narrow: true },
                        { src: `${IMG}/screen-form.webp`, alt: "Registration form", caption: "2. A short form", narrow: true },
                        { src: `${IMG}/screen-permissions.webp`, alt: "Permissions, all unticked", caption: "3. Permissions, none ticked", narrow: true },
                    ]}
                />
                <Paragraph>
                    The screenshots are in Spanish, the demo&apos;s default, and use fictional churches and members. A child under 14 needs a parent or guardian: the guardian receives a single-use email in the child&apos;s language and confirms or rejects with a button. Until then none of the child&apos;s permissions take effect and leaders do not see them. An administrator can resend the email or record a confirmation made in person.
                </Paragraph>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-thanks.webp`, alt: "Thank-you page with a personal link and QR code", caption: "A personal link and QR to invite others", narrow: true },
                        { src: `${IMG}/screen-guardian.webp`, alt: "Guardian confirmation page", caption: "The guardian confirms or rejects", narrow: true },
                        { src: `${IMG}/screen-preferences.webp`, alt: "Preferences page opened from a link", caption: "Preferences, without a password", narrow: true },
                    ]}
                />

                <Section title="4. Consent">
                    <Paragraph>
                        The seven permissions are membership data, the privacy policy, email, WhatsApp, SMS, visibility to leaders and use of photos. The first two are required to register and the other five are optional. The legal texts are versioned per language, and each answer points at the exact version the person read. Publishing a new text never rewrites an old one.
                    </Paragraph>
                    <FeatureList
                        items={[
                            { title: "Preferences without a password", text: "A short-lived link opens a page to change email, WhatsApp, SMS, visibility and photos. Only real changes are recorded." },
                            { title: "Unsubscribe that survives link scanners", text: "Opening the link does nothing; a confirm button withdraws every channel, so a mail scanner cannot unsubscribe anyone." },
                            { title: "Data rights", text: "A public form takes access, rectification, erasure, portability and objection requests. They reach the panel with a one-month deadline and a JSON download of the person's data." },
                            { title: "Erasure with proof", text: "Erasing anonymises the member and revokes everything, and keeps the consent history without identity. A legal review still has to confirm that choice." },
                        ]}
                    />
                </Section>
                <Figure src={`${IMG}/consent.png`} alt="The life of a permission" caption="A permission from sign-up to erasure" />

                <Section title="5. The Team's Panel">
                    <Paragraph>
                        Administrators get a member list with search and a filter by permission, a record per person with who invited them, whom they invited and the full consent history, a CSV export protected against spreadsheet formulas, the data rights inbox, church settings and user management. They can print or download QR codes and, on Chrome for Android, write an NFC tag from the panel. Opening a member record and exporting are written to an access log.
                    </Paragraph>
                </Section>
                <Carousel
                    images={[
                        { src: `${IMG}/screen-admin-members.webp`, alt: "Member list in the admin panel", caption: "1. The member list, with search and a permission filter" },
                        { src: `${IMG}/screen-admin-member.webp`, alt: "Member record", caption: "2. A record: who invited them and whom they invited" },
                        { src: `${IMG}/screen-admin-qr.webp`, alt: "Member QR code and NFC tag", caption: "3. Their QR code and NFC tag" },
                        { src: `${IMG}/screen-admin-history.webp`, alt: "Consent history of a member", caption: "4. The consent history, with the text version and origin" },
                        { src: `${IMG}/screen-admin-requests.webp`, alt: "Data rights requests inbox", caption: "5. Data rights requests and their deadline" },
                    ]}
                    interval={6000}
                />
                <Paragraph>
                    All members shown are fictional, and the panel is in Spanish only for now.
                </Paragraph>

                <Section title="6. One Platform, Many Churches">
                    <Paragraph>
                        Each church has its own data, team and look: a logo, a main and an accent colour, one of nine heading fonts and light or dark pages. The colours are adjusted automatically so that a pale or very dark choice stays visible.
                    </Paragraph>
                </Section>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-church-lifepoint.webp`, alt: "Lifepoint welcome page, light", caption: "Lifepoint, light", narrow: true },
                        { src: `${IMG}/screen-church-betel.webp`, alt: "Betel welcome page, dark", caption: "Betel, dark", narrow: true },
                        { src: `${IMG}/screen-church-montesion.webp`, alt: "Monte Sion welcome page", caption: "Monte Sion, its own colour and font", narrow: true },
                    ]}
                />
                <Figure src={`${IMG}/screen-admin-editor.webp`} alt="Style editor with a live preview" caption="The style editor previews the result before saving" />
                <Paragraph>
                    The product page and the public forms are in Spanish, English, German and Arabic, with Arabic laid out right to left. The card links carry no language: it comes from the browser, can be changed and is remembered, so one printed card works for everyone.
                </Paragraph>
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-landing-steps.webp`, alt: "How it works section", caption: "How it works, on the product page" },
                        { src: `${IMG}/screen-landing-ar.webp`, alt: "Landing page in Arabic", caption: "The same page in Arabic" },
                    ]}
                />

                <Section title="7. Who Sees What">
                    <Paragraph>
                        Public forms go through the server, which calls Postgres functions with a key the browser never receives. The panel queries as the signed-in person, so row level security decides what comes back. Leaders see only members who agreed to be visible, and no consent history. A database trigger keeps every church with at least one administrator.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/security.png`} alt="Public and team access paths" caption="Two paths in, both decided by the database" />

                <Section title="8. Key Decisions">
                    <SubHeading>Security in the database, not in the pages</SubHeading>
                    <Paragraph>
                        A mistake in a page cannot show one church another church&apos;s people, because the policies and composite keys refuse it. The cost is that rules are written in SQL and need their own tests.
                    </Paragraph>
                    <SubHeading>Consent as an append-only log</SubHeading>
                    <Paragraph>
                        &quot;Did this person agree, to what wording, and when?&quot; has an answer. The cost is that the current state is a view over the history instead of a column to read.
                    </Paragraph>
                    <SubHeading>Rate limits inside Postgres</SubHeading>
                    <Paragraph>
                        Sign-up, rights requests, preference links and login are limited with a sliding window stored in the database, keyed by salted hashes, with no extra service. A shared wifi network counts as one connection, so the sign-up limit is deliberately generous.
                    </Paragraph>
                    <SubHeading>No lock to one host</SubHeading>
                    <Paragraph>
                        Plain Next.js, Postgres and SMTP, with everything configured through environment variables, so the mail provider or the host can change without rewriting the app.
                    </Paragraph>
                </Section>

                <Section title="9. Outcome and Limits">
                    <StatTiles
                        items={[
                            { value: "7", label: "separate permissions" },
                            { value: "4", label: "languages for visitors" },
                            { value: "12", label: "database migrations" },
                            { value: "111", label: "database checks passing" },
                        ]}
                    />
                    <FeatureList
                        items={[
                            { title: "Not for real data yet", text: "The legal texts are drafts pending a legal review, and a verified mail domain, backups and EU hosting come first." },
                            { title: "Not built yet", text: "Messaging by email, WhatsApp or SMS, groups, push notifications and billing. The product page marks messaging as coming soon." },
                            { title: "What is online", text: "The product page is public. The demo church runs on a local setup." },
                            { title: "My part", text: "The product design, the database and its security rules, the public forms, the panel, the branding system, the product page and the translations setup, alone." },
                        ]}
                    />
                </Section>

                <Takeaways
                    items={[
                        { title: "Privacy shapes the data model", text: "Separate, versioned, dated permissions are a table design, not a line of small print." },
                        { title: "The invitation is the valuable link", text: "Knowing who brought whom is what turns a list into follow-up." },
                        { title: "Say what a demo is not", text: "Marking drafts, fictional data and unbuilt features keeps the next step clear." },
                    ]}
                    next="Complete the legal review, then send news to the people who agreed to each channel."
                />

                <ProjectCTA
                    links={[
                        { label: "View Source Code", href: REPO, icon: "ri-github-fill" },
                        { label: "Visit Product Page", href: LIVE, icon: "ri-external-link-line" },
                        { label: "Punto de Vida", href: "/projects/punto-de-vida" },
                        { label: "Discuss This Project", href: "/#contact", icon: "ri-arrow-right-line" },
                    ]}
                />
            </ProjectBody>
        </ProjectPage>
    )
}
