export const JOURNEYS_EN = {
  "build-first-website": {
    title: "Build Your First Website",
    outcome:
      "Work with an Agent to build a clearly structured, usable website that you can verify yourself.",
    intentExamples: [
      "I want to build a website",
      "Build a web page from scratch",
      "I don't know what to learn first to build a website",
    ],
    stages: [
      {
        title: "Understand the parts of a web page",
        action: "Identify the main areas of the current page and explain what each one does.",
        evidence: "You can tell page structure, visual styling, and interactive behavior apart.",
      },
      {
        title: "Put content in a clear reading order",
        action: "Arrange and group headings, body copy, cards, and calls to action.",
        evidence:
          "Someone opening the page for the first time can identify its focus and the next step.",
      },
      {
        title: "Make buttons, links, and forms actually work",
        action: "Connect one primary button, one page navigation link, and one form submission.",
        evidence: "All three actions produce real results that match their labels.",
      },
      {
        title: "Show users what the system is doing",
        action: "Add waiting, success, error, and no-content states to the main flow.",
        evidence: "Each state can be triggered, seen, and recovered from.",
      },
      {
        title: "Keep the page readable and tappable on phones",
        action: "Check the navigation, text, buttons, and content layout at a phone width.",
        evidence: "Nothing overflows horizontally, and primary actions are not blocked.",
      },
    ],
  },
  "build-product-landing-page": {
    title: "Build a Product Landing Page",
    outcome:
      "Use one clear reading path to explain the product's value, build trust, and guide visitors to act.",
    intentExamples: [
      "Build a website for my product",
      "Build a landing page",
      "Introduce my product and get users to sign up",
    ],
    stages: [
      {
        title: "State the problem your product solves",
        action: "Write one specific promise and provide one primary call to action.",
        evidence:
          "From the first screen, visitors can name the product's audience, value, and next step.",
      },
      {
        title: "Show what the product can do",
        action: "Add real product screens or representative use cases.",
        evidence:
          "The proof directly supports the promise on the first screen instead of serving as decoration.",
      },
      {
        title: "Provide proof where visitors need trust",
        action: "Place customers, case studies, or verifiable data near important claims.",
        evidence: "Each piece of proof addresses a real concern.",
      },
      {
        title: "Answer pricing questions and common concerns",
        action: "Explain plan differences, limits, and frequently asked questions.",
        evidence: "Visitors can decide whether it fits without hunting around the page.",
      },
      {
        title: "Lead naturally from reading to action",
        action: "Check the section order, in-page navigation, and final call to action.",
        evidence: "There is one clear main path from the first screen to the end.",
      },
    ],
  },
  "build-personal-portfolio": {
    title: "Build a Personal Portfolio",
    outcome:
      "Use project evidence to show what you can do and make it easy for visitors to learn about and contact you.",
    intentExamples: [
      "Build a personal website",
      "Build a portfolio",
      "Show my projects and experience",
    ],
    stages: [
      {
        title: "Let visitors quickly understand who you are",
        action: "Clearly state your role, strengths, and the action you want visitors to take.",
        evidence: "The first screen explains your positioning without relying on vague slogans.",
      },
      {
        title: "Organize your work into browsable projects",
        action:
          "Choose a small set of representative projects and explain the problem, process, and result.",
        evidence: "Each project demonstrates a specific skill.",
      },
      {
        title: "Present images, video, and files properly",
        action: "Add the necessary media, descriptions, and load-failure states to each project.",
        evidence:
          "Media helps visitors understand the project without slowing down or interrupting their reading.",
      },
      {
        title: "Make it easy for the right people to contact you",
        action: "Provide a clear way to get in touch and any needed external links.",
        evidence: "The main contact action works on both desktop and mobile.",
      },
    ],
  },
  "build-admin-dashboard": {
    title: "Build an Admin Dashboard",
    outcome:
      "Organize complex data and actions so people can safely complete management tasks in every key state.",
    intentExamples: [
      "Build an admin dashboard",
      "Build a management system",
      "Build a data dashboard",
    ],
    stages: [
      {
        title: "Create a stable layout for complex tasks",
        action: "Define the main navigation, current location, and content area.",
        evidence: "Users can find the current section and return to a higher level.",
      },
      {
        title: "Make large amounts of data easy to browse and find",
        action: "Implement the needed parts of lists, search, filters, and pagination.",
        evidence: "Users can find a target record and understand its key fields.",
      },
      {
        title: "Choose the right way to view and edit",
        action: "Choose a drawer, modal, or separate page based on the length of the task.",
        evidence: "Editing preserves necessary context and is not forced into a cramped container.",
      },
      {
        title: "Handle loading, empty, and error states",
        action: "Add the main states for data areas.",
        evidence:
          "Users can tell whether there is no data, data is still loading, or the request failed.",
      },
      {
        title: "Prevent unauthorized and risky actions",
        action: "Limit actions by permission and require clear confirmation for dangerous actions.",
        evidence: "Front-end messaging matches the server's permission result.",
      },
    ],
  },
  "collect-form-data": {
    title: "Collect Information with Forms",
    outcome:
      "Choose the right input controls, reduce entry errors, and confirm whether data was actually submitted.",
    intentExamples: [
      "Build a registration form",
      "Collect user information",
      "Build a contact form",
    ],
    stages: [
      {
        title: "Choose the right input for each question",
        action:
          "Decide for each field whether it needs free text, one choice, multiple choices, or a fixed list.",
        evidence: "Every field uses a control that matches the question the user needs to answer.",
      },
      {
        title: "Tell users what to enter and why",
        action: "Add visible labels, needed instructions, and required-field markers.",
        evidence: "Users can understand every field without relying on placeholder text.",
      },
      {
        title: "Point out specific errors at the right time",
        action: "Validate fields and place errors next to the fields that need attention.",
        evidence: "Each error explains the problem, and users can submit after fixing it.",
      },
      {
        title: "Make the submission process and result visible",
        action: "Handle duplicate-submission prevention, waiting, success, and failure.",
        evidence:
          "Users can confirm that the data was submitted, rather than only seeing the button change.",
      },
    ],
  },
  "add-login-and-accounts": {
    title: "Add Login and Accounts",
    outcome:
      "Understand the full login path from page to server, then verify account state and permissions.",
    intentExamples: [
      "Add login to my website",
      "Build signup and user accounts",
      "Show different content to different users",
    ],
    stages: [
      {
        title: "Design a clear login entry point and form",
        action: "Build the login page, field labels, and error placement.",
        evidence: "Direct visits, refreshes, and keyboard use all work correctly.",
      },
      {
        title: "Send credentials safely to the server",
        action: "Connect the login request and handle success and error responses.",
        evidence:
          "Passwords never appear in the URL, and errors do not reveal sensitive account information.",
      },
      {
        title: "Have the server verify the user's identity",
        action: "Use a mature identity solution or a secure server-side verification flow.",
        evidence:
          "The login state behaves as expected after a refresh, and secrets never reach the front end.",
      },
      {
        title: "Save and load account data again",
        action: "Save the needed user data and implement reading it back.",
        evidence: "After signing out and back in, the correct account data is still available.",
      },
      {
        title: "Control what users can access and change",
        action: "Check permissions on the server for key pages and actions.",
        evidence: "Unauthorized requests are rejected even if someone bypasses the front end.",
      },
    ],
  },
  "save-and-read-data": {
    title: "Save Data So It Lasts",
    outcome:
      "Trace one save and read operation to find where data stops, then confirm it remains after a refresh.",
    intentExamples: [
      "Save user input",
      "Keep data from disappearing after a refresh",
      "Connect my page to a database",
    ],
    stages: [
      {
        title: "Understand the path data takes",
        action: "Map the path from input through request, processing, storage, and response.",
        evidence: "You can identify which part is mainly responsible for each step.",
      },
      {
        title: "Define how the front end and back end exchange data",
        action: "Set the request method, address, input, and success and error results.",
        evidence: "The front end and back end agree on the shape of the same request.",
      },
      {
        title: "Check that data is trustworthy before saving it",
        action: "Validate input and permissions on the server.",
        evidence: "Invalid or unauthorized data cannot be written to the database.",
      },
      {
        title: "Actually write and read the data",
        action: "Implement writing and querying, including handling records that do not exist.",
        evidence: "After a page refresh, you can still read the content you just saved.",
      },
      {
        title: "Use evidence to find where a failure happened",
        action: "Record server errors and show recoverable feedback on the page.",
        evidence: "You can locate a failed attempt using the request, logs, and database records.",
      },
    ],
  },
  "add-ai-feature": {
    title: "Add an AI Feature",
    outcome:
      "Define a well-bounded AI task and handle its output, tools, speed, failures, and cost.",
    intentExamples: [
      "Add AI to my website",
      "Build an AI assistant",
      "Let AI help users process content",
    ],
    stages: [
      {
        title: "Define the one job the model should do",
        action: "Specify the input, expected result, and actions the model must not take.",
        evidence: "You can verify the task with concrete inputs and outputs.",
      },
      {
        title: "Provide only the context the task needs",
        action: "Select the necessary messages and files, and remove unrelated material.",
        evidence: "The model gets key information without being overwhelmed by irrelevant context.",
      },
      {
        title: "Shape output so the page can use it",
        action: "Define a stable data structure and validate the returned content.",
        evidence: "Badly formatted output cannot directly break the page or write data.",
      },
      {
        title: "Make waiting and streamed output understandable",
        action: "Implement generation-in-progress, stop, error, and retry states.",
        evidence: "Users know what the AI is doing and can recover from failure.",
      },
      {
        title: "Control tool permissions, call frequency, and cost",
        action: "Limit allowed tools, call counts, and budget.",
        evidence:
          "High-risk actions require confirmation, and abnormal calls cannot continue without limit.",
      },
    ],
  },
  "improve-visual-quality": {
    title: "Make a Website Look More Polished",
    outcome:
      "Spot the specific reasons a page feels unpolished and improve it with hierarchy, rhythm, consistency, and feedback.",
    intentExamples: [
      "Make my website look more polished",
      "My page looks cheap",
      "Help me improve the design",
    ],
    stages: [
      {
        title: "Turn “polished” into a clear visual direction",
        action: "Choose references that fit the product and state what to keep and avoid.",
        evidence:
          "You can describe the visual direction with specific traits instead of just saying it looks good.",
      },
      {
        title: "Make important content stand out first",
        action:
          "Adjust the hierarchy of headings, body copy, supporting information, and the primary button.",
        evidence: "Users can quickly identify the page focus and next step.",
      },
      {
        title: "Create a steady rhythm with spacing and layout",
        action: "Standardize section gaps, card padding, and alignment.",
        evidence:
          "Peer elements have a consistent rhythm, and related content sits closer together.",
      },
      {
        title: "Unify corners, borders, and shadows",
        action: "Use a consistent surface treatment for cards, buttons, and inputs.",
        evidence: "Components look like they belong to the same system.",
      },
      {
        title: "Use subtle feedback to explain interaction",
        action: "Add feedback for pointer, keyboard focus, presses, and state changes.",
        evidence: "Feedback is clear without stealing attention from the content.",
      },
      {
        title: "Remove noise and compare before and after",
        action: "Remove decorative effects and animation that add no information.",
        evidence: "The hierarchy is clearer after the change without losing necessary feedback.",
      },
    ],
  },
  "make-mobile-friendly": {
    title: "Make a Website Mobile-Friendly",
    outcome:
      "Reorganize content for screen size and touch instead of simply shrinking the desktop page.",
    intentExamples: [
      "Make my website work on phones",
      "My page feels cramped on a phone",
      "Build a responsive page",
    ],
    stages: [
      {
        title: "Reflow multi-column content on narrow screens",
        action:
          "Check the shrinking, wrapping, and single-column rules for every multi-column area.",
        evidence: "Nothing overflows horizontally, and the reading order still makes sense.",
      },
      {
        title: "Keep navigation reachable on mobile",
        action: "Move excess entry points into mobile navigation that can be opened and closed.",
        evidence:
          "The menu is touchable, can be closed with the keyboard, and makes the current location clear.",
      },
      {
        title: "Keep text and content from being squeezed",
        action: "Check font size, line length, truncation, and media proportions.",
        evidence: "Key information is not cut off incorrectly, and images do not break the layout.",
      },
      {
        title: "Make primary actions easy to tap and understand",
        action: "Check tap targets, form keyboards, and fixed buttons.",
        evidence: "The main flow can be completed at a phone-sized viewport.",
      },
    ],
  },
  "improve-accessibility": {
    title: "Improve Usability and Accessibility",
    outcome:
      "Help more people understand and complete key tasks with a mouse, keyboard, and assistive technology.",
    intentExamples: [
      "Improve accessibility",
      "Make the site usable with a keyboard",
      "My website is hard to use",
    ],
    stages: [
      {
        title: "Use structure that clearly expresses page hierarchy",
        action: "Check heading order, regions, and content groups.",
        evidence: "The page structure is understandable even without visual styling.",
      },
      {
        title: "Give every control a clear name",
        action: "Add form labels, button text, and meaningful link descriptions.",
        evidence: "People can understand what controls do with a screen reader or from text alone.",
      },
      {
        title: "Support the main flow with a keyboard alone",
        action: "Check tab order, visible focus, and modal focus behavior.",
        evidence: "Users can enter, operate, and exit the main flow without a mouse.",
      },
      {
        title: "Do not communicate states with color alone",
        action: "Add text or shape cues for errors, disabled controls, selections, and success.",
        evidence: "Different states remain distinguishable with low contrast or no color.",
      },
    ],
  },
  "polish-interactions": {
    title: "Polish Website Interactions",
    outcome:
      "Use consistent, restrained state feedback to make interactions feel trustworthy instead of piling on decorative animation.",
    intentExamples: [
      "Make interactions feel smoother",
      "Buttons don't feel responsive",
      "Fill in the page states",
    ],
    stages: [
      {
        title: "Show basic feedback for hover, focus, and press",
        action: "Add all three basic states to primary controls.",
        evidence: "Mouse and keyboard users can both tell which control they are interacting with.",
      },
      {
        title: "Clearly explain when an action is unavailable",
        action: "Explain why a control is disabled and what must happen before it is available.",
        evidence: "Users do not keep clicking a disabled control with no explanation.",
      },
      {
        title: "Choose the right feedback for each wait",
        action: "Choose a loading treatment based on the scope and progress of the wait.",
        evidence: "Users know the system is still working and whether they can continue.",
      },
      {
        title: "Animate only meaningful changes",
        action: "Use consistent duration and easing for expanding, switching, and moving.",
        evidence:
          "Motion clarifies the before-and-after relationship and respects reduced-motion preferences.",
      },
    ],
  },
  "debug-broken-flow": {
    title: "Debug a Website That Isn't Responding",
    outcome:
      "Use evidence to determine whether the failure occurs in the page, request, server, or database instead of making blind changes.",
    intentExamples: [
      "Nothing happens when I click",
      "My saved data disappears after a refresh",
      "My website has an error and I don't know where to look",
    ],
    stages: [
      {
        title: "Reproduce the issue consistently and record it",
        action: "Write down the steps, expected result, and actual result.",
        evidence: "Someone else can follow the steps and see the same issue.",
      },
      {
        title: "Check whether the page triggered the right state",
        action: "Inspect clicks, form values, and front-end state changes.",
        evidence: "You can tell whether the problem happens before the request is sent.",
      },
      {
        title: "Check whether the request was sent and returned correctly",
        action: "Inspect the method, address, status code, and response content.",
        evidence:
          "You can identify whether the request was never sent, failed, or returned the wrong data.",
      },
      {
        title: "Use server evidence to locate processing failures",
        action: "Find the matching request log and error location.",
        evidence: "You can connect the page failure to a specific server-side record.",
      },
      {
        title: "Verify that data was actually written and read back",
        action: "Compare saved records with the read request after a refresh.",
        evidence: "After the fix, refreshing the page still gives the correct result.",
      },
    ],
  },
  "deploy-website": {
    title: "Deploy Your Website",
    outcome:
      "Safely publish a local project online and use real visits and logs to verify that deployment worked.",
    intentExamples: [
      "Put my website online",
      "Let other people visit my website",
      "Deploy my project",
    ],
    stages: [
      {
        title: "Confirm the project can build for production",
        action: "Run the project checks and production build.",
        evidence: "The build command succeeds and key pages are generated.",
      },
      {
        title: "Separate code, public configuration, and server secrets",
        action: "Organize variable names and set real values on the hosting platform.",
        evidence:
          "The repository contains no real secrets, and front-end variables contain no private information.",
      },
      {
        title: "Let the hosting platform fetch and run the code",
        action: "Complete the first deployment and record the build result.",
        evidence: "The deployment succeeds and produces a reachable address.",
      },
      {
        title: "Point your domain at the deployment",
        action: "Configure domain records and wait for them to take effect.",
        evidence: "The domain opens the correct site over HTTPS.",
      },
      {
        title: "Verify the main flow in production with real evidence",
        action: "Check pages, APIs, mobile access, and server logs.",
        evidence: "The main flow works online, and failures leave logs you can locate.",
      },
    ],
  },
  "use-git-safely": {
    title: "Use Git Safely to Save and Change Code",
    outcome:
      "See changes clearly, save work in stages, work in parallel, and recover from mistakes.",
    intentExamples: [
      "Learn Git",
      "I'm worried an Agent will break my code",
      "Save code versions safely",
    ],
    stages: [
      {
        title: "See exactly which files changed and how",
        action:
          "Check the working tree status and diff, and exclude files that should not be committed.",
        evidence: "You can explain the scope of the changes you are about to save.",
      },
      {
        title: "Save one complete set of changes as a version",
        action: "Select files for one purpose and create a commit.",
        evidence: "The commit can be explained and verified on its own.",
      },
      {
        title: "Keep new work separate from stable code",
        action: "Complete one change in an independent branch or working directory.",
        evidence: "The main branch contains no unfinished changes.",
      },
      {
        title: "Sync local and remote changes safely",
        action: "Understand the remote differences before pulling, merging, and pushing.",
        evidence: "After syncing, the history is complete and the project still passes its checks.",
      },
      {
        title: "Recover after unfinished or mistaken changes",
        action: "Stash, undo, or restore specific changes as appropriate.",
        evidence: "You handle only the target changes without overwriting other uncommitted work.",
      },
    ],
  },
  "collaborate-with-agent": {
    title: "Learn to Build with an Agent",
    outcome:
      "Delegate work with observable goals, control the scope of changes, and verify an Agent's work with evidence.",
    intentExamples: [
      "How do I get an Agent to help me write code?",
      "AI keeps changing the wrong things",
      "I don't know how to verify an Agent's work",
    ],
    stages: [
      {
        title: "Describe the current behavior and desired result",
        action: "State what happens now, what should happen, and what must not change.",
        evidence: "The Agent can begin investigating without guessing at product intent.",
      },
      {
        title: "Ask the Agent to inspect before changing anything",
        action: "Ask the Agent to support its reasoning with files, pages, or logs.",
        evidence: "The direction for changes is grounded in evidence from the current project.",
      },
      {
        title: "Provide only the context needed for the task",
        action: "Choose relevant files and recent actions, and remove unrelated history.",
        evidence: "The Agent can find key context, and the task boundary remains clear.",
      },
      {
        title: "Review what the Agent actually changed",
        action: "Review the diff and ask the Agent to explain key behavior changes.",
        evidence: "The changes match the request and do not overwrite unrelated work.",
      },
      {
        title: "Verify the result yourself in the real page or flow",
        action: "Repeat the main flow using observable acceptance criteria.",
        evidence:
          "You can decide for yourself whether the task is complete instead of trusting a summary alone.",
      },
    ],
  },
  "understand-tech-stack": {
    title: "Understand a Project's Tech Stack",
    outcome:
      "Identify a project's main technology layers and know what is responsible for changing, running, and deploying it.",
    intentExamples: [
      "I can't understand this project's tech stack",
      "What's the relationship between React and Next.js?",
      "I'm taking over an unfamiliar project",
    ],
    stages: [
      {
        title: "Separate the page, server, and data layers",
        action: "Map the main layers of the current project from page to data.",
        evidence: "You can identify the layers a feature passes through.",
      },
      {
        title: "Identify the language and type rules",
        action: "Use configuration and file extensions to identify the main language.",
        evidence:
          "You know which files contain running code and which contain only types or configuration.",
      },
      {
        title: "Understand the project structure the framework provides",
        action:
          "Use dependencies and directories to identify the framework the project actually uses.",
        evidence: "You can find the page entry points, components, and server-side code.",
      },
      {
        title: "Find where styling and components come from",
        action: "Check the CSS and component approach the project actually uses.",
        evidence: "You will not introduce a duplicate styling system while making changes.",
      },
    ],
  },
  "improve-performance-and-reliability": {
    title: "Improve Website Speed and Reliability",
    outcome:
      "Use loading evidence to find the main bottlenecks and improve resources, requests, and failure recovery.",
    intentExamples: [
      "My website loads slowly",
      "My page sometimes won't open",
      "Improve my website's performance",
    ],
    stages: [
      {
        title: "First identify what the page is waiting on",
        action: "Observe the timing of the first screen, resources, and API requests.",
        evidence: "You can tell whether the main wait comes from page resources or data requests.",
      },
      {
        title: "Reduce unnecessary image and video load",
        action: "Compress media and choose an appropriate loading strategy.",
        evidence: "Key visuals appear faster while retaining acceptable clarity.",
      },
      {
        title: "Reduce repeated requests and oversized data transfers",
        action: "Combine or limit unnecessary requests and reduce returned data.",
        evidence: "Primary actions do not trigger duplicate or unlimited requests.",
      },
      {
        title: "Make production failures discoverable and recoverable",
        action: "Add logs, error messages, and a way to retry.",
        evidence: "A failure can be recorded, explained, and tried again.",
      },
    ],
  },
};
