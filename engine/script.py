import json
# (voice, spoken, caption or None, sfx[(name,frac)])
N='N'
V=[
("01_sneeze","day",[
 (N,"In this town, every time you sneeze, you blast off into the sky.",None,[("whoosh",.62)]),
 (N,"The baker sneezed once. He landed on the town hall.",None,[("whoosh",.3),("thud",.8)]),
 (N,"The mayor caught a cold. Nobody has seen him since Tuesday.",None,[("twinkle",.3)]),
 (N,"Everybody flies. Except me. I never sneeze.",None,[("whoosh",.12),("whoosh",.3)]),
 (N,"Then my neighbor got a cat.",None,[("pop",.6)]),
 (N,"Ah, ah, achoo!","AH... AH... ACHOO!",[("whoosh",.68)])]),
("02_big_head","day",[
 (N,"In this town, every time you lie, your head gets bigger.",None,[("boing",.7)]),
 (N,"My friend said, I'm five minutes away.",None,[("boing",.6)]),
 (N,"The salesman said, this car is like new.",None,[("boing",.55),("thud",.8)]),
 (N,"The mayor gave one speech. Now he blocks the sun.",None,[("boing",.4),("boing",.6)]),
 (N,"Everybody lies. Except me. I have never told a lie.",None,[("pop",.4)]),
 (N,"Okay. Maybe one.",None,[("boing",.35),("boing",.6),("boing",.85)])]),
("03_nobody_runs","sunset",[
 (N,"In this town, nobody ever runs.",None,[]),
 (N,"The police chase the robber at walking speed.",None,[("pop",.5)]),
 (N,"The marathon started in March. They are almost done.",None,[("twinkle",.7)]),
 (N,"Nobody runs. Except me.",None,[("pop",.5)]),
 (N,"Because the ice cream truck is leaving!",None,[("bell",.1),("bell",.5)]),
 (N,"Huss! Huss! Huss! Huss!","HUSS HUSS HUSS HUSS",[("bell",.3)])]),
("04_too_cold","snow",[
 (N,"In this town, it is so cold that if you stop moving, you freeze.",None,[("ice",.88)]),
 (N,"The mailman stopped to tie his shoe.",None,[("ice",.7)]),
 (N,"Grandma waited for the bus. She is still waiting.",None,[("ice",.4)]),
 (N,"Everybody froze. Except me. I never stop dancing.",None,[("pop",.4)]),
 (N,"Then my phone said, updating, please wait.",None,[("bell",.4)]),
 (N,"Oh no.",None,[("ice",.55)])]),
("05_dance_money","day",[
 (N,"In this town, you don't pay with money. You pay with dance moves.",None,[("pop",.6)]),
 (N,"Bread costs one spin.",None,[("whoosh",.55)]),
 (N,"A house costs the whole routine.",None,[("twinkle",.5)]),
 (N,"Everybody is rich. Except me. I can't dance.",None,[("pop",.4)]),
 (N,"Then I slipped on a banana.",None,[("boing",.45),("whoosh",.6)]),
 (N,"Now I own the bank.",None,[("twinkle",.3)])]),
("06_phone_shrink","day",[
 (N,"In this town, every time you check your phone, you shrink.",None,[("pop",.75)]),
 (N,"My brother checked it twice. Now he rides the cat.",None,[("pop",.2),("pop",.35)]),
 (N,"The teacher read one group chat. She lives in a shoe.",None,[("pop",.7)]),
 (N,"Everybody is tiny. Except Grandma.",None,[("thud",.75)]),
 (N,"She never had a phone.",None,[("thud",.1),("thud",.6)]),
 (N,"Grandma! Please watch your step!",None,[("whoosh",.4),("thud",.93)])]),
("07_chicken_mayor","day",[
 (N,"In this town, the mayor is a chicken. Nobody talks about it.",None,[("twinkle",.35)]),
 (N,"He gave one speech. He said, bawk.",None,[("cluck",.93)]),
 (N,"Now we pay our taxes in corn.",None,[("pop",.7)]),
 (N,"Everybody loves him. Except me.",None,[("pop",.5)]),
 (N,"I voted for the duck.",None,[("boing",.6)]),
 (N,"Quack.",None,[("twinkle",.3)])]),
("08_rain_cloud","day",[
 (N,"In this town, every time you complain, you get your own rain cloud.",None,[("rain",.6)]),
 (N,"My dad said, this soup is cold. Now it's cold and wet.",None,[("rain",.5)]),
 (N,"This guy hates waiting for the bus. He hasn't been dry in seven years.",None,[("rain",.05)]),
 (N,"Everybody complains. Except me. I love everything.",None,[("pop",.4)]),
 (N,"Then I stepped on a toy brick.",None,[("boing",.8)]),
 (N,"Ow!","OOOWWW!",[("thunder",.2),("rain",.3)])]),
("09_too_many_me","sunset",[
 (N,"In this town, every time you are late, you get a copy of yourself.",None,[("pop",.7)]),
 (N,"My teacher was late once. Now she grades twice as fast.",None,[("pop",.35)]),
 (N,"The bus driver is always late. There are forty of him.",None,[("pop",.4),("pop",.55),("pop",.7)]),
 (N,"Everybody has a copy. Except me. I am always on time.",None,[("pop",.4)]),
 (N,"Then I forgot to set my alarm.",None,[("bell",.7)]),
 (N,"Good morning, me!",None,[("pop",.15),("pop",.35),("pop",.55),("pop",.75)])]),
("10_floor_is_lava","sunset",[
 (N,"In this town, the floor is lava, every day at three o'clock.",None,[("sizzle",.35)]),
 (N,"My dad eats lunch on the car.",None,[("sizzle",.1)]),
 (N,"Grandma moved to the lamp post.",None,[("pop",.6)]),
 (N,"Everybody climbs. Except me. I bought lava proof boots.",None,[("twinkle",.65)]),
 (N,"They were ninety percent off.","THEY WERE 90% OFF.",[("sizzle",.5)]),
 (N,"Hot! Hot! Hot! Hot!","HOT! HOT! HOT! HOT!",[("boing",.1),("boing",.35),("boing",.6),("boing",.85)])]),
]
