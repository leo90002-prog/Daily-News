# ZIGGY 77: soccer series, season 1 (approved by Manlee on 2026-12-28)
Made-up players and teams only. No real footage, clubs, kits, names or songs. 17-20 s, cut to a 120 bpm original beat.
Worked example: engine/soccer.js + saudio.py + shoot_s.js (`node shoot_s.js film 0`). Each episode: title card, one big moment, "NEXT:" teaser.
Cast: Ziggy 77 (Comets, orange, purple headband), team mates 8 and 14, The Fridge (giant grey keeper, blue gloves, magnets).
1 The 93rd Minute: bicycle kick beats the Turtles. Next: The Fridge.
2 The Fridge: a keeper as big as the goal saves everything, until Ziggy finds the one gap.
3 The Wall: a free kick over an eight-man wall that keeps getting taller.
4 Wrong Boots: Ziggy's boots go missing; he plays in slippers.
5 Own Goal: the worst moment of his season, played like a highlight.
6 The Bench: dropped, he watches the Comets lose.
7 Snow Day: a blizzard match with a ball nobody can see.
8 Keeper for a Day: the Comets' keeper is hurt, so Ziggy goes in goal.
9 Extra Time: the final against The Fridge's team, level at 120 minutes.
10 The Last Penalty: Ziggy against The Fridge, for the cup.

## Keeping the story going
- Read series.json first: it says which episode is next and how each one ended. Open with 1-2 s that recall the last episode, then the title card, then today's moment.
- Things stay changed: injuries, lost boots, scores and places in the table carry over. Same faces, kits and numbers every time.
- Season arc: Ziggy becomes a hero (1), meets a keeper he can barely beat (2), gets cocky (3), then things go wrong (4-6), he earns his place back by helping others (7-8), and faces The Fridge again for the cup (9-10).
- Each episode needs its own main moment and camera ideas. Do not reuse the Episode 1 bicycle kick.
- To make one: copy soccer.js to a new file, change the shot list `S`, the captions, `window.N` and the id; change the hits in saudio.py to match the cuts; point soccer.html at the new file; check stills, then film.
