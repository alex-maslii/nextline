# Visual concepts in Figma Make

How to turn the three [directions](../directions.md) into visual concepts, so the designer can choose a direction and a look (decisions 1 and 3). The final app is built in code with Ionic. These concepts are for choosing, not for building.

## Before you start

- **Leave the product brief out of Figma.** It is confidential and names the client. The guidelines and the prompts hold everything Make needs, with neutral names. Leave out the survey and the research notes too.
- **Leave out screens of other apps.** Mobbin allows only limited use, and their look is already described in the guidelines. Attach only our own pictures.
- **Check content training.** On Starter and Professional teams, Figma trains its models on your content unless a team admin turns this off: team settings, AI section, "Content training". On Organization and Enterprise plans it is off.
- **Keep the files private.** Do not publish them, and do not share them with the Community.

## Steps

| Step | In Figma Make | Prompt | Attach from [sketches](../sketches/) |
|---|---|---|---|
| 1 | Create a Make file, "A. You choose". Open the Files tab, then the folder `guidelines`, and upload [Guidelines.md](Guidelines.md). It replaces the empty one | None | |
| 2 | Choose the model Claude Opus. Figma recommends it for exact work | [1](prompts.md#1-direction-a-main-screens) | `a2-compare.png`, `a3-check.png` |
| 3 | Fix what looks wrong now, because B and C inherit it | [7](prompts.md#7-fix-one-thing), or the edit tool | |
| 4 | Add the other screens | [2](prompts.md#2-direction-a-the-other-screens) | `home.png`, `switched.png` |
| 5 | Make it clickable | [3](prompts.md#3-direction-a-clickable) | |
| 6 | Duplicate the file, name it "B. We suggest" | [4](prompts.md#4-direction-b) | `b2-suggestion.png`, `b3-step-free.png` |
| 7 | Duplicate the file of A again, name it "C. Wait or go" | [5](prompts.md#5-direction-c) | `c2-wait-or-go.png`, `c3-waiting.png` |
| 8 | Optional, in the file of A: compare the two open choices about the look | [6](prompts.md#6-compare-the-two-open-choices-about-the-look) | |
| 9 | Put all three next to each other: Edit, Copy designs, Whole page. Then paste into a Figma Design file. This needs a paid or Education plan | | |

## Why it is split like this

These are Figma's own recommendations, checked on December 26, 2026:

- Make reads the [guidelines file](https://help.figma.com/hc/en-us/articles/33665861260823-Add-guidelines-to-Figma-Make) with every prompt. So the product, the look and the data are there once, and the prompts do not repeat them.
- [Prompts](https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file) start with the task, the context and the constraints. The layout comes first, the behavior after it.
- [One or two pictures](https://help.figma.com/hc/en-us/articles/31304529835671-Attach-designs-and-images-to-a-prompt) per prompt give the closest result. Each prompt says what the pictures are for.
- [Duplicating a file](https://developers.figma.com/docs/code/how-to-write-great-prompts/) costs no credits and clears the chat history. It also keeps the three concepts in the same look, so the comparison is about the direction.
- Figma's [prompt framework](https://www.figma.com/blog/designer-framework-for-better-ai-prompts/) names the parts: task, context, elements, behavior, constraints.
- Make works best with [full-screen pages](https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file). That is why the prompts ask for a wide board with phones on it.

## Not approved yet

The concepts show our recommendations, so you can judge them on a screen:

| On the screen | Open question |
|---|---|
| Issuer line in the notice on Home, "Plan a different trip" below the journeys, "Alert sent" before a switch | Choices 8, 9 and 11 in [copy additions](../copy-additions.md) |
| Ticket status larger than step-free status, near-black button, plain ticket status | Decision 3, [visual direction](../visual-direction.md) |
| B: a suggestion without a check step | B needs a rule for the suggestion, see [directions](../directions.md) |
| C: "Arrive by 09:01 if you wait" | This time depends on the Blue line. Choice 1 in the copy additions recommends against it |
| C: the waiting screen and its texts | New state and new texts, not in the approved matrix |
