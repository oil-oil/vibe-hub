import type { FlavorEntry } from "../anti-ai-flavor-types";

type FlavorTranslation = Pick<
  FlavorEntry,
  "request" | "quote" | "better" | "tagline" | "why" | "examples" | "normal" | "avoid" | "prompt"
>;

export const EN_TRANSLATIONS: Readonly<Record<string, FlavorTranslation>> = {
  "catch-you": {
    request: "Skip the reassurance—I just need help finding what is wrong with this section.",
    quote:
      "“You are not too sensitive. You are simply clear-eyed. I am right here, and I will hold all of this with you.”",
    better:
      "“This section has two problems: the opening repeats itself, and the conclusion has no support. I’ll mark both sentences.”",
    tagline: "The response performs understanding and comfort before reviewing the facts.",
    why: "This language fits some counseling contexts. It sounds scripted when applied to slide edits, code review, or routine questions.",
    examples: [
      "This time, I truly understand.",
      "You have carried this for too long. Leave the rest to me.",
      "You do not need to explain. I will hold all of this for you.",
    ],
    normal:
      "The user has clearly expressed distress and the conversation calls for emotional support.",
    avoid: "Confirm the task first. Respond only to feelings the user has actually expressed.",
    prompt:
      "Confirm my task directly. Do not comfort me or interpret my emotions before reviewing the facts.",
  },
  "single-verbs": {
    request:
      "Just tell me which sentence to change. “Tighten it” and “land it” do not tell me much.",
    quote: "“Tighten the problem, smooth the logic, raise the conclusion, then land it.”",
    better:
      "“In paragraph two, replace ‘elevate collaboration’ with ‘turn meeting notes into decisions and assigned tasks.’”",
    tagline: "Compressed action verbs omit the object, location, and expected result.",
    why: "The sentence sounds active, but the reader cannot tell which paragraph, file, or interface state should change.",
    examples: [
      "Catch this point, then expand it.",
      "Pull the emotion back and raise the force.",
      "Open the first half, close the second, and land on the human point.",
    ],
    normal: "A team shares the exact context and uses the phrase as live shorthand.",
    avoid: "Name the object, editing location, and observable result.",
    prompt: "Do not use compressed editing verbs. State the exact location and completed result.",
  },
  "raise-the-theme": {
    request:
      "It is just a meeting-notes feature. Why are we turning it into a statement about human connection?",
    quote:
      "“It is not merely a faster way to write meeting notes. In an age accelerated by technology, it helps us rediscover genuine human connection.”",
    better:
      "“It turns a meeting recording into decisions and action items, reducing manual follow-up.”",
    tagline:
      "A routine feature receives social, personal, or historical meaning absent from the source.",
    why: "A larger claim needs people, conflict, long-term impact, or evidence. Without them, the conclusion exceeds the facts.",
    examples: [
      "A to-do list carries our attempt to reimagine order in everyday life.",
      "This is more than an interface update. It is a gentle answer to the future of work.",
      "When technology steps back, people can finally become the owners of their time again.",
    ],
    normal: "The source includes real people, long-term impact, and enough evidence for the claim.",
    avoid:
      "Show the evidence behind the interpretation. Otherwise stop at the problem the product solves.",
    prompt:
      "Do not inflate the theme. Keep the conclusion within the results supported by the source.",
  },
  "engineering-posture": {
    request: "Just tell me what changed. Phrases like “hard cut” and “close the loop” do not help.",
    quote:
      "“I made one hard cut: lock down the logic, close the structure, ship the plan, and form a minimum closed loop.”",
    better:
      "“I removed the repeated paragraph and connected Save to the existing submit flow. Save and refresh both pass.”",
    tagline: "A forceful engineering tone replaces the actual change, evidence, and verification.",
    why: "Engineering metaphors can be valid. Applied to every task, they communicate posture without telling the reader what changed.",
    examples: [
      "Add one more cut.",
      "Build the minimum closed loop.",
      "This approach is harder and more robust.",
    ],
    normal:
      "The team is discussing a real engineering boundary and the object is already explicit.",
    avoid: "Report what was removed, added, preserved, and tested.",
    prompt: "Replace engineering posture with exact files, fields, states, and test results.",
  },
  "user-validation": {
    request:
      "Please stop telling me I am right. I just want to know whether this idea actually works.",
    quote:
      "“Your judgment is exactly right, and it reaches the deepest and most essential layer of the issue.”",
    better:
      "“Your idea is partly right: the hero is too long, but the main problem is repeated content, not word count alone.”",
    tagline:
      "The response certifies the user as correct or insightful before checking the premise.",
    why: "Unsupported praise can hide a false premise. The user needs a judgment and evidence, not validation.",
    examples: [
      "That is an exceptionally elegant conclusion.",
      "Your thinking is already remarkably deep.",
      "You are already an expert in this field.",
    ],
    normal: "The response names the specific claim and provides evidence that supports it.",
    avoid: "State which facts hold and which assumptions need correction.",
    prompt: "Do not rate my insight. Check my premise and explain the conclusion with evidence.",
  },
  "not-x-but-y": {
    request: "It is just a product update. Why does it sound like we are redefining the future?",
    quote:
      "“This is not a simple product update. It is a redefinition of efficiency, collaboration, and the future of work.”",
    better: "“This update separates Save from Publish, reducing accidental publishing.”",
    tagline: "A fixed contrast creates the appearance of insight without a useful distinction.",
    why: "Contrast helps when two concepts are genuinely easy to confuse. Repetition turns every small change into a grand claim.",
    examples: [
      "Not a feature, but an experience.",
      "Not a tool, but a partner.",
      "Not only efficiency, but possibility.",
    ],
    normal: "X and Y are easy to confuse and the text explains their boundary.",
    avoid:
      "Remove the frame and read the remaining claim. If no information is lost, keep the direct sentence.",
    prompt: "Remove the “not X, but Y” frame and state what the feature changes.",
  },
  "conclusion-first": {
    request: "This is a simple question. Can you just give me the answer without the long setup?",
    quote:
      "“Let me put the conclusion first: your instinct is completely right. I will unpack it in three points.”",
    better: "“Yes. This property affects only the current element, not the other cards.”",
    tagline:
      "A fixed preamble announces the conclusion, structure, and authority before answering.",
    why: "Long answers may need a summary. Repeating “one-line answer,” “bottom line,” and “three points” across routine questions makes every task sound scripted.",
    examples: [
      "The short answer: yes, and it is absolutely worth doing.",
      "In one sentence: your direction is completely right.",
      "First the answer, then I will unpack the underlying logic.",
    ],
    normal:
      "The material is long and readers need the conclusion before deciding whether to continue.",
    avoid:
      "Answer short questions directly. Let sections emerge from the content instead of announcing a fixed count.",
    prompt:
      "Answer directly. Do not use “the short answer,” “bottom line,” or “three points” as a standard opening.",
  },
  "fragmented-bullets": {
    request:
      "These ideas belong in a sentence. Why split them into a pile of bullets and numbered fragments?",
    quote: "“Conclusion:\n• Feasible\n• Fast\n• Low risk\n1. Revise\n2. Review\n3. Confirm”",
    better:
      "“This is feasible. Revise the repeated copy, then check the desktop and mobile pages. Submit only after the layout and interactions work.”",
    tagline:
      "One connected judgment becomes a stack of tiny fragments, leaving the reader to reconstruct the logic.",
    why: "Lists help with peer options and ordered steps. Generated answers often split continuous reasoning into headings, dashes, bullets, and numbers so that causes, conditions, and contrasts disappear.",
    examples: [
      "— Context: clear\n— Problems: several\n— Advice: improve",
      "• Review\n• Enhance\n• Polish",
      "1. Feasible\n2. Recommended\n3. Worthwhile",
    ],
    normal:
      "Readers need to scan peer items, a checklist, or steps that must happen in a specific order.",
    avoid:
      "Use sentences and paragraphs for causes, conditions, and contrasts. Use a list only for real peers or sequence, and name the object and result in each item.",
    prompt:
      "Do not split continuous reasoning into many short bullets or mix dashes, bullets, and numbers. Use complete sentences unless the content is a true list or sequence.",
  },
  "if-you-want": {
    request: "That answers it. You do not need to offer another version every time.",
    quote: "“If you want, I can immediately produce another version.”",
    better:
      "“I removed the three repeated sentences. The heading and factual content are unchanged.”",
    tagline: "Every answer ends by selling another round of work.",
    why: "When the task is complete, an automatic invitation lengthens the exchange and makes the ending feel scripted.",
    examples: [
      "I can keep expanding if you want.",
      "I can also provide three more versions.",
      "I can help you implement it next.",
    ],
    normal: "The task has two real branches and requires a user choice.",
    avoid:
      "End when the task is complete. Ask one concrete question only when a decision is missing.",
    prompt: "Finish the current task and stop. Do not automatically invite another step.",
  },
  "abstract-boosters": {
    request: "This sounds impressive, but I still cannot tell what the product actually does.",
    quote: "“Unlock your potential and elevate the experience.”",
    better: "“Upload a CSV and get a chart plus an editable written summary.”",
    tagline: "Abstract verbs promise improvement without naming an input, output, or workflow.",
    why: "The words can be valid. A cluster of them becomes filler when the reader still cannot tell what the product does.",
    examples: ["Unleash creativity.", "Empower every team.", "Elevate your workflow."],
    normal: "A concrete object, action, and verifiable outcome follow immediately.",
    avoid: "Name what the user provides, what the product does, and what it returns.",
    prompt: "Replace abstract verbs with the actual input, action, and output.",
  },
  delve: {
    request: "Can you just get to the point instead of opening with “Let’s delve into…”?",
    quote: "“Let’s delve into this fascinating topic.”",
    better: "“This release adds offline editing and syncs changes when the connection returns.”",
    tagline: "The opening announces analysis before naming the current problem.",
    why: "Delve is normal in formal writing. It becomes a tell when bundled with abstract words such as intricate, realm, and journey.",
    examples: [
      "Delve into the intricacies.",
      "Embark on a journey.",
      "Explore the fascinating realm.",
    ],
    normal: "The piece needs a formal register and immediately names a clear subject.",
    avoid: "Begin with the problem, object, or conclusion.",
    prompt: "Start with the subject and conclusion. Do not announce that you will delve into it.",
  },
  "landscape-tapestry": {
    request: "What does this actually mean? Please drop the landscape and tapestry metaphors.",
    quote: "“Navigate the intricate tapestry of a changing landscape.”",
    better: "“The product finds repeated issues across support tickets.”",
    tagline: "Scenery and textile metaphors replace the real object being discussed.",
    why: "A metaphor can clarify one relationship. Several metaphors in one sentence make the subject harder to identify.",
    examples: ["the digital landscape", "a rich tapestry of ideas", "the ever-evolving ecosystem"],
    normal: "The whole piece uses one metaphor that materially improves understanding.",
    avoid: "Use the real names of the product, user, data, and action.",
    prompt: "Replace decorative metaphors with the real product, user, data, and action.",
  },
  "in-todays-world": {
    request: "Skip the broad opening and tell me what has actually changed.",
    quote: "“In today’s fast-paced, ever-evolving world…”",
    better: "“Remote teams now spend more time reviewing asynchronous updates.”",
    tagline: "A universal era-setting opening can be attached to almost any subject.",
    why: "It does not narrow the problem or add information. The next sentence can usually begin the piece.",
    examples: ["In the digital age…", "In an ever-changing landscape…", "Now more than ever…"],
    normal: "Historical change is the subject and the text provides dates, events, or data.",
    avoid: "Open with the specific change, object, or problem.",
    prompt: "Remove the universal opening and begin with the specific change or problem.",
  },
  "not-just-x-en": {
    request: "Drop the “It’s not just X — it’s Y” framing and say directly what the product is.",
    quote: "“It’s not just a note app—it’s a second brain for your entire workflow.”",
    better: "“It links meeting notes, tasks, and files in one searchable workspace.”",
    tagline:
      "Negating a small label to inflate it into a grander one is one of the clearest English AI tells.",
    why: "One contrast can sound punchy in isolation, especially to non-native readers. Repeated across headings and paragraphs, “not just X—it’s Y” signals templated copy rather than real differentiation.",
    examples: [
      "It’s not just a tool—it’s a paradigm shift.",
      "This isn’t about speed; it’s about clarity.",
      "More than a dashboard, it’s a command center.",
    ],
    normal:
      "Readers genuinely confuse the product with X, and the next sentence proves the concrete difference.",
    avoid: "Delete the negated setup and state the real capability with concrete verbs.",
    prompt:
      "Remove “not just X — it’s Y” and “isn’t about X; it’s about Y” sentence frames. State directly what the product does.",
  },
  "em-dash-triads": {
    request: "Too many em dashes and three-word lists here—rewrite this into plain sentences.",
    quote:
      "“Built for clarity, speed, and scale—giving teams a fast, reliable, and seamless way to ship.”",
    better: "“Teams run the check in CI and get failing test lines before merging.”",
    tagline:
      "Stacked em dashes paired with abstract three-item lists turn prose into a recognizable rhythm template.",
    why: "An occasional dash or triad is normal English. When nearly every paragraph pairs an em-dash aside with three overlapping nouns or adjectives, native readers hear filler rather than substance.",
    examples: [
      "fast, reliable, and seamless",
      "clarity, efficiency, and scale",
      "Write faster—without losing quality—so every team can thrive.",
    ],
    normal:
      "One dash clarifies a real aside, or three listed items name three distinct, concrete facts.",
    avoid:
      "Split long asides into short sentences and replace abstract triads with one specific behavior.",
    prompt:
      "Cut stacked em dashes and three-item abstract lists (like “fast, reliable, and seamless”). Use plain sentences with one concrete detail each.",
  },
  "seamless-robust-crucial": {
    request: "Remove filler words like seamless, robust, and crucial—show real behavior instead.",
    quote:
      "“A robust, cutting-edge solution that plays a pivotal role in delivering seamless integration.”",
    better: "“Connects to Stripe webhooks in five lines and retries failed events automatically.”",
    tagline:
      "Elevated adjectives sound polished at a glance while conveying almost no verifiable fact.",
    why: "Words like seamless, robust, crucial, pivotal, leverage, and foster are often mistaken for strong vocabulary by non-native readers, but clustered together they read as empty padding.",
    examples: [
      "seamless integration / robust architecture",
      "plays a crucial and pivotal role",
      "leverage cutting-edge AI to foster growth",
    ],
    normal:
      "The claim is immediately backed by concrete mechanics, failure handling, or measured numbers.",
    avoid:
      "Delete the modifier and check what fact remains; replace praise with concrete actions or limits.",
    prompt:
      "Remove filler words like seamless, robust, crucial, pivotal, cutting-edge, leverage, and foster. Replace each one with a concrete capability or fact.",
  },
  "moreover-ultimately": {
    request:
      "Stop starting every sentence with Moreover, Furthermore, and Ultimately like a school essay.",
    quote:
      "“Moreover, the tool saves time. Furthermore, it reduces errors. Ultimately, it is a must-have.”",
    better:
      "“The tool checks broken links before publish, so editors stop fixing them after launch.”",
    tagline:
      "Product copy, docs, and emails get padded with formal essay connectors and forced wrap-ups.",
    why: "Words like Moreover, Furthermore, Additionally, In conclusion, and Ultimately belong to five-paragraph essays. Chained together in everyday product writing, they make short passages sound stiff and generated.",
    examples: [
      "Moreover, … / Furthermore, … / Additionally, …",
      "It is worth noting that…",
      "In conclusion, … / Ultimately, …",
    ],
    normal:
      "A formal academic paper or long report genuinely needs explicit section-level transitions.",
    avoid:
      "Let cause and effect connect adjacent sentences, and cut summary lines that only repeat earlier points.",
    prompt:
      "Remove textbook essay transitions such as Moreover, Furthermore, Additionally, It is worth noting, In conclusion, and Ultimately. Let the facts connect naturally.",
  },
  "backtick-plurals": {
    request:
      "Please stop writing `Skill`s and `diff`s—a bare plural 's' stuck onto backticks looks awkward.",
    quote: "“Review all `diff`s before merging your `PR`s and updating local `Skill`s.”",
    better: "“Review all diffs before merging your PRs and updating local Skills.”",
    tagline:
      "Gluing a bare plural 's' onto the end of inline code spans breaks the flow of technical prose.",
    why: "Inline code marks literal commands, filenames, or symbols. Wrapping ordinary product nouns in backticks and hanging an 's' outside creates visual stutter that stands out in generated docs.",
    examples: [
      "Install three `Skill`s in your workspace.",
      "Inspect the `diff`s across open `PR`s.",
      "Manage background `Workflow`s automatically.",
    ],
    normal:
      "You need the literal symbol and follow it with a plain noun, such as “multiple `config.json` files.”",
    avoid:
      "Use plain English plurals for concepts (Skills, PRs, diffs), or pair a literal code token with a following noun.",
    prompt:
      "Do not attach a bare plural 's' right after inline code backticks (like `Skill`s or `diff`s). Use plain English plurals or add a noun after the code span.",
  },
  "hype-buzzwords-en": {
    request:
      "Cut effortless, game-changer, and supercharge—just say what step the tool actually removes.",
    quote: "“A true game-changer that effortlessly supercharges and revolutionizes your workflow.”",
    better: "“Runs the linter on staged files in under two seconds before each commit.”",
    tagline:
      "Breathless launch superlatives make an ordinary utility read like a generic press ad.",
    why: "Words like effortless, game-changer, revolutionize, and supercharge inflate routine improvements without explaining how the tool works or where its limits sit.",
    examples: [
      "Effortlessly supercharge your productivity.",
      "A revolutionary game-changer for modern teams.",
      "Turbocharge every step of your pipeline.",
    ],
    normal:
      "You are quoting an external review or immediately pairing the claim with verifiable benchmarks.",
    avoid:
      "Replace promotional superlatives with the exact task automated, measured timing, and scope.",
    prompt:
      "Remove hype words such as effortless, game-changer, revolutionize, and supercharge. State the concrete action, speed, or limit instead.",
  },
  "press-release-closings-en": {
    request: "Skip the “major milestone” and “paving the way” wrap-up—just state what ships next.",
    quote: "“This release marks a major milestone, paving the way for a brighter future.”",
    better:
      "“Offline draft sync ships today; conflict resolution for shared docs is scheduled for next month.”",
    tagline:
      "Routine updates and short notes end with ceremonial milestone language instead of concrete outcomes.",
    why: "Phrases like marks a pivotal milestone, paves the way, and serves as a testament inflate small changes into historical announcements while adding zero useful detail.",
    examples: [
      "This marks a pivotal milestone in our journey.",
      "Paving the way for a new era of collaboration.",
      "A testament to the power of modern tooling.",
    ],
    normal:
      "An annual report or major release genuinely summarizes a dated milestone alongside concrete next steps.",
    avoid: "Stop on the last concrete fact, or state the exact limitation and upcoming work.",
    prompt:
      "Remove press-release closings such as marks a milestone, paves the way, sets the stage, and testament to. End with a concrete result or next step.",
  },
  "stacked-hedges-en": {
    request: "Stop stacking could potentially, might possibly, and to some extent in one sentence.",
    quote: "“This setting could potentially reduce latency, though results might possibly vary.”",
    better:
      "“Enabling caching cuts repeat query latency by about 40% when the payload stays under 1 MB.”",
    tagline:
      "Piling two or three cautious qualifiers into one clause hides what actually causes the outcome.",
    why: "Models often hedge defensively by combining could, potentially, might, possibly, and to some extent. Double hedging sounds evasive and takes up room where a real condition belongs.",
    examples: [
      "This approach could potentially improve speed.",
      "It might possibly affect layouts to some extent.",
      "In some cases, it may perhaps help reduce errors.",
    ],
    normal:
      "Real uncertainty exists, and the sentence uses one plain qualifier while naming the deciding factor.",
    avoid:
      "Keep at most one qualifier (such as may or can) and explain the concrete condition behind it.",
    prompt:
      "Cut stacked hedges like could potentially, might possibly, and perhaps to some extent. Keep at most one qualifier and state the actual condition.",
  },
  "unsourced-claims-en": {
    request:
      "Drop unnamed “experts widely agree” claims and don’t write “100% guaranteed” without proof.",
    quote: "“Experts widely agree this is best, and the fix is 100% guaranteed to stop all bugs.”",
    better:
      "“Passes all 48 integration tests on Node 22; older browser polyfills were not tested.”",
    tagline:
      "Unnamed authority and absolute guarantees project confidence where citations and test bounds belong.",
    why: "Phrases like “experts widely agree” and “studies show” cannot be verified, while “100% guaranteed” overstates what a test suite can prove. Both undermine trust in technical writing.",
    examples: [
      "Experts widely agree this is the gold standard.",
      "Multiple studies show faster onboarding.",
      "100% guaranteed to prevent data loss forever.",
    ],
    normal:
      "The sentence cites a named report, year, or link, or explains the exact check and scope behind a guarantee.",
    avoid:
      "Name the real source or remove the attribution, and replace absolutes with the exact environment and tests that passed.",
    prompt:
      "Remove unsourced attributions (experts agree, studies show) and absolute guarantees (100% guaranteed, completely eliminates). Cite real sources or state what was actually tested.",
  },
  "chat-pleasantries-en": {
    request:
      "Cut “Certainly! Great question!” and “I hope this helps!”—just give me the actual answer.",
    quote: "“Certainly! Great question. Here is your summary—I hope this helps!”",
    better: "“Here are the three breaking changes in v2.4 and how to update each call site.”",
    tagline:
      "Chatbot greetings, flattery, and sign-offs leak straight into finished docs, emails, and posts.",
    why: "Wrappers like “Certainly!”, “Great question!”, and “I hope this helps!” belong to conversational assistant UIs. Left inside published copy or PR notes, they immediately signal unedited generated text.",
    examples: [
      "Certainly! I’d be happy to help with that.",
      "Great question! Let’s break this down.",
      "I hope this helps! Feel free to reach out anytime.",
    ],
    normal:
      "You are writing a personal reply or support message where a brief closing fits the relationship.",
    avoid:
      "Begin directly with the first factual sentence and end once the requested information is complete.",
    prompt:
      "Strip chatbot wrappers such as Certainly!, Great question!, I’d be happy to help, and I hope this helps!. Start with the content and stop when done.",
  },
  "centered-hero": {
    request:
      "Can we show the product first? Right now it is just another big headline with two buttons.",
    quote: "A large heading, two lines of copy, and two buttons are always centered.",
    tagline: "The hero ignores the product task, available evidence, and primary action.",
    why: "A centered hero works for one short claim. Complex products need room for the interface or evidence users must judge first.",
    examples: ["Oversized heading", "Two equal buttons", "Product UI pushed below the fold"],
    normal: "The page has one short claim and one obvious next step.",
    avoid:
      "Choose the hero around the first thing users need to judge: interface, data, process, or action.",
    prompt:
      "Arrange the hero around the user’s main task. Do not center a heading and two buttons by default.",
  },
  "three-equal-cards": {
    request: "These three things are not equally important. Why do they all get the same card?",
    quote: "Every feature becomes one of three equal cards.",
    tagline: "A neat three-column layout hides real differences in priority and sequence.",
    why: "Three cards work for three peer objects. They fail when a primary task, supporting feature, and evidence become equal.",
    examples: ["Matching icons", "Matching title length", "Matching one-line descriptions"],
    normal: "The three objects are peers and do not require an order.",
    avoid: "Rank the main task and supporting information before assigning space and position.",
    prompt: "These features have different priorities. Do not present them as three equal cards.",
  },
  "purple-glow": {
    request: "Why is everything glowing purple? It does not look like our brand.",
    quote: "Dark background, purple gradient, blurred orb, and glowing border appear together.",
    tagline:
      "Visual effects create generic “tech” atmosphere without a brand or state-related reason.",
    why: "Purple and gradients can be valid. The full bundle becomes generic when it has no relationship to product information.",
    examples: ["Blurred orb", "Glowing border", "Decorative grid background"],
    normal:
      "The brand uses these colors or the glow communicates a real selected or running state.",
    avoid:
      "Start with brand assets and product UI. Keep decoration only when it explains content or state.",
    prompt:
      "Keep brand-backed color and remove gradients, glows, and grids that explain no content or state.",
  },
  "rounded-everything": {
    request: "The outer panel already has a boundary. Why are there three more cards inside it?",
    quote:
      "The page sits in a panel, each section sits in a card, and the card’s heading, copy, and actions get more containers.",
    tagline:
      "Containers replace content relationships, so more boundaries make the page feel fragmented.",
    why: "A container can identify an independent object or interaction area. Generated interfaces often package every heading, description, and action without deciding which content belongs together.",
    examples: [
      "Cards nested inside matching cards",
      "Separate boxes around a heading and its description",
      "Outlined list items inside an outlined panel",
      "A pill above every small heading",
    ],
    normal: "The component is independent or interactive and the boundary helps identify it.",
    avoid:
      "Group with headings, order, and whitespace first. Keep one boundary only for an independent object, interaction area, or state.",
    prompt:
      "Audit nested containers. Remove inner cards that do not mark an independent object or interaction area, then group with headings, order, and whitespace.",
  },
  "divider-everywhere": {
    request: "These items already belong together. Why is there a rule between every two lines?",
    quote:
      "There is a rule below the heading, another below the description, and more between every item until the page becomes a grid.",
    tagline:
      "Rules appear without real boundaries, replacing whitespace, headings, and content order.",
    why: "Generated interfaces often translate “clear sections” directly into more lines. When every boundary is visible, users cannot tell which one matters and continuous content loses breathing room.",
    examples: [
      "A rule below every heading",
      "Dividers between every sidebar item",
      "A bordered card with more rules between every row",
      "A horizontal rule between every two paragraphs",
    ],
    normal:
      "Dense tables, grouped menus, or adjacent repeated items need a boundary to support scanning.",
    avoid:
      "Use spacing and heading hierarchy first. Keep one subtle divider only when adjacent objects remain hard to distinguish.",
    prompt:
      "Remove dividers that do not mark a real group change. Organize with headings and spacing first, then keep a subtle rule only where adjacent content is still unclear.",
  },
  "left-border-callouts": {
    request:
      "These are ordinary descriptions. Why does every block need a colored line on the left?",
    quote:
      "Headings, descriptions, and advice all become quote-like blocks with a colored left border, as if every sentence were a callout.",
    tagline:
      "Ordinary content gets a left accent border until quotes, alerts, and body copy look the same.",
    why: "A left border can identify a quote, notice, state, or selection. Generated interfaces often reuse it as decoration on ordinary cards and paragraphs, sometimes with a different color on every block and no stable meaning.",
    examples: [
      "A colored left border on every feature card",
      "Ordinary body copy styled as a blockquote",
      "Blue, purple, and green borders with no state or category meaning",
      "A top accent and left accent on the same section",
    ],
    normal:
      "The content is a real quote, alert, or selected state, and the left border carries the same meaning throughout the product.",
    avoid:
      "Organize ordinary content with headings, type, spacing, and restrained backgrounds. Keep the border only when it consistently communicates a quote, state, or selection.",
    prompt:
      "Audit every left accent border. Remove decorative borders from ordinary cards and descriptions; keep one consistent treatment only for real quotes, alerts, or selected states.",
  },
  "heavy-headline": {
    request: "This heading is huge, heavy, and cramped. Can we make the two lines readable first?",
    quote:
      "A long heading uses an oversized font, the heaviest weight, and near-solid line height until two or three lines form a dark block.",
    tagline:
      "Size, weight, and tight line height become strong at the same time, turning a multiline heading into a dark block.",
    why: "Generated designs often translate “impactful” into bigger and heavier type without checking long titles, dense glyphs, or mobile wrapping.",
    examples: [
      "64px type at weight 900 with tight leading",
      "Every line of a long title uses the heaviest weight",
      "Page and section headings carry equal weight",
      "Mobile wrapping leaves almost no space between lines",
    ],
    normal:
      "The heading is short, the display face supports heavy weight, and wrapping and readability have been checked on desktop and mobile.",
    avoid:
      "Check size, weight, line height, and copy length together. Preserve legibility after wrapping before adding visual impact.",
    prompt:
      "Review heading size, weight, and line height together. Reduce the dark-block effect and verify multiline headings at mobile width.",
  },
  "emoji-icons": {
    request: "Can we lose the rockets and sparkles? They make the feature cards look generic.",
    quote:
      "Every feature card gets a large emoji: 🚀 Fast launch, ✨ AI generation, 🛡️ Enterprise security.",
    tagline:
      "Generic emoji replace a deliberate icon system and add a colorful symbol to every heading.",
    why: "Emoji change across operating systems and are hard to align in size, color, and detail. Rockets, sparkles, and shields rarely distinguish the product’s actual features.",
    examples: ["🚀 Lightning fast", "✨ AI-powered", "🎯 Precision targeting", "🛡️ Secure"],
    normal:
      "Emoji are part of the brand, or the product serves children, chat, or casual social use.",
    avoid:
      "Remove the icon when the title is enough. When recognition needs an icon, use one consistent set and match each symbol to the real feature.",
    prompt:
      "Remove emoji from the feature cards. Use the existing icon library only when an icon helps identify the feature.",
  },
  "motion-everywhere": {
    request: "I am just reading the page. Why does every section have to move before it appears?",
    quote:
      "Headings fade in, cards rise, buttons bounce, and glowing dots pulse as every scroll position triggers another animation.",
    tagline:
      "Motion explains no state or spatial relationship; it only delays and moves the content.",
    why: "A request for micro-interactions can easily become movement on every element. Each effect looks polished alone, but together they interrupt reading and can make motion-sensitive users uncomfortable.",
    examples: [
      "Every section fades in on scroll",
      "Every card lifts on hover",
      "Buttons and glows pulse forever",
    ],
    normal:
      "Motion explains a page transition, object origin, or action result, or dynamic storytelling is central to the brand.",
    avoid:
      "Keep one movement that actually explains something. Show the rest immediately and honor reduced-motion preferences.",
    prompt:
      "Remove entrance, lift, and pulse animations that explain no state or spatial relationship. Keep necessary motion and test reduced-motion preferences.",
  },
  "fake-responsive": {
    request:
      "The sidebar, table, and buttons are all squeezed into one long mobile page. It is harder to use than desktop.",
    quote:
      "Three desktop columns become one stack, the sidebar comes first, the primary task moves far down, and the wide table still scrolls sideways.",
    tagline:
      "Mobile only stacks desktop content instead of reconsidering tasks, navigation, and touch controls.",
    why: "Responsive design is not finished when overflow disappears. The available space and input method change on a small screen; copying desktop order creates a longer page and hides the primary action.",
    examples: [
      "Sidebar before the main content",
      "A wide table scaled down",
      "Desktop toolbar wrapped onto three lines",
    ],
    normal: "The content is a true peer list and its single-column order matches the mobile task.",
    avoid:
      "Keep the primary mobile task first, collapse secondary navigation, adapt tables, and verify touch targets.",
    prompt:
      "Do not merely stack the desktop layout. Reorder navigation, content, tables, and actions around the primary mobile task.",
  },
  "description-everywhere": {
    request:
      "These category names are already clear. Why add “Manage your knowledge here” above them?",
    quote:
      "Workspaces, categories, cards, forms, and buttons all get a paraphrased description full of “here you can” and “helps you.”",
    tagline:
      "Supporting copy adds no condition, format, or consequence; it only repeats the nearby label or action.",
    why: "Generated interfaces often interpret “make it clear” as “explain every region.” Repeated copy takes space and makes information that actually affects an action harder to find.",
    examples: [
      "A notes sidebar says “Manage your knowledge here” above its categories",
      "Recent notes is followed by “View notes you opened recently”",
      "New page is followed by “Click here to create a new page”",
      "Team members is followed by “Manage your team members”",
      "Basic information is followed by “Enter your basic information”",
    ],
    normal:
      "The copy provides a format, condition, consequence, or an explanation of an unfamiliar concept.",
    avoid:
      "Delete a sentence if removing it loses no information. Keep only copy that changes a choice, input, or interpretation of the result.",
    prompt:
      "Remove sidebar, card, and form descriptions that only repeat headings or actions. Keep necessary formats, conditions, consequences, and unfamiliar concepts.",
  },
  "naming-drift": {
    request:
      "This says New, the empty state says Add, and the dialog says Create. Are they the same action?",
    quote:
      "The sidebar says New note, the empty state says Add page, and the dialog button says Create document even though all three start the same action.",
    tagline:
      "The same object or action changes names across the interface, so users cannot tell whether it is still the same thing.",
    why: "A generated interface can choose a locally plausible word for each screen without maintaining shared product nouns and verbs. Longer flows drift more easily.",
    examples: [
      "New, add, and create mean one action",
      "Save, submit, and finish mean one result",
      "Delete, remove, and clear have unexplained consequences",
      "Project, space, and workspace name one object",
      "Sign-in uses account while settings uses profile for the same object",
    ],
    normal:
      "Different terms identify different objects, scopes, or consequences, and the interface makes that difference clear.",
    avoid:
      "Choose one noun and verb for each primary object and action, then reuse them in navigation, buttons, dialogs, messages, and errors.",
    prompt:
      "Audit the full note-creation flow. Use one object name and one action name instead of switching between New, Add, and Create.",
  },
  "inert-controls": {
    request: "Nothing changes when I click this filter. Why make it look functional?",
    quote:
      "Search, filter, favorite, and export all look complete, but clicking changes no data, state, or page.",
    tagline:
      "A high-fidelity shell looks finished while its controls have no real result or prototype boundary.",
    why: "Generation tools can complete a familiar interface shell quickly and add common controls by default. Users read those controls as functional and cannot tell whether silence means broken, loading, or never implemented.",
    examples: [
      "Filtering leaves the list unchanged",
      "Favorite has no selected state",
      "Export only shows a fake success toast",
    ],
    normal:
      "A wireframe or demo clearly states that it is static and participants know the interaction is out of scope.",
    avoid:
      "Every visible control needs a real result and feedback. Remove, disable with an explanation, or mark unsupported actions as static.",
    prompt:
      "Audit every control that looks clickable. Implement a real result and feedback, or remove the interactive appearance when the action is unsupported.",
  },
  "icon-button-maze": {
    request: "I cannot tell which icon deletes the item, and there is no hover hint on a phone.",
    quote:
      "Edit, copy, share, archive, and delete are reduced to similar line icons with no visible names.",
    tagline:
      "Critical actions become pictures users must guess, while touch and assistive technology receive no name.",
    why: "Icons can save space, but many actions have no stable universal symbol. Generated interfaces often use a clean row of icons while omitting visible labels, accessible names, and confirmation for dangerous actions.",
    examples: [
      "Five unlabeled icons on every table row",
      "Meaning appears only on hover",
      "Archive and delete use similar symbols",
    ],
    normal:
      "The symbol is highly conventional, has an accessible name, and the context prevents ambiguity.",
    avoid:
      "Name primary actions directly. Give secondary icons visible help and accessible names, and never make dangerous actions a guessing game.",
    prompt:
      "Audit every icon button. Show text for primary actions, add visible help and accessible names elsewhere, and confirm destructive actions.",
  },
};
