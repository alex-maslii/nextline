# Script for the video

626 words. At 130 words a minute, that is 4:48 minutes. The prototype takes 2:16 of it. The limit is 5:00, so 11 seconds are left for clicks and pauses.

## Before you record

- **Slides:** open them in Google Slides, in presentation mode, on slide 1. After the prototype, type 10 and press Enter to go to slide 10. Slides 7 to 9 show the same screens as the prototype. They are for people who read the deck later.
- **Prototype:** open https://nextline-prototype.vercel.app/?flow=switch&phone=iphone in a second window. It is flow 1 on iPhone. Do not click anything in it yet.
- **Window size:** about 1450 × 840 or larger. Then the whole phone and the panel beside it are visible, and no button is cut off.
- **Browser:** zoom at 100%. Hide bookmarks, other tabs and notifications, so that no private detail is in the video.
- **Two sentences to check:** they are in square brackets, on slides 5 and 6. The agents wrote them, and the project files do not prove them. Change them if they are not right. Keep about the same length.
- **Question about slide 6:** did you run the prompts for ChatGPT and Figma Make, and what did each one make? The files prove only that the prompts were written. If you did not run them, change the sentence and leave slide 6 as it is.
- **Do one practice run.** If something goes wrong in a flow, click “Start again” in the panel.

## Script

“Tap” means a click on the phone. The panel is beside the phone.

| Time | On the screen | Say | Words |
|---|---|---|---|
| 0:00 | Slide 1 | Hi. This is NextLine, a transit app. When a trip is disrupted, it shows riders another way. I designed it with a team of AI agents. | 26 |
| 0:12 | Slide 2 | First, the problem. We have 42 usable answers from a rider survey. 26 of these riders did not know what to do when their trip was disrupted. 18 did not find out in time. And for 33, it matters if their ticket is valid on another journey. It is a small survey, not proof. | 54 |
| 0:36 | Slide 3 | The brief asks for four things. Tell riders. Show up to three other journeys. Let them switch, and switch back. And be clear when there is nothing yet, or when it is over. | 33 |
| 0:52 | Slide 4 | The work has six decision points. At each one, the agents stop, and I decide. | 15 |
| 0:59 | Slide 5 | One decision was the direction. A shows up to three equal journeys. B suggests one. C asks first: wait, or go? I chose A. [In the survey, no single way out won, so I let riders choose.] *(Change this if it is not right.)* | 37 |
| 1:16 | Slide 6 | Seven agents worked in Claude Code. Each one has one job, like the build or the quality check. [I also used ChatGPT and Figma Make for early ideas about the look.] *(Change this if it is not right.)* | 31 |
| 1:30 | **Prototype, flow 1.** Lock screen | Now the prototype. My train leaves at 08:05. The alert says that it is disrupted. It also says what I can do: take the L4 at 08:02, and arrive 12 minutes later than planned. | 34 |
| 1:46 | Tap the alert | At the top, I see the reason, and when the line is expected back. Below are three journeys: another line, a replacement bus and a later train. Each card shows how much later I arrive, and if my pass is valid. | 41 |
| 2:05 | Tap the wheelchair switch, wait, tap it again | This switch shows only step-free journeys. The L4 has stairs on the way, so it goes away. The bus has a low floor, so it stays. | 26 |
| 2:17 | Tap the 08:10 bus. Then tap **Go back** | My pass is not valid on the bus. So the app warns me, and says that I need a different ticket. I could still switch, but I go back. | 29 |
| 2:30 | Tap the 08:02 L4. Wait. Then tap **Switch trip** | I take the L4 instead. This sheet shows the new trip and the original one, so I can compare them again. Then I confirm. | 24 |
| 2:41 | Home, after the switch | Home shows my new trip and my new arrival time. The original trip is still here. The app never switches by itself. | 22 |
| 2:51 | Tap **Switch back**. Wait. Then tap **Switch back anyway** | I can still switch back. The app tells me that the 08:05 is still disrupted. It also says when the line is expected back. But the choice is mine. | 29 |
| 3:05 | **Flow 2.** In the panel, click **No other journeys yet**. Tap the alert. Wait. At “I check again”, tap **Check again** | Flow two. There are no other journeys yet. The app says so, and it shows when it last checked. I can plan a different trip, or check again. I check again, and now it finds three. | 36 |
| 3:21 | **Flow 3.** In the panel, click **You switched**. Tap the alert. Do not choose | Flow three. I switched, and now the disruption ends. I see both trips with their times. I can keep the new one, or go back. Nothing changes by itself. | 29 |
| 3:35 | **Android.** In the panel, click **Android**. Tap the alert | This is the same flow on Android. The words and the steps are the same. The font, the buttons and the tabs follow Google’s guidelines. | 25 |
| 3:46 | Slide 10. Go back to the slides, type 10 and press Enter | Of 19 rider needs, the design covers 16. Three are left out on purpose: email and SMS, vouchers, and refunds. | 20 |
| 3:55 | Slide 11 | The quality check ran seven times. Failed checks went from six to zero. But here is one real AI mistake. I opened the prototype in my own window, and the tab bar cut off a button. More than 160 browser tests and four quality checks had missed it. On a computer, they had only used the full height of a phone. Now they also use smaller sizes. | 67 |
| 4:26 | Slide 12 | What comes next? Nobody has tried this on a real phone, with a screen reader, or with riders. The first thing to test is the step-free switch, because its icons have no visible words. We also have open questions for engineering about the data. Thank you for watching. | 48 |
| 4:48 | End | | **626** |

## If it is too long

Leave out these rows first. The story still works without them:

1. The wheelchair switch in flow 1.
2. The bus in flow 1.

## Where the facts come from

- Survey and rider needs: [research summary](../workflow/research-summary.md)
- Decision points: [project log](../workflow/project-log.md). Directions: [directions](../workflow/directions.md)
- What each flow shows: [main flows](../workflow/flows.md)
- Checks: [quality report](../workflow/quality-report.md). The mistake: number 18 in the [AI error log](../workflow/ai-error-log.md)
