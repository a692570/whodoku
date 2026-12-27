// [what you read before solving, what you read after]. {v} victim, {k} killer, {room} where it happened.
const STORIES = [
// 1 The Lodger Upstairs
["{v} rented the room upstairs and was nine weeks behind on the rent. The landlady gave them until Friday at six, and by half past six {v} was dead downstairs. Five people were still in the house, and all of them say they didn't talk to {v} that evening.",
 "{k} had lent {v} money twice and never got any of it back. Then on Friday {v} asked for a third loan in {room}."],
// 2 Kettle Still Warm
["A neighbor let themselves in at 4:15 and the kettle was still warm. {v} was dead, with two cups poured and only one of them touched. Five people had been asked over for tea, and every one of them says someone else got there first.",
 "{v} had agreed to sell the family piano and had already taken a deposit. {k} found that out in {room}, about halfway through the first cup. Nobody ever picked up the second one."],
// 3 Last Orders
["The landlord rang the bell at eleven and {v}, who'd been coming in for nineteen years, didn't get up. The doors had been locked since ten for a private card game, so it has to be one of the five who stayed.",
 "{v} kept everyone's card debts in a little notebook, and {k} was on most of the pages. {k} followed {v} into {room} to tear those pages out, but {v} wouldn't let go of the book."],
// 4 The Allotment
["The marrow judging wrapped up at noon and nobody was happy about first prize. {v} was the only judge. An hour later they found {v} dead, still holding the score card, and five of the entrants hadn't gone home yet.",
 "{k} had grown the second-place marrow for eleven years straight. Then {v} told them in {room} that the winner had bought theirs at a shop, and the result was going to stand anyway."],
// 5 Second Post
["The second post came at 2:30 with a parcel for {v}, who sorts the mail here, and nobody could get a signature. Five coworkers were on shift, and the front door bell hadn't rung since lunch.",
 "{v} had noticed that registered envelopes were turning up lighter than their slips said they should. That was {k}'s doing. {v} brought it up quietly in {room}, which turned out to be a mistake."],
// 6 Closed for Stocktaking
["The shop shut at five so they could count the stock. They came up forty boxes short, and then they found {v}, who'd been doing the counting, dead. Five people on staff had keys that day.",
 "{k} had been selling the missing boxes at a Sunday market, and {v} recognized the price stickers. {k} asked for one more week in {room} and didn't get it."],
// 7 Night Ferry
["It was a calm crossing until the purser found {v} dead at three in the morning. The ferry was an hour from either coast with six passengers awake, and one of them walks off free unless you name them first.",
 "{v} and {k} had both booked under fake names to go and collect the same inheritance. They ran into each other by accident in {room}, and only one of them planned on sharing."],
// 8 The Music Lesson
["{v} taught piano on Wednesdays and charged by the quarter hour. The metronome was still ticking when the next kid's family showed up. Five people had been in the building, and two of them didn't have a lesson.",
 "{v} had written to say they wouldn't be putting {k}'s child forward for the scholarship. {k} came to {room} to change their mind, but {v} never changed an answer."],
// 9 Wet Paint
["They painted the gallery floor at seven and closed it off for the night. One set of footprints went in and none came out, and {v}, the curator, was at the end of them. Five people had a reason to show up early.",
 "{v} had taken another look at the gallery's best painting and called it a copy. {k} was the one who'd painted it, and selling the original had paid for {k}'s flat."],
// 10 Laundry Day
["There was still one load in the drum at closing time. It was {v}'s, the person who runs the laundry, and {v} was lying dead nearby. Five people had tickets to pick things up that afternoon.",
 "{v} checked every pocket before washing and kept whatever turned up. {k} had left a letter in a coat, and {v} read it. The price of getting it back kept going up while they talked in {room}."],
// 11 Chess by the Window
["There's a chess game sitting at move 31, and white was one move from winning. White was {v}. Five guests had been watching on and off all evening, and each of them says they left before the end.",
 "{k} was playing black, had money riding on it and no way to pay. So when {v} reached for the winning piece in {room}, {k} reached for something heavier."],
// 12 The Florist
["At nine someone paid cash for white funeral lilies, due Friday, when nobody had died yet. By noon {v}, the florist, had. Five customers and staff were in the building.",
 "It was {k} who placed the order. {v} wouldn't sign a new lease that would've put {k} in the building, and {k} had already decided how the week was going to go."],
// 13 Guest House
["Breakfast was set for six and only five came down. {v} had paid for two more nights and asked not to be woken. The front door was bolted from the inside all night.",
 "{v} recognized {k} at dinner from a photo in an old newspaper, because {k} was living under a different name. They agreed to talk about it later in {room}."],
// 14 The Projectionist
["The first reel ran out at 8:20 and the screen just stayed white. {v}, who ran the projector, was dead. The cinema had only sold five other tickets, counting the staff passes.",
 "{v} had found a few frames in an old home movie showing {k} somewhere {k} swore they'd never been. {k} asked for the reel in {room}, and {v} offered to play it for them instead."],
// 15 Flour Everywhere
["The bakery opens at five, and by quarter past {v} was dead with floury handprints on everything. Five people had already come through the door, and all of them had flour on their hands.",
 "{v} was about to sell the sourdough recipe to a supermarket, and half of it came from {k}'s grandmother. {k} heard the price in {room} and found out they weren't getting a penny of it."],
// 16 Sunday Roast
["Lunch was at one, and by two the carving knife was missing and {v}, who was hosting, was dead. Five relatives stayed at the table and finished their dessert.",
 "{v} announced over the potatoes that the house was going to charity. It had been promised to {k} for fifteen years. The two of them carried on the conversation in {room}."],
// 17 The Antique Dealer
["Every clock in {v}'s shop shows a different time, so they're no help at all. {v} was found among the stock after closing, and six people had appointments that afternoon.",
 "{k} brought in a ring to get it valued and was told it was glass. The problem is, {k} had already put it up against a big loan, and {v} insisted on writing the valuation down in {room}."],
// 18 Rowing Club
["The crew came off the water at five and found {v}, their cox, dead. {v} had stayed on land to do the accounts, and six members were still around.",
 "The accounts showed a new boat that had been paid for twice. {k}, the treasurer, had kept the second payment. {v} asked about it in {room} with the books still open."],
// 19 The Beekeeper
["{v} kept forty hives and sold honey at the gate. On Saturday morning nobody was looking after the bees, because {v} was dead. Six people had stopped by for jars, and none of them got stung.",
 "{v} had found corn syrup in the jars going out with the farm's label on them. {k} did the bottling, and tried to explain the math in {room}. It didn't take long."],
// 20 Power Cut
["The lights went out at 9:12 and came back forty seconds later, and by then {v} was dead. Six people were in the house, and every one of them says they didn't move.",
 "{k} set up the power cut with a timer on the fuse box. {v} had the only copy of something {k} had confessed to and signed, and said at dinner it was going to the police on Monday."],
// 21 The Dentist
["{v} was the last appointment of the day, a filling at 5:30. The dentist stepped out to take a call and came back to a patient who couldn't be helped. Six people were in the practice.",
 "{v} was due to testify in a fraud case the next morning. {k} was the quiet business partner of the person on trial, and had booked an appointment for the same time."],
// 22 Harvest Supper
["They raised a toast to the harvest at eight, and {v}, who'd paid for the whole supper, didn't stand up for it. The yard gate was shut, and six people hadn't gone home yet.",
 "{v} was about to end the lease on the lower fields. {k} farmed them and had already sown next year's crop. The argument in {room} lasted about four minutes."],
// 23 Tailor and Son
["{v} had a final suit fitting at three, and the suit's still on its hanger. They found {v} in the shop at twenty past, with six people around and the door bell switched off.",
 "{v} had ordered a wedding suit to marry someone {k} was engaged to until this spring. {k} took the measurements in person, and then took {v} into {room}."],
// 24 The Lighthouse
["The lamp went out at 2 a.m. and a cargo ship nearly ran aground. When people got up the stairs, {v}, the keeper, was dead. The causeway had been underwater since midnight, so that's six suspects and no visitors.",
 "{v} logged every boat that went past, including the ones with no lights. {k} was the one meeting those boats. {v} read the entries out loud in {room} and asked what was going on."],
// 25 Bowls Green
["The match was called off after the eleventh end with the home side a point up. {v}, the club captain, had gone to get the measuring tape and never came back. Six players had wandered off the green.",
 "{k} had nudged a bowl with their foot, and {v} saw it. {v} was going to report it to the county, which would've ended forty years of membership."],
// 26 The Printers
["The presses were meant to run at midnight. At 11:40 {v}, the editor, was dead and the front page wasn't finished. Six people were on the night shift, and one of them now has a much better story than the one they planned.",
 "The missing front page named a councillor who'd taken money for a planning vote, and {k} was the one who carried the envelopes. {v} asked them for a comment in {room}."],
// 27 Caravan Park
["The walls here are so thin you can hear your neighbor turn over, and somehow nobody heard anything on Tuesday night. {v}, who collected the pitch fees, turned up dead on Wednesday with six residents already up and about.",
 "{v} had been charging {k} a second fee to look the other way about a dog, a heater and a lodger who wasn't on the books. On Tuesday the fee went up again."],
// 28 Pottery Class
["The evening class fired its work at seven. {v}, the teacher, was found dead before the kiln had even cooled. Six students had signed in and none of them had signed out.",
 "{v} had been selling the best student pieces in town under the studio's stamp. {k} saw a very familiar blue jug in a shop window with a price tag on it, and brought the receipt to {room}."],
// 29 The Vet
["{v}, the vet on duty, stayed late for an emergency that nobody ever wrote down. The only witness is a parrot, and it isn't saying anything useful. Six people had been in after closing.",
 "{v} wouldn't sign a health certificate for {k}'s prize animal, and the sale depended on it. So {k} brought the form and a pen to {room}."],
// 30 Book Club
["Seven people met to talk about a 600 page novel. {v} was the only one who'd finished it and was just about to say so when everyone broke for drinks. {v} didn't come back.",
 "{v} had also been reading an unpublished manuscript, and realized it was where {k}'s prize-winning book came from. {k} suggested they talk it over in {room} before anyone else heard."],
// 31 Fishmonger
["The ice delivery came at six, and the driver found {v} dead before the shutter was all the way up. Six people had already been in through the back. All of them smell of fish, so that's no help.",
 "{v} had been labelling farmed fish as line caught, and {k}'s restaurant had been paying the higher price for two years. Asking for a refund in {room} didn't go well."],
// 32 The Wedding Eve
["The wedding's at eleven tomorrow and {v}, the best man, is dead tonight. The speech is still in a jacket pocket with one page missing. Six people from the wedding party were still up.",
 "Page three of the speech was a story about a stag trip abroad, and {k} was named in it. {k} asked {v} to cut it, and {v} said it got the biggest laugh in rehearsal."],
// 33 The Observatory
["The sky was clear and the telescope was booked all night. {v}, the senior astronomer, was found dead at 1 a.m. with the dome still open. Seven other people had passes for the building.",
 "{v} had gone back through the photo plates and worked out that a famous new comet was a scratch. {k} had named it, published it and got funding because of it."],
// 34 Hotel Marigold
["The do not disturb sign went up at nine and stayed up past checkout. When they finally opened the door, {v} was dead. Seven people had a key or a card for that floor.",
 "{v} was a private investigator with an envelope of photos for a client who was due at noon. {k} was in most of them, and came to {room} to buy the set early."],
// 35 The Auction
["Lot 44 went for a record price at 4:10. Ten minutes later {v}, the auctioneer, was dead with the hammer on the floor. Seven bidders and staff were still in the building.",
 "{v} had been quietly pushing up the price with bids from the back of the room that didn't exist. {k} paid that price with borrowed money, and then found out how it got there."],
// 36 Spice Market
["The market shuts at dusk and the air stays thick for an hour after. The sweepers found {v}, who sold saffron, when they came through. Seven traders still had their stalls open.",
 "{v} used honest scales and could prove the stall next door didn't. {k} owned that stall and the light weights, and the inspector was coming on Thursday."],
// 37 Village Hall
["The raffle was drawn at nine and ticket 112 won a hamper. {v} had ticket 112 and never came up to get it. Seven people were still stacking chairs.",
 "{v} had sold the tickets and worked out that the hall fund was two thousand short. {k} looked after the fund. {v} mentioned it in {room} while looking for the hamper."],
// 38 The Old Rectory
["The third stair creaks, and it creaked twice between midnight and one. {v} was found dead at breakfast. Seven other people slept under that roof, or say they did.",
 "{v} had found the parish register showing that {k}'s claim to the house came from a great-grandparent's forgery. {k} could only live with that if nobody else did."],
// 39 Glassworks
["The furnaces stay lit all night, so there's always someone around. On Monday it was {v}, the master blower, who turned up dead. Seven workers were on the rota, and the gate log has all of them.",
 "{v} was retiring and had picked an apprentice to take over. It wasn't {k}, who'd put in twenty-two years. {v} explained why in {room}, and was very honest about it."],
// 40 Night School
["The class broke for fifteen minutes at eight. {v}, who taught bookkeeping, never came back to finish the lesson. Seven students and staff were in the building.",
 "{v} had used a real company's accounts as the exercise, with the names taken out. {k} recognized the company, the missing money and who the class would think of."],
// 41 The Boatyard
["At 6 a.m. the tide went out and left {v}, who owned the yard, lying where the water had been. The gate had been locked at ten the night before with eight people inside.",
 "{v} had agreed to sell the yard to a marina developer. {k} had spent three years building a boat on the slip and had nowhere else to finish it."],
// 42 Gala Dinner
["Soup was served at eight and the speeches were set for nine. {v}, the host, was dead before anyone got to the fish or the fundraising. Seven guests had left the table.",
 "The gala was raising money for a charity that didn't exist. {k} had given the most and had just found out, so they asked {v} for a word in {room}."],
// 43 Sleeper Train
["The train left at 10:40 and doesn't stop until seven, and somewhere in between {v} was found dead. Seven other people had tickets for the same two carriages.",
 "{v} was carrying papers that would've reopened an inquiry into an old rail crash. {k} had signed the signal report that closed it."],
// 44 The Apothecary
["Somebody swapped the labels on two jars, very neatly, and they clearly knew the shelves. {v}, who ran the place, mixed the usual evening drink and took it. Seven people had been in the shop that day.",
 "{k} had been buying a remedy on credit for a year, and {v} closed the account that morning. {k} waited in {room} to make sure the labels did their job."],
// 45 Bath House
["The steam was so thick you could walk past someone and not see them. When it cleared at closing, {v} was dead. Seven bathers hadn't picked up their clothes yet.",
 "{v} went to the same hot room every week and heard everything said in there. {k} had said far too much about a bid for a contract, and {v} had a very good memory."],
// 46 The Stables
["The horses started kicking at half past four, and by the time anyone got down there {v}, the trainer, was dead. Counting {v}, eight people had been on the yard since dawn.",
 "{v} was going to pull the favorite out of Saturday's race because of a strained leg. {k} had bet a house deposit on that horse."],
// 47 Radio Station
["The station went silent three minutes after midnight. {v}, who hosted the late show, was about to read a listener's letter on air. Seven other people were in the building.",
 "The letter described a hit and run on the coast road and named the car, and it was {k}'s car. {v} told them in {room} that it was going out after the news."],
// 48 The Seed Vault
["The vault has thirty thousand kinds of seed behind two doors, and the outer one logs everyone who comes in. It logged eight. {v}, the keeper, is dead, and there's no way the other seven could've left.",
 "{v} found out that a drawer of rare seed had been emptied and filled back up with ordinary grain. {k} had sold the real ones to a private grower."],
// 49 Grand Library
["This library is so strict about silence that nobody thought it was odd when {v}, the head librarian, stopped talking. They found {v} at closing time. Eight readers and staff had signed the book.",
 "{v} had traced pages cut out of a sixteenth century atlas to a dealer's catalogue. {k} had the reading slips that week, and a very sharp knife."],
// 50 Carnival Night
["The last ride stopped at eleven and the crew took their masks off. {v}, who ran the carnival, was found dead still wearing one. Eight performers and crew were on the lot.",
 "{v} was selling the carnival to a land buyer and hadn't told anyone who'd be kept on. {k} read the list in {room} and their name wasn't on it."],
// 51 The Winery
["The tasting finished at six and everyone said it was the best vintage in ten years. At seven {v}, the winemaker, was found dead. Eight people had been drinking, which won't help their memories.",
 "{v} had decided to come clean that the prize bottles were full of bulk wine from another valley. {k} had put everything they had into that medal."],
// 52 Manor Weekend
["Eight invitations went out and all eight guests turned up for the weekend. {v}, who was hosting, promised an announcement on Saturday night, and was dead by Saturday afternoon.",
 "The announcement was a new will. {k} had read the old one, liked it a lot and didn't see why anyone needed another."],
// 53 Cargo Deck
["There are nine people aboard and the ship is four days from port. {v}, the first officer, was found dead on the morning watch, and nobody's coming out to help.",
 "{v} had opened a container marked machine parts and found something else in there. {k} was being paid to deliver it unopened."],
// 54 The Theatre
["The curtain was due up at 7:30. {v}, who had the lead, was dead at 7:10, and the understudy was already in costume. Eight of the company were backstage or close to it.",
 "{v} had agreed with the director that {k} was going to be dropped at the end of the week. {k} heard it through a dressing room wall and didn't wait for Friday."],
// 55 Mountain Refuge
["Snow closed the path at noon and the radio says rescue is a day out. That evening {v}, the warden, was found dead with eight hikers inside and no tracks leading away.",
 "{v} recognized {k} from a missing person poster. {k} had walked away from a pile of debts and very much wanted to stay missing."],
// 56 The Clockmaker
["{v} wound every clock in the shop at nine each morning, and on Friday they all ran down. Eight people had been in since opening, and several of them came to complain about repairs.",
 "A customer's alibi for an old robbery depended on a clock {v} had set wrong as a favor. {v} now wanted more money to keep remembering it that way, and the customer was {k}."],
// 57 Flower Show
["The dahlia prize was announced at two and being argued about by five past. By half past, {v}, the show secretary, was dead. Eight exhibitors could've got at the judging notes.",
 "{v} had found wire holding up the winning stem and was going to take the prize away. {k} had spent eight months on that flower and wasn't about to lose it over a bit of wire."],
// 58 The Embassy Ball
["Three hundred guests had left by midnight and nine people were still there. One of them, {v}, an interpreter, is dead. Someone has already brought up diplomatic immunity twice.",
 "{v} had translated a private conversation word for word, including the part about a payment. {k} had asked for something looser and been turned down."],
// 59 Museum After Hours
["The alarm was switched off at 10:05 with a real code. {v}, the night guard, was found dead before midnight. Eight people at the museum know that code.",
 "{v} noticed that a gold neck ring in the case weighed less than the catalogue said it should. {k} restores things for the museum, made the fake, and got everything right except the weight."],
// 60 Desert Station
["The nearest town is sixty miles off and the truck keys are locked in a box. {v}, who ran the station, was found dead at dawn, and eight other people slept on site.",
 "{v} had written {k} up for faking a month of water readings and was going to radio it in at seven. That report never went out."],
// 61 The Brewery
["The third vat was due to be drained at five in the morning. The brewer found {v}, the owner, dead before anyone opened the valve. Eight people on staff had been at the late tasting.",
 "{v} was selling to a big chain that would shut the brewery and keep the name. {k} had written all the recipes and didn't own any of them."],
// 62 Film Set
["They'd rehearsed the stunt with a rubber prop. During the take, {v}, the director, was found dead off camera. Eight of the crew could've reached the props table.",
 "{v} had recut the credits to take the writer's name off and put a relative's on. {k} had written every page and saw the new credits in {room}."],
// 63 Ice House
["{v}, who sold ice, was found dead at opening, and the cold had kept everything just as it was. Eight carters and packers had been in since before it got light.",
 "{v} had docked {k} a month's pay for a load that melted on the road. {k} could prove the load was already short when it left, and who'd packed it."],
// 64 The Long Gallery
["{v} was hired to put a value on forty family portraits and was found dead underneath them. Eight members of the family and staff were home.",
 "{v} had worked out that the earl in the best portrait was painted over a butler. That made {k}'s title worth about as much as the frame."],
// 65 Orient Wharf
["The tide turned at 2:40 and the night barge had to leave with it. {v}, the customs officer who was supposed to inspect it, was dead. Nine people had business on the wharf.",
 "{v} turned down the usual envelope for the first time in six years. {k} had a hold full of undeclared cargo and no other officer to ask."],
// 66 The Sanatorium
["Every patient is told to rest between two and four. At four they found {v}, a night nurse covering a day shift, dead. Nine people should've been asleep.",
 "{v} had counted the medicine cabinet and found it had been coming up short for three months. {k} signed the register, and had been selling what they signed for."],
// 67 Royal Arcade
["Ten shutters came down at six and one stayed up. It belonged to {v}, the last shopkeeper who hadn't signed their lease away. Nine neighbors were still in the arcade.",
 "Everyone else had agreed to sell, and the deal needed all ten. {k} had the most to lose if it fell through, so they went to {room} with the papers one more time."],
// 68 Botanic House
["The rarest orchid in the collection was on the floor next to {v}, the head grower, with the pot smashed and one bloom gone. Nine people had been through the glasshouses.",
 "{v} was about to register the orchid under the name of {k}'s rival, because the rival is the one who found it. {k} had paid for the trip and expected the flower to carry the family name."],
// 69 The Regatta
["The winning crew lined up for the cup with one spot empty. {v}, their stroke, was found dead near the finish. Nine people had been around during the presentation.",
 "{v} told {k} that the hull was under weight and the club would hear about it after the party. {k} was the one who built the hull."],
// 70 City Archive
["Box 318 was requested at ten and came back at noon with nothing in it. {v}, the archivist who fetched it, was dead by one. Nine people had passes for the reading room.",
 "There was a birth record in that box showing {k}'s inheritance belonged to the other side of the family. {v} had already read it and wasn't willing to forget it."],
// 71 Winter Palace
["There was frost on the inside of the windows and nobody had lit the fires. {v}, the chamberlain, was found dead. Nine courtiers were in the wing, and every one of them had gloves on.",
 "{v} opened the court's mail and had found a letter from {k} to a foreign army. {k} asked for it back in {room}, and was polite about it the first time."],
// 72 The Liner
["The first dinner sitting went fine. At the second one {v}'s chair stayed empty. {v} was found dead with the ship three days from land and nine people nearby.",
 "{v} was an insurance assessor on the way to look at a warehouse fire. {k} had started that fire, booked the same crossing and really didn't want the visit to happen."],
// 73 Exchange Floor
["The price dropped nine percent in the last minute of trading. {v}, who put in the sell order, was found dead before the bell stopped ringing. Nine coworkers were still at their desks.",
 "{v} found out the reserves didn't exist and sold everything before telling anyone. {k} had made up the reserves and was on the other side of that trade."],
// 74 The Silk Mill
["The looms ran all night with nobody watching them. The morning shift found tangled silk on every frame and {v}, the overseer, dead. Nine people had been around since dusk.",
 "{v} had been fining the weavers for mistakes and pocketing the money. {k} had added it all up in a school notebook and asked for it back in {room}."],
// 75 Festival Grounds
["The headliner was due on at ten, and at quarter to they found {v}, the singer's manager, dead. The show went on anyway. Nine people had backstage wristbands.",
 "{v} had signed away the rights to every song without telling the person who wrote them, which was {k}."],
// 76 The Conservatoire
["The final recitals ran until nine. {v}, the chief examiner, was found dead before the marks went up, and nine people were still waiting for theirs.",
 "{v} had failed {k} for the third year, and under the rules that was the last try. The mark sheet was in {room} with the ink still wet."],
// 77 Castle Keep
["The drawbridge went up at sunset and nobody touched the chain again. {v}, the steward, was dead by morning. The killer's still inside with eight other people who'd really like to know which one it is.",
 "{v} counted the grain and knew the keep could hold out for four days, nowhere near forty. {k} had sold the rest and been paid by the army outside the walls."],
// 78 The Grand Hotel
["Room service turned up at seven with a breakfast nobody had ordered. By then {v}, the night manager, was dead. Nine people had walked past the front desk after midnight.",
 "{v} kept a private list of which guests arrived with whom. {k} asked to have one line removed and offered a big tip, and {v} said no to the tip."],
// 79 Polar Base
["The last flight left on Sunday and the next one is five months away. On Wednesday {v}, the base doctor, was found dead. Nine people are staying the winter, and one of them did it.",
 "{v} had decided {k} wasn't fit to spend the winter there and wrote to have them flown out. The letter missed the plane, and {k} made sure it never got sent."],
// 80 The Final Ledger
["{v} did the books for a lot of people with a lot to hide, and was closing them for good. Nine clients came to pick up their pages, and one of them got {v} instead.",
 "{v} handed back every page except one. {k}'s page had a payment written next to a death that everybody had always called an accident."],
];

module.exports = STORIES;
