// 초등학생용 쉬운 풀이. 뉴스는 "날짜#번호", 특집은 id. python3 magazine/kids.py 로 생성
const KIDS={
"2026-12-12#0": [
"은행들의 은행이 돈 빌리는 값을 조금 올렸어. 물건값이 너무 빨리 오르지 않게 하려는 거야.",
"Canada's main bank made borrowing cost a bit more, to stop prices rising too fast."
],
"2026-12-12#1": [
"미국의 중앙은행도 돈 빌리는 값을 올렸어. 빌린 돈에는 '이자'를 더 내야 해.",
"The U.S. central bank did the same: people who borrow pay more interest."
],
"2026-12-12#2": [
"몇몇 동네에서 국회의원을 새로 뽑았어. 총리네 팀 자리가 조금 늘었어.",
"A few areas picked new lawmakers, and the Prime Minister's team gained a little."
],
"2026-12-12#3": [
"러시아 대통령은 전쟁을 언제 끝낼지 말하지 않았어. 더 많은 땅을 갖겠다고만 했어.",
"Russia's president did not say when the war will end, only that he wants more land."
],
"2026-12-12#4": [
"이란은 난방용 가스가 모자라서 하루 동안 회사와 학교 문을 닫았어.",
"Iran was short of gas for heating, so offices closed for a day and school went online."
],
"2026-12-12#5": [
"다이애나 왕자비가 입었던 검은 드레스가 경매에서 아주 비싸게 팔렸어.",
"A black dress Princess Diana once wore sold for a huge price at auction."
],
"2026-12-12#6": [
"큰 컴퓨터 칩 회사 사장님이 월급을 1년에 1달러만 받기로 했어. 그래도 회사 주식은 아주 많이 갖고 있어.",
"The boss of a big chip company will take $1 a year in pay, though he owns lots of company shares."
],
"2026-12-13#0": [
"문 닫은 자동차 공장을 팔지 않기로 했어. 정부가 돈을 보태지만, 차를 언제 만들지는 아직 몰라.",
"A closed car factory won't be sold. Government will help pay, but no cars are promised yet."
],
"2026-12-13#1": [
"다른 나라에서 캐나다로 올 때는 가져오면 안 되는 물건이 있어. 선물은 검사할 수 있게 포장하지 않는 게 좋아.",
"Some things can't be brought into Canada, and it's best not to wrap gifts before the border."
],
"2026-12-13#2": [
"기름값이 뚝 떨어졌어. 그러면 차에 넣는 기름도 싸질 수 있어.",
"Oil got much cheaper, which can make gas for cars cheaper too."
],
"2026-12-13#3": [
"이스라엘에 나라 살림을 이끄는 새 총리가 생겼어.",
"Israel has a new prime minister to lead its government."
],
"2026-12-13#4": [
"둘로 나뉜 섬나라 키프로스가 서로 오갈 수 있는 길을 두 곳 더 열기로 했어.",
"The divided island of Cyprus will open two more crossing points between its two sides."
],
"2026-12-13#5": [
"유럽은 담배와 전자담배에 세금을 더 붙이기로 했어. 비싸지면 덜 피우게 될 수 있어.",
"Europe will tax cigarettes and vapes more; higher prices may mean less smoking."
],
"2026-12-13#6": [
"어떤 부자가 지구를 깨끗하게 지키는 데 아주 큰 돈을 쓰겠다고 약속했어.",
"A very rich woman promised a lot of money to help protect the planet."
],
"2026-12-14#0": [
"캐나다와 인도가 서로 물건을 사고팔 때 내는 세금을 낮추기로 했어.",
"Canada and India agreed to lower the extra taxes on things they sell each other."
],
"2026-12-14#1": [
"코스트코가 지난 석 달 동안 물건을 더 많이 팔았어.",
"Costco sold more over the last three months."
],
"2026-12-14#2": [
"힘센 나라의 대표들이 미국에 모였어. 똑똑한 컴퓨터(AI)를 안전하게 쓰는 방법을 이야기해.",
"Leaders of big countries met in the U.S. to talk about using AI safely."
],
"2026-12-14#3": [
"캐나다는 다른 나라 정보를 알아내는 비밀 팀이 있다고 밝혔어.",
"Canada said it has a secret team that gathers information from abroad."
],
"2026-12-14#4": [
"큰 공사를 빨리 시작하게 하는 새 규칙을 두고 어른들이 투표를 앞두고 있어.",
"Lawmakers are about to vote on a rule to start big building projects faster."
],
"2026-12-14#5": [
"프랑스 정부를 바꾸자는 투표가 있었지만, 찬성이 모자라서 정부가 그대로 남았어.",
"There was a vote to remove France's government, but too few agreed, so it stayed."
],
"2026-12-15#0": [
"예전에 캐나다를 이끌었던 총리 할아버지가 돌아가셨어. 그래서 깃발을 낮게 달았어.",
"A former Canadian prime minister died, so flags fly lower to honour him."
],
"2026-12-15#1": [
"믹서기 컵 중에 칼날이 빠질 수 있는 게 있어. 찌그러졌으면 쓰지 말고 새것으로 바꿔야 해.",
"Some blender cups can let the blade come loose. Stop using damaged ones and get a new cup."
],
"2026-12-15#2": [
"은행에서 돈을 빌린 사람은 이자를 조금 더 내게 됐어.",
"People who borrow from banks now pay a bit more interest."
],
"2026-12-15#3": [
"여러 나라 대표들이 모여 장사, 전쟁, AI 이야기를 시작했어.",
"World leaders began talking about trade, war and AI."
],
"2026-12-15#4": [
"미국 정부는 쓸 돈을 3월까지 정해서 문을 닫지 않게 됐어.",
"The U.S. set money to keep its government open until March."
],
"2026-12-15#5": [
"캐나다 하키팀이 독일까지 가서 경기를 해.",
"A Canadian hockey team is playing games all the way in Germany."
],
"2026-12-15#6": [
"중국에서 땅이 흔들리는 지진이 났어. 어른들이 집과 길이 괜찮은지 살피고 있어.",
"An earthquake shook part of China; officials are checking homes and roads."
],
"2026-12-16#0": [
"물건값이 오르는 속도가 느려졌어. 기름값이 싸진 덕분이야.",
"Prices are rising more slowly, thanks to cheaper gas."
],
"2026-12-16#1": [
"큰 회의가 끝났고, 캐나다·브라질·멕시코는 서로 돕기로 따로 약속했어.",
"The big meeting ended, and Canada, Brazil and Mexico made their own promise to work together."
],
"2026-12-16#2": [
"캐나다와 미국은 장사 규칙을 아직 합의하지 못했어.",
"Canada and the U.S. have not yet agreed on trade rules."
],
"2026-12-16#3": [
"캐나다는 '돈을 잘 갚는 나라' 점수에서 가장 높은 점수를 지켰어.",
"Canada kept the top score for being a country that can pay back its debts."
],
"2026-12-16#4": [
"2027년에는 아이 키우는 집 등이 정부에서 받는 돈이 조금 늘어나.",
"In 2027, families and others get a bit more money from the government."
],
"2026-12-16#5": [
"휴대폰 요금이 몇 년 전보다 훨씬 싸졌어.",
"Phone plans are much cheaper than a few years ago."
],
"2026-12-17#0": [
"많은 사람이 크게 세일하는 날보다 먼저 쇼핑을 했어.",
"Many people shopped before the big sale day."
],
"2026-12-17#1": [
"문 닫은 큰 백화점 자리에 새 가게들이 들어오고 있어.",
"New shops are moving into the spaces a big old store left."
],
"2026-12-17#2": [
"캐나다에서 한국 화장품이 인기가 많아지고 있어.",
"Korean skin care is getting popular in Canada."
],
"2026-12-17#3": [
"여러 나라가 함께 약속하는 글을 만들었는데, 브라질은 이름을 쓰지 않았어.",
"Countries wrote a shared promise, but Brazil would not sign it."
],
"2026-12-17#4": [
"러시아와 우크라이나가 서로 붙잡고 있던 사람들을 집으로 돌려보내기 시작했어.",
"Russia and Ukraine began sending captured people back home."
],
"2026-12-17#5": [
"기름값이 다시 올랐어.",
"Oil went up in price again."
],
"2026-12-18#0": [
"큰 공사를 빨리 허락하는 규칙이 정식 법이 됐어.",
"A rule to approve big projects faster is now law."
],
"2026-12-18#1": [
"캐나다에 사는 사람 수가 거의 늘지 않았어.",
"The number of people living in Canada barely grew."
],
"2026-12-18#2": [
"새 가게들이 여기저기 문을 열어.",
"New stores are opening in several places."
],
"2026-12-18#3": [
"해커 문제 때문에 주유소 기프트카드를 잠깐 못 써.",
"A computer attack means some gas-station gift cards are paused."
],
"2026-12-18#4": [
"유럽과 인도가 서로 물건을 더 싸게 사고팔기로 약속했어.",
"Europe and India agreed to make trading with each other cheaper."
],
"2026-12-18#5": [
"구글이 부모님 허락 없이 아이들에게 AI를 쓰게 했다는 문제로 큰돈을 내기로 했어.",
"Google will pay a lot of money over giving kids AI tools without parents' OK."
],
"2026-12-18#6": [
"세계 여러 나라의 모임인 유엔의 새 대표를 아직 못 정했어.",
"The United Nations still hasn't chosen its new leader."
],
"2026-12-19#0": [
"법원은 경찰이 이유 없이 차를 세우면 안 된다고 했어.",
"A top court said police can't stop drivers without a reason."
],
"2026-12-19#1": [
"경찰이 허락을 받으면 인터넷 회사에 정보를 달라고 할 수 있는 법이 생겼어. 걱정하는 사람도 있어.",
"A new law lets police ask tech companies for data with a warrant; some people are worried."
],
"2026-12-19#2": [
"어려운 사람을 돕는 돈을 내는 사람이 줄었어.",
"Fewer people are giving money to help others."
],
"2026-12-19#3": [
"올해는 크리스마스트리가 더 비싸. 먼 곳에서 실어 오는 값이 올랐기 때문이야.",
"Christmas trees cost more because trucking them from far away costs more."
],
"2026-12-19#4": [
"돈을 아끼려고 저렴한 가게에서 사는 사람이 늘었어.",
"To save money, more people are shopping at dollar stores."
],
"2026-12-19#5": [
"오타와 하키팀이 새 경기장을 더 빨리 짓고 싶어 해.",
"Ottawa's hockey team wants its new arena sooner."
],
"2026-12-20#0": [
"10월에는 사람들이 가게에서 물건을 덜 샀어.",
"People bought less in stores in October."
],
"2026-12-20#1": [
"미국 대통령이 한국에 '우리 물건도 더 사라'고 압박했어.",
"The U.S. president pushed Korea to even out the buying and selling between them."
],
"2026-12-20#2": [
"유럽이 틱톡에 규칙을 어겼다며 큰 벌금을 내라고 했어.",
"Europe told TikTok to pay a big fine."
],
"2026-12-20#3": [
"유엔 대표를 못 정해서 잠깐 대신할 사람을 두기로 했어.",
"With no new U.N. leader chosen, a temporary stand-in will be named."
],
"2026-12-20#4": [
"프랑스가 내년에 나라 돈을 어떻게 쓸지 드디어 정했어.",
"France finally decided how to spend its money next year."
],
"2026-12-20#5": [
"일본과 유럽도 돈 빌리는 값을 올렸어.",
"Japan and Europe also made borrowing cost more."
],
"2026-12-21#0": [
"해커 걱정 때문에 정부는 현금을 조금 두라고 했어. 은행에 맡긴 돈은 안전하다고 해.",
"Because of hacker worries, keep a little cash; the government says bank savings are safe."
],
"2026-12-21#1": [
"눈이 아주 많이 오는 폭풍이 온대. 길이 위험할 수 있어.",
"A big snowstorm is coming and roads may be dangerous."
],
"2026-12-21#2": [
"어린 선수들의 세계 하키 대회가 캐나다에서 열려.",
"A world hockey tournament for young players is coming to Canada."
],
"2026-12-21#3": [
"러시아가 크리스마스 때 잠깐 싸움을 멈추겠다고 약속했어.",
"Russia promised to pause fighting for a short time at Christmas."
],
"2026-12-21#4": [
"몬트리올에서 큰불이 났어. 전등과 촛불은 조심해야 해.",
"A big fire broke out in Montreal; be careful with lights and candles."
],
"2026-12-21#5": [
"한 동네의 크리스마스 불빛이 마음이 힘든 사람들을 돕고 있어.",
"Christmas lights in one neighbourhood raise help for people who are struggling inside."
],
"2026-12-22#0": [
"미국이 캐나다 자동차에 붙이는 세금을 두 배로 올리겠다고 겁을 줬어.",
"The U.S. threatened to double the extra tax on Canadian cars."
],
"2026-12-22#1": [
"크리스마스 저녁 재료값이 가장 싼 곳은 매니토바래.",
"Manitoba is the cheapest place for a Christmas dinner."
],
"2026-12-22#2": [
"크리스마스 전에 눈보라가 온대. 밖에 나갈 때 조심해.",
"A blizzard is coming before Christmas, so take care outside."
],
"2026-12-22#3": [
"큰 로켓이 올라갔다가 돌아오는 부분을 발사탑의 '팔'이 잡았어.",
"A giant rocket's lower part came back and the tower's arms caught it."
],
"2026-12-22#4": [
"새 유엔 대표가 뽑힐 때까지 두 달 동안 대신할 사람을 골랐어.",
"A stand-in was chosen to lead the U.N. for two months."
],
"2026-12-22#5": [
"이집트에서 3천 년 넘은 옛날 무덤을 찾았어.",
"A tomb over 3,000 years old was found in Egypt."
],
"2026-12-22#6": [
"스타벅스가 가게 100곳을 새로 꾸며.",
"Starbucks will redo 100 of its stores."
],
"2026-12-23#0": [
"크리스마스 전에 눈 폭풍이 와서 여행길이 늦어질 수 있어.",
"Snowstorms before Christmas may delay trips."
],
"2026-12-23#1": [
"사람들이 만일을 대비해 은행에서 현금을 많이 찾고 있어.",
"People are taking out more cash, just in case."
],
"2026-12-23#2": [
"세금 서류를 내는 마지막 날이 늦춰질 수도 있어. 아직 정해진 건 아니야.",
"The last day to file taxes might move later, but it's not decided."
],
"2026-12-23#3": [
"일 때문에 자기 차를 탄 사람에게 회사가 줄 수 있는 돈이 조금 올랐어.",
"The amount companies can pay workers for driving their own car went up a bit."
],
"2026-12-23#4": [
"로켓의 두 부분을 모두 다시 잡았어. 다시 쓰면 돈을 아낄 수 있어.",
"Both parts of the rocket were caught; reusing them could save money."
],
"2026-12-23#5": [
"유명한 영화배우이자 감독인 할아버지가 96세에 돌아가셨어.",
"A famous actor and director died at age 96."
],
"2026-12-23#6": [
"그리스에서 작은 돌로 그림을 만든 아주 오래된 바닥을 찾았어.",
"A very old floor picture made of pebbles was found in Greece."
],
"2026-12-24#0": [
"산타 할아버지가 지금 어디 있는지 인터넷이나 전화로 알아볼 수 있어.",
"You can check where Santa is online or by phone."
],
"2026-12-24#1": [
"올해는 큰 회사들이 다른 회사를 사는 일이 아주 많았어.",
"This year many big companies bought other companies."
],
"2026-12-24#2": [
"레이밴 선글라스를 만드는 회사가 캐나다 안경 가게 회사를 사려고 해.",
"The maker of Ray-Ban wants to buy a Canadian eyeglass-store company."
],
"2026-12-24#3": [
"캐나다 타이어 가게가 크리스마스 물건을 고르기 쉽게 바꿨어.",
"Canadian Tire changed how it sells holiday things to make choosing easier."
],
"2026-12-24#4": [
"문 닫을 만큼 힘든 가게가 작년보다 줄었어.",
"Fewer stores got into serious money trouble than a year before."
],
"2026-12-24#5": [
"미국과 중국이 장사 싸움을 잠시 더 쉬려고 해.",
"The U.S. and China want a longer break in their trade fight."
],
"2026-12-24#6": [
"외국 군인이 캐나다로 와서 살 수 있는 길이 생겼는데, 초대받은 사람은 아직 조금이야.",
"There is a new path for foreign soldiers to move to Canada, but few have been invited."
],
"2026-12-25#0": [
"총리가 크리스마스 인사를 하며 '함께하면 더 강해'라고 말했어.",
"The Prime Minister sent Christmas wishes: we are stronger together."
],
"2026-12-25#1": [
"크리스마스 연휴에는 은행, 우체국, 가게가 쉬는 날이 있어.",
"Banks, mail and shops are closed on some holiday dates."
],
"2026-12-25#2": [
"내일부터 어린 선수들의 하키 대회가 시작돼. 캐나다의 첫 상대는 스위스야.",
"The junior hockey tournament starts tomorrow; Canada plays Switzerland first."
],
"2026-12-25#3": [
"정부가 산타에게 열쇠를 가져다줬다는 재미있는 이야기야. 웃자고 만든 거야.",
"A playful story: the government rushed Santa a spare key. It's for fun."
],
"2026-12-25#4": [
"영국은 올해 크리스마스가 아주 따뜻할 수도 있대.",
"Britain may have a very warm Christmas."
],
"2026-12-25#5": [
"교도소에 몰래 들여온 나쁜 물건들을 직원들이 찾아냈어.",
"Prison staff found things that had been sneaked in."
],
"g20": [
"힘센 나라 대표들이 한 식탁에 모였는데, 모두가 같은 약속에 이름을 쓰지는 않았어. 브라질은 '난 동의하지 않아' 했고, 캐나다·브라질·멕시코는 셋이서 따로 손을 잡았어. 학급회의에서 한 친구가 빠지고, 몇몇 친구가 따로 모둠을 만든 것과 비슷해.",
"Big countries sat at one table, but not everyone signed the same promise. Brazil said no, and Canada, Brazil and Mexico teamed up. It's like one classmate not agreeing while a few form their own group."
],
"ukraine": [
"전쟁 중인 두 나라가 붙잡은 사람들을 서로 돌려보냈고, 크리스마스에 잠깐 멈추자는 약속도 했어. 하지만 싸움이 끝난 건 아니야.",
"Two countries at war sent captured people home and promised a short Christmas pause. The war is not over yet."
],
"trade": [
"다른 나라 물건에 붙이는 세금을 '관세'라고 해. 관세가 오르면 물건값이 비싸질 수 있어서 나라들이 서로 줄다리기를 하는 거야.",
"A tariff is an extra tax on things from another country. It can make them cost more, so countries tug back and forth."
],
"india": [
"캐나다와 유럽이 인도와 '서로 물건을 더 싸게 사고팔자'고 약속했어. 다만 바로 시작되는 건 아니야.",
"Canada and Europe made deals with India to trade more cheaply, though they don't start right away."
],
"israel": [
"우리 반 회장이 바뀌듯, 이스라엘의 총리가 오랜만에 새 사람으로 바뀌었어.",
"Like a class getting a new president after a long time, Israel has a new prime minister."
],
"spacex": [
"예전 로켓은 한 번 쓰고 버렸어. 이번에는 두 부분을 모두 다시 잡았어. 종이컵 대신 물병을 다시 쓰는 것처럼 아낄 수 있어.",
"Old rockets were thrown away. This time both parts were caught, like reusing a water bottle instead of a paper cup."
],
"un": [
"유엔은 세계 나라들의 모임이야. 새 대표를 아직 못 뽑아서 두 달 동안 대신할 사람을 두기로 했어.",
"The U.N. is a club of the world's countries. No new leader yet, so a stand-in serves for two months."
],
"google": [
"아이들이 인터넷에서 AI를 쓸 때는 부모님 허락이 중요해. 그걸 잘 지키지 않았다는 문제로 회사가 큰돈을 내기로 했어.",
"Kids need a parent's OK for some online tools. A company will pay a lot over that problem."
],
"rates": [
"돈을 빌리면 빌린 값을 더 얹어 갚는데 그게 '이자'야. 여러 나라가 이자를 올렸어. 사람들이 덜 쓰면 물건값이 천천히 오르거든.",
"Borrowed money is paid back with extra, called interest. Countries raised it so people spend less and prices climb more slowly."
],
"france": [
"집에서 용돈 계획을 짜듯 나라도 돈 쓸 계획을 짜. 프랑스는 다툼 끝에 계획을 정했지만 불만인 사람들도 있어.",
"Like planning pocket money, a country plans its spending. France decided after arguments, and some are still unhappy."
],
"eastwood": [
"오랫동안 영화에 나오고 영화를 만들던 할아버지가 돌아가셨어.",
"A man who acted in and made movies for a very long time has died."
],
"history": [
"땅속에서 아주 옛날 사람들이 남긴 무덤과 돌 그림이 나왔어. 땅이 오래된 타임캡슐이 된 셈이야.",
"A tomb and a pebble picture from long ago came out of the ground, like a very old time capsule."
]
};
