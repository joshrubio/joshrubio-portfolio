import {
    BulletList,
    Callout,
    Figure,
    FigureGrid,
    Paragraph,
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
    title: "Lectr - PDF Reader and Annotator | Josh D. Rubio",
    description: "A personal fork of LeedPDF by Rudi K, turned into a local-first reading app: a permanent library, book view, better margin notes, a reading progress game and a Windows build.",
}

const IMG = "/assets/imgs/projects/lectr"
const UPSTREAM = "https://github.com/rudi-q/leed_pdf_viewer"

const SECTIONS = [
    "1. Overview",
    "2. Where It Comes From",
    "3. A Library That Remembers",
    "4. Reading",
    "5. Writing in the Margins",
    "6. Progress You Can See",
    "7. Two Bugs Worth Telling",
    "8. Key Decisions",
    "9. Outcome",
]

export default function Lectr() {
    return (
        <ProjectPage>
            <ProjectHeader
                status="Personal fork of LeedPDF · runs locally · November to December 2026"
                title="Lectr - PDF Reader and Annotator"
                summary="An open-source PDF annotator turned into a place to read: books stay in a local library, the app remembers where you were and a quiet game makes the habit visible."
                meta={[
                    { label: "Role", value: "Fork: design & development" },
                    { label: "Based on", value: "LeedPDF by Rudi K" },
                    { label: "Stack", value: "SvelteKit, TypeScript, PDF.js, Electron" },
                    { label: "Runs on", value: "Web build and Windows" },
                ]}
                hero={{ src: `${IMG}/screen-library.webp`, alt: "Lectr library with sample books and the reading progress sidebar" }}
            />

            <ProjectBody>
                <TableOfContents items={SECTIONS} />

                <Section title={SECTIONS[0]}>
                    <Paragraph>
                        <strong>Lectr is the PDF reader I wanted for long reading: open a book once, find it again where you left it and write in it freely.</strong> It started as a fork of LeedPDF, an annotation tool, and I rebuilt the reading side around it.
                    </Paragraph>
                    <Paragraph>
                        The books in these screenshots are invented samples with filler text, and the reading history shown with them is example data.
                    </Paragraph>
                </Section>

                <Section title={SECTIONS[1]}>
                    <Paragraph>
                        The annotation engine is not mine. <a href={UPSTREAM} target="_blank" rel="noopener noreferrer">LeedPDF</a> by Rudi K and its contributors provides the drawing tools, text and sticky notes, stamps, templates, merging and export, under the AGPL-3.0 license, which Lectr keeps.
                    </Paragraph>
                    <Callout tone="danger" title="⚠️ What did not fit how I read">
                        <BulletList>
                            <li><strong>An opened PDF was only kept for two hours</strong>, so a book had to be found on disk again</li>
                            <li><strong>Annotations could stop saving silently</strong> once the browser&apos;s small storage filled up</li>
                            <li><strong>The home screen served a product</strong>: promos, banners and online services</li>
                            <li><strong>Notes had a hard size limit</strong> and a font size the app chose for you</li>
                        </BulletList>
                    </Callout>
                    <Callout tone="success" title="✓ The direction of the fork">
                        <Paragraph>
                            <strong>Keep the annotating, remove the online layer, add the reading.</strong> Documents, annotations and progress stay on the machine.
                        </Paragraph>
                    </Callout>
                </Section>
                <Figure src={`${IMG}/fork.png`} alt="What was kept from LeedPDF, what was removed and what was added" caption="Inherited, removed and added" />

                <Section title={SECTIONS[2]}>
                    <Paragraph>
                        The home screen is now the library. Each book shows its first page, how far you are, time read, notes, highlights and pace, and opens on the page where it was closed. Removing a book from the list keeps its annotations.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/storage.png`} alt="How books and annotations are stored" caption="One key ties a file to its notes" />
                <Figure src={`${IMG}/screen-library-dark.webp`} alt="The library in the dark theme" caption="The same library in the dark theme" />

                <Section title={SECTIONS[3]}>
                    <Paragraph>
                        A two-page view lays the book open (cover alone, then facing pages), the side panel offers the chapters that the PDF already carries, zoom grows from the centre of the window and an optional paper grain takes the glare off without changing colours.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/screen-spread.webp`} alt="Two-page view with highlights and a sticky note" caption="Book view: the page you write on stays interactive" />
                <Figure src={`${IMG}/screen-chapters.webp`} alt="Chapter list next to the page" caption="Chapters, with the current one marked" />

                <Section title={SECTIONS[4]}>
                    <Paragraph>
                        Sticky notes and text notes can now grow up to the page, with text that scales along, and be styled word by word with bold, underline and colour. The exported PDF uses the same layout rules as the screen. Pencil, highlighter and note settings are remembered between sessions.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/screen-notes.webp`} alt="A resized sticky note with its formatting bar" caption="The formatting bar appears next to the note" />

                <Section title={SECTIONS[5]}>
                    <Paragraph>
                        Reading earns experience, with extra for notes, highlights and pages. On top of that there are daily and weekly quests (the daily ladder climbs to two hours), streaks, multipliers capped at three times, 56 literary badges and 10 animated avatars. While reading, the panel is hidden until the trophy button asks for it.
                    </Paragraph>
                </Section>
                <Figure src={`${IMG}/progress.png`} alt="How active reading becomes experience and goals" caption="From attentive minutes to the next goal" />
                <Figure src={`${IMG}/screen-progress.webp`} alt="Quests, badges and avatars tabs" caption="Quests, badges and avatars" />
                <FigureGrid
                    images={[
                        { src: `${IMG}/screen-dark.webp`, alt: "Progress panel over the book in the dark theme", caption: "Progress opened over a book" },
                        { src: `${IMG}/screen-library.webp`, alt: "Library sidebar with level, streak and daily goal", caption: "Level, streak and today's goal at home" },
                    ]}
                />

                <Section title={SECTIONS[6]}>
                    <SubHeading>Progress that reset itself</SubHeading>
                    <Paragraph>
                        Opening a second book in the same session inherited the page count of the first, jumped before the new file had loaded and then saved page one over the real position. The viewer now clears its state when closed, waits for the document and saves pending progress before the window closes.
                    </Paragraph>
                    <SubHeading>Highlights that drifted</SubHeading>
                    <Paragraph>
                        Resuming on a later page could skip the first render, leaving the page at one scale while the app believed another, so new marks reappeared shifted. The document now stays loading until its first render at the final scale is done. Both fixes came with desktop regression scripts.
                    </Paragraph>
                </Section>

                <Section title={SECTIONS[7]}>
                    <SubHeading>Local first</SubHeading>
                    <Paragraph>
                        No account and no server. The cost is that a library lives on one machine, and the web and desktop versions each keep their own.
                    </Paragraph>
                    <SubHeading>Electron over a local server</SubHeading>
                    <Paragraph>
                        The Windows app serves the static build through a private protocol, so there is no port to open and no browser to launch. The cost is a much larger download than the web page it wraps.
                    </Paragraph>
                    <SubHeading>Rename without losing anything</SubHeading>
                    <Paragraph>
                        The project went from LeedPDF to Leed and then Lectr, while storage keys and the data folder kept their old names so existing books and notes carry over.
                    </Paragraph>
                </Section>

                <Section title={SECTIONS[8]}>
                    <StatTiles
                        items={[
                            { value: "20", label: "commits on top of LeedPDF v2.35.0" },
                            { value: "56", label: "badges to earn" },
                            { value: "10", label: "animated avatars" },
                            { value: "2", label: "ways to run it: web and Windows" },
                        ]}
                    />
                    <Paragraph>
                        Lectr is a personal tool, not a published product: my copy of the repository is private and there is no public build.
                    </Paragraph>
                </Section>

                <Takeaways
                    items={[
                        { title: "Forking is a design decision", text: "Deciding what to remove shaped the app as much as deciding what to add." },
                        { title: "Never lose the reader's work", text: "Storage limits and load order are invisible until they erase something that took hours." },
                        { title: "Reward attention, not open tabs", text: "Counting only active time keeps the progress numbers meaningful to the one person reading them." },
                    ]}
                    next="Use it on real long reads and adjust the quests and multipliers to what actually keeps the habit going."
                />

                <ProjectCTA
                    links={[
                        { label: "Original LeedPDF", href: UPSTREAM, icon: "ri-external-link-line" },
                        { label: "More Work", href: "/work" },
                        { label: "Discuss This Project", href: "/#contact", icon: "ri-arrow-right-line" },
                    ]}
                />
            </ProjectBody>
        </ProjectPage>
    )
}
