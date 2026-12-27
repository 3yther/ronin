# The Great Wave desktop

Chosen in ASFA, under System, "Your desktop".

**The picture.** *Under the Wave off Kanagawa*, Katsushika Hokusai, about 1831. The scan is The Metropolitan Museum of Art's
(object 45434, JP1847), which the museum marks as public domain under its Open Access policy.

**The three files in `web/dist/`**, all made from that scan:

- `wave.webp`: the inks with the paper grain taken out.
- `wave-maps.webp`: two masks, one above the other. Top: where the sky is. Bottom: the line block.
- `wave-paper.webp`: the grain of the sheet, from an empty part of the sky.

**How it moves** (`web/src/wave.js`). The ink is bent by a handful of slow swells, one for the crest, one for the claws, one for each boat
and so on, while the grain stays put. The title, his signature and Mount Fuji are held still. It prints itself block by block the first
time in a session, and from the line block after that. Going into ASFA runs it backwards: the colours lift off, then ink spreads from
where you pressed until the sheet is the colour of the page. The colours follow the real sun: day, dusk, and an indigo night.

It draws thirty frames a second (every frame while printing or leaving), and nothing at all while windows cover it. The samurai scene isn't drawn while it is up.
To look at other times of day, use Preview a Look in Ronin's menu.
