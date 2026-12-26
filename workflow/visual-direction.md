# Visual direction

**Proposal for decision 3, December 25, 2026, updated December 26 after the survey check. Not approved yet.** White pages, plain rows and one near-black button, after Airbnb, Uber and Bolt. Pictures: [our screens](sketches/) and slides 3 to 13 of [UI and UX directions](https://docs.google.com/presentation/d/1s0smKHjSBFRaWuE7dPLrSaORhmGjLzIM6I9w1tg_wAI/edit) (private).

## Open decisions

- **Buttons: near-black or blue?** We propose near-black, because blue is also the disrupted line.
- **Valid ticket: plain or green check mark?** We propose plain, because green is also a line.
- **Left out:** the [extra cost](https://d3cez36w5wymxj.cloudfront.net/wp-content/uploads/2026/01/22092923/Disruption-Improving-Passenger-Experience-Jan26.pdf#page=12) of another ticket. We do not know if ticketing has it, so engineering has to answer.

## Color and contrast

| Color | Value | Use | On white | On grey |
|---|---|---|---|---|
| Near-black | `#16181D` | Text, main button, keyboard focus | 17.8:1 | 15.7:1 |
| Grey | `#565B66` | Small details, bus badge | 6.8:1 | 6.0:1 |
| Red | `#A8200D` | Problems, with words. Alert badge | 7.3:1 | 6.5:1 |
| Blue line | `#0A55C4` | Line badge only. Set by the operator | 6.8:1 | 6.0:1 |
| Green line | `#11652B` | Line badge only. Set by the operator | 7.2:1 | 6.4:1 |
| Switch | `#868B96` | A switch that is off | 3.4:1 | 3.0:1 |
| Light grey | `#F0F1F4` | Notices, second button | | |
| Border | `#D9DCE3` | Thin lines, card borders | | |

## Type and size

- iOS system font. Sizes in rem, so text grows with the phone setting.
- **28 bold:** page title, main time. **20 bold:** headings, times in rows. **16 semibold:** buttons, minutes later.
- **16:** main text, ticket status. **14:** step-free, source. **13 bold:** line badge. **12:** alert badge. **10:** tabs.
- Margin 16. Main button 56 high, second 50, small 44. Rows 48 or more. Corners 12, line badge 6.

## Rules

1. Color marks lines and problems, nothing else. At most one near-black button on each screen or sheet.
2. Journeys are rows with thin lines between them. Cards are for the rider's own trip and B's suggestion. Every list ends with the source of its times, then "Plan a different trip" as a second button.
3. Bold times on the left, bold minutes later on the right. Line, ticket and step-free status below. The ticket comes first and is larger, because 33 of 42 riders rated it important. The cost: on a short screen (664 px high), the last lines of the third journey need a scroll.
4. A journey that cannot be chosen is not dimmed. Words say why.
5. Text starts at the left edge, also in sheets. No drawings and no offers on disruption screens.
6. Icons are Ionicons: outline, filled for the open tab, always with text beside them.
7. Keyboard focus is a 2 px near-black line with a 2 px gap. On rows and tabs it is inside the edge.
8. At 200% text nothing is cut, hidden or shortened. Pages and sheets scroll, and the tab bar grows.

## Ionic parts, version 9.1.2 in iOS mode

| Part | Component | What we change |
|---|---|---|
| Buttons | `ion-button` | Color, corner, height |
| Journey row | `ion-item` | Own layout inside |
| Badges | `ion-badge` | Line: color, corner. Alert on the Home tab (S3): red, white number |
| Notice | None | Our own light grey block with `ion-icon` |
| Sheets | `ion-modal` | Corner. As high as the content, then it scrolls |
| Switches | `ion-toggle` | Darker "off" color. The default is about 1.2:1 |
| Alert setting | `ion-radio-group` | Second line under each choice |
| Tabs | `ion-tab-bar` | Color. Label and height in rem, so they grow |
| Focus | `.ion-focused` | Our own line. The default fill is about 1.4:1 |
