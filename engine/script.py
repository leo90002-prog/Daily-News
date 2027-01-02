N='N'
# line: (voice, text, caption or None, [(sound, fraction)], optional {hold: seconds after the line, echo: fraction where the echo voice starts})
V=[
("01_pothole_kevin","day",[
 (N,"In this town, we named our pothole Kevin.",None,[("pop",.8)]),
 (N,"Kevin ate a traffic cone.",None,[("crunch",.75)],{"hold":.45}),
 (N,"Then he ate the mayor's car.",None,[("whoosh",.4),("crunch",.85)],{"hold":.5}),
 (N,"So we all voted to fix Kevin.",None,[("pop",.4),("pop",.5),("pop",.6)]),
 (N,"Kevin came to the meeting.",None,[("thud",.3)],{"hold":.5}),
 (N,"Kevin voted no.",None,[("boing",.7),("whoosh",1.75),("crunch",2.1)])]),
("02_band","sunset",[
 (N,"In this town, a band follows everyone around.",None,[("tuba",.35),("drum",.6),("drum",.75)]),
 (N,"Grandma got the drums.",None,[("drum",.2),("drum",.45),("drum",.6),("drum",.75),("drum",.95)],{"hold":.5}),
 (N,"My dad got one triangle.",None,[("ding",.95)],{"hold":.8}),
 (N,"Last night, I wanted a cookie.",None,[("twinkle",.6)]),
 (N,"I was very, very quiet.",None,[("pop",.3),("pop",.6),("pop",.9)],{"hold":.5}),
 (N,"The tuba was not.",None,[("tuba",1.0),("tuba",1.5)])]),
("03_monday","day",[
 (N,"In this town, we got rid of Monday.",None,[("whoosh",.6)]),
 (N,"We had a big party.",None,[("twinkle",.1),("pop",.5),("pop",.8)],{"hold":.5}),
 (N,"Then I saw it, all alone in the rain.",None,[("rain",.1),("rain",.6)],{"hold":.5}),
 (N,"So I took it home.",None,[("twinkle",.4)],{"hold":.5}),
 (N,"My dad said we could keep it.",None,[("pop",.5)]),
 (N,"Now it is Monday every day.",None,[("boing",.1),("boing",.55),("boing",1.0),("boing",1.4)])]),
("04_gnomes","sunset",[
 (N,"In this town, the gnomes only move when you blink.",None,[("pop",.5)]),
 (N,"Blink.",None,[("whoosh",1.0),("pop",1.8)],{"hold":1.3}),
 (N,"Blink again.",None,[("whoosh",.7),("thud",1.4)],{"hold":1.3}),
 (N,"I tried to stay awake all night.",None,[("bell",.5)]),
 (N,"They just wanted a hug.",None,[("twinkle",.5)],{"hold":.5}),
 (N,"Okay. Now you blink.",None,[("whoosh",1.25),("boing",1.5)])]),
("05_chairs","day",[
 (N,"In this town, the chairs get a turn too.",None,[("boing",.5)]),
 (N,"All day, we sit on them.",None,[("thud",.5)]),
 (N,"At six o'clock, they sit on us.",None,[("bell",.05),("thud",.8)],{"hold":.5}),
 (N,"The couch picked my dad.",None,[("thud",.35)],{"hold":.5}),
 (N,"I got the little stool. Lucky me.",None,[("pop",.4)]),
 (N,"Please, nobody tell the toilet.",None,[("thud",1.1),("thud",1.35),("thud",1.6),("splash",1.75)])]),
("06_goose_police","day",[
 (N,"In this town, the geese are the police.",None,[("honk",.55)]),
 (N,"Grandma got a ticket for old bread.",None,[("honk",.3),("pop",.5)]),
 (N,"The mayor tried to run.",None,[("whoosh",.4),("honk",.9)]),
 (N,"Nobody outruns a goose.",None,[("thud",.15),("honk",.9)],{"hold":.5}),
 (N,"I got a ticket for waving.",None,[("honk",.45),("pop",.6)],{"hold":.45}),
 (N,"The fine is forty sandwiches.",None,[("crunch",1.0),("honk",1.25),("honk",1.45)])]),
("07_tomorrow_mirror","day",[
 (N,"In this town, the mirrors show you tomorrow.",None,[("twinkle",.5)]),
 (N,"Grandma saw a new hat.",None,[("twinkle",.5)]),
 (N,"My dad lost his mustache.",None,[("thud",.6)],{"hold":.45}),
 (N,"I saw pie all over my face.",None,[("boing",.5)],{"hold":.45}),
 (N,"So I stayed home all day.",None,[("thud",.5)]),
 (N,"But the pie knows where I live.",None,[("knock",.3),("whoosh",1.25),("splash",1.45)])]),
("08_echo","day",[
 (N,"In this town, the echo has opinions.",None,[("pop",.6)]),
 (N,"I yelled, hello. It yelled, nice hat.",None,[("pop",.66)],{"hold":.7,"echo":.62}),
 (N,"My dad sang a song. It yelled, please stop.",None,[("ding",.1),("ding",.25),("thud",.75)],{"hold":.7,"echo":.68}),
 (N,"Grandma yelled, I love you.",None,[("twinkle",.5)],{"hold":.6}),
 (N,"It yelled, who is this?",None,[("thud",.5)],{"hold":.8,"echo":.4}),
 (N,"It was only trying to sleep.",None,[("boing",.6)])]),
("09_mail_anything","snow",[
 (N,"In this town, you can mail anything.",None,[("pop",.6)]),
 (N,"Grandma mailed a hug.",None,[("pop",.45),("twinkle",.65)],{"hold":.5}),
 (N,"The mayor mailed a horse.",None,[("thud",.6)],{"hold":.6}),
 (N,"So I mailed myself to the beach.",None,[("thud",.4)]),
 (N,"I only had one stamp.",None,[("pop",.6)]),
 (N,"This is not the beach.",None,[("ice",.5),("pop",1.3),("pop",1.5),("pop",1.7)])]),
("10_rainbow_paint","day",[
 (N,"In this town, we paint the rainbow by hand.",None,[("twinkle",.5)]),
 (N,"Grandma does the red.",None,[("splash",.5)]),
 (N,"My dad does the blue.",None,[("splash",.45),("splash",.8)]),
 (N,"Then we ran out of paint.",None,[("thud",.6)]),
 (N,"The mayor said, I will order more.",None,[("pop",.6)]),
 (N,"He ordered beige.",None,[("thud",.55),("honk",1.7)])]),
]
