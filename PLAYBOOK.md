# Daily "In this town" Shorts: how to make a batch

Work in a new folder outside this repo: copy `engine/*` there and run `bash setup.sh` in it.
`script.py` and the `Lz` array in `main.js` hold the newest set of 10 videos (2027-01-02; earlier sets are in the git history). Read both, and `lib.js`, as the worked example. Then replace only `V` and `Lz` (plus any new props) with the new batch.

## Writing
- 10 new rules, none the same as or close to an entry in `used.json`. Six short lines each, 12-16 s:
  rule, example, bigger example, "Everybody ... Except me", the turn, punchline. Vary it: not every video needs "Except me".
- Vary places, props, cast, sky (day, sunset, snow) and the kind of joke, so no two feel like one template.
- Family-safe, original. No real people, brands, politics, religion, tragedies, stereotypes, known characters, song lyrics or lines from other videos. No dangerous stunts a child could copy.

## Data
- `V` entry: (id "01_slug".."10_slug", sky, 6 lines). Line: (N, spoken text, caption or None, [(sound, fraction of line)]).
  Sounds: whoosh pop boing thud twinkle bell ice rain sizzle thunder cluck splash crunch quack. The id number must match the position in `Lz`. New sounds: tuba drum ding honk knock. A line can end with {"hold": seconds after the line, "echo": fraction where an echo starts}.
- `Lz[i]` has one function per line. It creates its actors and props and returns (t,p,d,sd)=>{...}: t seconds, p 0..1 through the spoken line, d shot length, sd spoken length. Actors are reset before every frame.
- S.lava, S.dark, S.in(color,noWindow), S.space=1, S.sh (shadow range) set the scene.

## Steps
1. `python3 audio.py`. Any "OOV word skipped" means a word is silent: add it to the lexicon (copy the sound pattern of a similar word) or change the word, and run again.
2. `python3 transcribe.py`: each line should be recognisable.
3. `node shoot.js still 0,1,...,9`, then `bash mont.sh <ids>`, and LOOK at every sheet. Fix cropped faces or signs, hidden jokes, overlaps.
4. `node shoot.js film 0,2,4,6,8 > r1.log 2>&1` and `node shoot.js film 1,3,5,7,9 > r2.log 2>&1`, both in the background, about 15 minutes. Keep waiting in the foreground until all are done.
5. Check each MP4 with ffprobe (1080x1920, sound, 10-20 s) and look at 3 frames of each. Leave out any video that is broken or not funny. Fewer good ones beats 10.

Add new words to engine/lexicon_extra.txt. Helpers near the top of `Lz` (rope, leaves, house, post, donut, table, sunM, button, night, can, drops, light, beard, swap, birdHead, snowman, carrot, board) can be reused, but not the same jokes. Newer props: moon, stars, book, wall + shade (wall shadows), sweater, suitcase, birdie, couch, lift (elevator), ped, statue, nest, dog, horse, clock, helmet, globe, gsign. nite() gives a night sky. From 2026-12-31: fp (face on anything), partyHat, snowcap, cal, bus, vend, cookie, sock, foot, fish, boat, lake, splash, cake, candle, turtle, hill, chips, puddle, longHair, rock, shelf, dino, front (house with door and window faces), hearts. From 2027-01-01: cuteEyes, duckling, bars, cell (jail), plate (small sign), alien, ufo, trashcan, mop, camera, trophy, podiums, vac, tall (grass), yawn, nightcap, hbed + inBed, monster, limbs, pizzaS, broc, cakeC, counter, teeth, wig, bigbox, junk, fishlet, pedestal, museum, furHat, and tintT(town color, flake color). From 2027-01-02: torus, cone, googly (eyes that look around), kevin (pothole), tcone, paddle + raise (vote signs), chair, bandsman, tuba, drumkit, triangle, trumpet, wave3 (sound rings), monday, umbrella, gnome, lids + blinkK (the viewer's eyelids), fence, lawn, toilet, goose, ticket, sandwich, mirror + reflect, creamPie, pie, mountain, bubble (speech), yeti, stampP, parcel, mailbox, ringF, penguin, arch (rainbow), bucket, roller, ladder. Keep small things and faces above y 2.5, or lower the camera target, so the captions do not cover them.
