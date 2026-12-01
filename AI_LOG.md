# AI Log
 
Date: 26.10 - 30.11
 
## Tool used
 
Claude 
 
## Purpose
 
Claude was used for:
 
- Brainstorming ideas, for example the Stavanger theme, colours and wireframe suggestions
- Explaining concepts I did not understand, for example React context, TypeScript types and why Vercel failed to build my site
- Finding ways to test and validate my project (Lighthouse, WAVE and the W3C validator)
- Feedback on my Kanban board and README, and a draft of my reflection, which I edited and added my own thoughts to

## Outcome
 
Claude helped me understand why my site failed to build on Vercel. My file was called `app.tsx`, but the import said `App.tsx`. Windows ignores upper and lower case in file names, but Vercel (Linux) does not. I fixed it myself with `git mv`.
 
Claude also explained the difference between Bootstrap and Tailwind CSS. I decided to switch to Tailwind to challenge myself, and rewrote the components myself.
 
## Detailed Log
 
| Date | What I asked for | What I did myself / learned |
| --- | --- | --- |
| 26 Oct - 3 Nov | Explanation of the brief, Kanban card templates, design suggestions and the Stavanger theme | Made the cards, sprints, style guide, design and prototypes in Figma myself |
| 1 - 3 Nov |  Switching to Tailwind | Learned about generic types, useEffect and utility classes |
| 19 - 22 Nov | Help with the README, image credits and test tools | Wrote the README in my own style, found the photographers myself and chose Lighthouse, WAVE and the W3C validator |
| 24 - 28 Nov | A review of all my files, deploying to Vercel, Lighthouse results and developer feedback | Fixed the build with `git mv`, fixed layout shift and added `decoding="async"`. Final desktop Lighthouse: 99 / 100 / 100 / 100 |
| 30 Nov | Structure, a draft and language corrections for my reflection | Edited the draft and added my own thoughts |
 
## Compliance With AI Policy
 
I reviewed the assignment's AI policy. I used AI for brainstorming, explaining concepts, drafting documentation that I reviewed and edited. All AI assistance received during the project is recorded in this log.