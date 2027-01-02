import { PRICES } from "@/lib/content/packs"

export const QUESTION_GROUPS = [
  {
    title: "The skill packs",
    questions: [
      {
        question: "Is this an app, or a template?",
        answer:
          "Neither. A skill pack is a set of instructions, styles and scripts that Claude Code follows. You bring the clip, the script and the voice, and it builds the video around them. Two of the offers also include a video editor that opens in your browser.",
      },
      {
        question: "What does the editor do?",
        answer:
          "You add a talking clip and pick a style, and it cuts the pauses and adds captions, big words and zooms. Each of them is a layer on a timeline that you can change before you export. Its styles are simpler versions of the ones in the packs. It works best in Chrome or Edge on a computer, with clips under 3 minutes.",
      },
      {
        question: "How do I open the editor?",
        answer: `Dodo Payments emails you a licence key with the editor’s address. Enter the key once in each browser you use, up to 3. The $${PRICES.one} skills-only pack has no key.`,
      },
      {
        question: "How do I get it after I pay?",
        answer:
          "Dodo Payments takes the payment and emails you the download link, and a licence key if you bought the editor. Check the spam folder if it is not there after a few minutes, then write to us.",
      },
      {
        question: "Does it work on a Mac, or in Codex and Cursor?",
        answer:
          "We tested the packs in Claude Code on Windows, and that is what we support. They use the open Agent Skills format and come with notes for other agents, but we have not tested those yet. There is no Mac version.",
      },
      {
        question: "Do I need to know how to code?",
        answer:
          "No. You run one install script, then ask for your video in plain words. Being comfortable opening PowerShell helps on the first day.",
      },
      {
        question: "Can I use it for clients?",
        answer:
          "Yes. The videos you make are yours to use and sell. You may not resell, share or give away the pack itself.",
      },
      {
        question: "Are Claude and AI credits included?",
        answer:
          "No. You need your own Claude plan. AI presenter, CGI and AI-cast UGC styles also use outside tools, and you pay those providers directly.",
      },
      {
        question: "Did you make every style yourselves?",
        answer:
          "Not all of them. Studio Master includes some open-source components next to our own work. Their licences are in the download.",
      },
      {
        question: "Can I get a refund?",
        answer:
          "Sales are final, because you keep the files. We do refund double payments, and technical faults on our side that we cannot fix.",
      },
      {
        question: "Should I buy one pack or all eight?",
        answer: `If you only make one kind of video, one pack is enough. Two packs without the editor cost $${PRICES.one * 2}, and all eight with the editor cost $${PRICES.all}, so take the full set if you want a second one. We do not take a single pack off the price later.`,
      },
    ],
  },
  {
    title: "If we edit for you",
    questions: [
      {
        question: "What do I need to send?",
        answer:
          "Whatever you have: a clip, product photos, app screens, a script or a reference link. We reply with the style we’d use and anything else we need.",
      },
      {
        question: "What does it cost, and how do revisions work?",
        answer:
          "Send your idea and we reply with a quote. Ask about revisions and timing in the same message.",
      },
      {
        question: "Will my logo and colours stay exact?",
        answer:
          "Yes. Your logo, product label and app screens are composited as supplied, never redrawn by AI.",
      },
      {
        question: "Do you work in Kannada?",
        answer: "Yes, in English or Kannada.",
      },
    ],
  },
]
