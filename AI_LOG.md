# AI Log

Date: 26.10 - 29.12

## Tool used

Claude

## Purpose

Claude was used for:

- Brainstorming ideas, for example the Stavanger theme, colours and wireframe suggestions
- Explaining concepts I did not understand, for example React context, TypeScript types and why Vercel failed to build my site
- Code examples, which I typed, adapted and tested myself
- Finding ways to test and validate my project (Lighthouse, WAVE and the W3C validator)
- Feedback on my Kanban board and README, and a draft of my reflection, which I edited and added my own thoughts to

## Outcome

Claude helped me understand why my site failed to build on Vercel. My file was called `app.tsx`, but the import said `App.tsx`. Windows ignores upper and lower case in file names, but Vercel does not. I fixed it myself with `git mv`.

Claude also explained the difference between Bootstrap and Tailwind CSS. I decided to switch to Tailwind to challenge myself, and rewrote the components myself.

## Detailed Log

| Date           | What I asked for                                                                                                                | What I did myself / learned                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 26 Oct - 3 Nov | The brief, Kanban card templates and design ideas (Stavanger theme)                                                             | Made the cards, style guide, design and prototypes myself                                                               |
| 1 - 11 Nov     | Project setup, switching to Tailwind, and code examples for most features, for example the venue list, sorting and the calendar | Typed, adapted and tested the code. Learned about TypeScript types, useEffect and React context                         |
| 12 - 18 Nov    | Code examples for avatar, create, edit and delete venue, "Load more", contact form and login/register layout                    | Typed, adapted and tested each feature. Learned about PUT requests and form validation                                  |
| 19 - 28 Nov    | README, image credits, test tools, a review of my files, deploying to Vercel and Lighthouse                                     | Wrote the README myself, simplified my code, fixed the build and layout shift. Lighthouse desktop: 99 / 100 / 100 / 100 |
| 30 Nov         | Structure, a draft and language corrections for my reflection                                                                   | Edited the draft and added my own thoughts                                                                              |
| 4 Dec          | A booking card on my profile page that was taller than the others, and feedback on my Figma style guide                         | Typed and tested the fix myself, and adjusted the style guide myself                                                    |
| 29 Dec | Fixing feedback from my exam: venue not found message, success messages, delete confirmation, Prettier and loading venues with page and limit | Typed and tested each change myself |
## Compliance With AI Policy

I reviewed the assignment's AI policy. I used AI for brainstorming, explaining concepts, code examples and drafting documentation that I reviewed and edited. I typed, adapted and tested all the code myself, and I can explain every part of it. All AI assistance received during the project is recorded in this log.
