// [case file shown before solving, ending shown after]. {v} victim, {k} killer, {room} where it happened.
const STORIES = [
// 1 The Lodger Upstairs
["{v} rented the upstairs room and owed nine weeks of rent. The landlady's deadline was Friday at six. By half past six {v} was dead downstairs. Five people were still in the house, and all five say they never spoke to {v} that evening.",
 "{k} had lent {v} money twice and been paid back neither time. On Friday {v} asked for a third loan in {room}."],
// 2 Kettle Still Warm
["A neighbor let themselves in at 4:15 and found the kettle still warm. {v} was dead, with two cups poured and only one touched. Five people had been asked round for tea. Each one says somebody else got there first.",
 "{v} had agreed to sell the family piano and had already taken a deposit. {k} learned this in {room}, halfway through the first cup. The second cup was never picked up."],
// 3 Last Orders
["The landlord rang the bell at eleven. {v}, a regular of nineteen years, did not stand up. The doors had been locked since ten for a private card game, so the killer is one of the five who stayed.",
 "{v} had kept a tab of card debts in a notebook, and {k} was on most of its pages. {k} followed {v} into {room} to tear the pages out. {v} would not let go of the book."],
// 4 The Allotment
["The marrow judging ended at noon with a disputed first prize. {v} was the only judge. An hour later {v} was found dead, still holding the score card. Five entrants had not gone home.",
 "{k} had grown the second-placed marrow for eleven years running. {v} told {k} in {room} that the winner had bought theirs from a shop and that the result would stand anyway."],
// 5 Second Post
["The second post arrived at 2:30 with a parcel for {v}, the sorting clerk. Nobody could get a signature. Five colleagues were on shift, and the front door bell had not rung since lunch.",
 "{v} had noticed that registered envelopes were arriving lighter than their slips said. {k} was the reason. {v} raised it quietly in {room}, which was a mistake."],
// 6 Closed for Stocktaking
["The shop shut at five to count the stock. The count came out forty boxes short, and then {v}, who was doing the counting, turned up dead. Five staff had keys that day.",
 "{k} had been selling the missing boxes at a Sunday market. {v} recognised the price stickers. {k} asked for one more week in {room} and did not get it."],
// 7 Night Ferry
["The overnight crossing was flat calm until the purser found {v} dead at three in the morning. The ferry was an hour from either coast with six passengers awake, and one of them will walk off a killer unless you name them first.",
 "{v} and {k} had both booked under false names to collect the same inheritance. They met by accident in {room}. Only one of them planned to share the crossing."],
// 8 The Music Lesson
["{v} taught piano on Wednesdays and charged by the quarter hour. The metronome was still ticking when the next pupil's family arrived. Five people had been in the building, including two who were not booked.",
 "{v} had written to say that {k}'s child would not be put forward for the scholarship. {k} came to {room} to change the answer. {v} never changed an answer."],
// 9 Wet Paint
["The gallery floor was painted at seven and closed off until morning. One set of footprints went in and none came out. {v}, the curator, was at the end of them. Five people had a reason to be in early.",
 "{v} had taken a second look at the gallery's best picture and called it a copy. {k} had painted the copy. The original had paid for {k}'s flat."],
// 10 Laundry Day
["One load was still in the drum at closing time. It belonged to {v}, who ran the laundry and was lying dead nearby. Five people had tickets for collection that afternoon.",
 "{v} checked every pocket before washing and kept what was found. {k} had left a letter in a coat, and {v} read it. The price of getting it back rose while they talked in {room}."],
// 11 Chess by the Window
["A chess game was left on move 31 with white one move from winning. White was {v}. Five guests had been watching on and off all evening, and each claims to have left before the end.",
 "{k} was playing black with money on the result and no way to pay it. When {v} reached for the winning piece in {room}, {k} reached for something heavier."],
// 12 The Florist
["At nine someone paid cash for white funeral lilies, due Friday. Nobody had died yet. By noon {v}, the florist, had. Five customers and staff were on the premises.",
 "{k} placed the order. {v} had refused to sign a new lease that would have put {k} in the building, and {k} had already decided how the week would go."],
// 13 Guest House
["Breakfast was laid for six guests and five came down. {v} had paid for two more nights and asked not to be woken. The front door was bolted on the inside all night.",
 "{v} had recognised {k} at dinner from a photograph in an old newspaper. {k} was living under a different name. They agreed to talk it over later in {room}."],
// 14 The Projectionist
["The first reel ran out at 8:20 and the screen stayed white. {v}, the projectionist, was dead. The cinema had sold five other tickets, counting the staff passes.",
 "{v} had found a few frames in an old home film that showed {k} somewhere {k} swore never to have been. {k} asked for the reel in {room}. {v} offered to play it instead."],
// 15 Flour Everywhere
["The bakery opens at five. By quarter past, {v} was dead and every surface had a floury print on it. Five people had already been through the door, and all of them had flour on their hands.",
 "{v} was about to sell the sourdough recipe to a supermarket. Half of it came from {k}'s grandmother. {k} heard the price in {room} and learned that none of it was coming to {k}."],
// 16 Sunday Roast
["Lunch was served at one. By two the carving knife was missing and {v}, the host, was dead. Five relatives stayed at the table and finished dessert.",
 "{v} had announced over the potatoes that the house was going to charity. {k} had been promised it for fifteen years. They continued the discussion alone in {room}."],
// 17 The Antique Dealer
["Every clock in {v}'s shop shows a different time, so none of them will help you. {v} was found among the stock after closing. Six people had appointments that afternoon.",
 "{k} brought in a ring to be valued and heard that it was glass. {k} had given it as security on a large loan. {v} insisted on writing the valuation down in {room}."],
// 18 Rowing Club
["The crew came off the water at five and found {v}, the coxswain, dead. {v} had stayed ashore to do the accounts. Six members were still on the grounds.",
 "The accounts showed a new boat that had been paid for twice. {k}, the treasurer, had kept the second payment. {v} asked about it in {room} with the ledger open."],
// 19 The Beekeeper
["{v} kept forty hives and sold honey at the gate. On Saturday morning the hives were unattended and {v} was dead. Six people had called in for jars, and nobody was stung.",
 "{v} had found corn syrup in the jars that went out under the farm label. {k} did the bottling. {k} tried to explain the economics in {room}, briefly."],
// 20 Power Cut
["The lights went out at 9:12 and came back forty seconds later. {v} was dead by the time they did. Six people were in the house, and all of them say they stayed exactly where they were.",
 "{k} had planned the cut with a timer on the fuse box. {v} held the only copy of a signed confession from {k}, and said at dinner that it was going to the police on Monday."],
// 21 The Dentist
["{v} was the last appointment of the day, a filling booked for 5:30. The dentist stepped out to take a call and came back to a patient who was past treatment. Six people were in the practice.",
 "{v} was due to give evidence in a fraud case the next morning. {k} was the defendant's quiet business partner, and had booked an appointment to match."],
// 22 Harvest Supper
["The toast to the harvest was raised at eight and {v}, who had paid for the supper, did not stand to answer it. The yard gate was shut. Six people had not yet gone home.",
 "{v} was about to end the tenancy on the lower fields. {k} farmed them and had already sown next year's crop. The argument in {room} lasted about four minutes."],
// 23 Tailor and Son
["{v} was due for a final fitting at three. The suit is still on its hanger. {v} was found on the premises at twenty past, with six people in the shop and the door bell switched off.",
 "{v} had ordered a wedding suit to marry someone {k} had been engaged to until spring. {k} took the measurements personally, and then took {v} into {room}."],
// 24 The Lighthouse
["The lamp went out at 2 a.m. and a cargo ship nearly ran aground. When the crew got up the stairs, {v}, the keeper, was dead. The causeway had been underwater since midnight, leaving six suspects and no visitors.",
 "{v} logged every boat that passed, including the ones that showed no lights. {k} was meeting those boats. {v} read the entries aloud in {room} and asked for an explanation."],
// 25 Bowls Green
["The match was abandoned after the eleventh end with the home side one point up. {v}, the club captain, had gone to fetch the measuring tape and never came back. Six players had wandered off the green.",
 "{k} had moved a wood with one foot and {v} saw it. {v} intended to report it to the county, which would have ended forty years of membership."],
// 26 The Printers
["The presses were due to run at midnight. {v}, the editor, was dead at 11:40 with the front page unfinished. Six people were on the night shift, and one of them now has a better story than the one planned.",
 "The missing front page named a councillor who had taken money for a planning vote. {k} had carried the envelopes. {v} asked {k} for comment in {room}."],
// 27 Caravan Park
["The walls on the site are thin enough to hear a neighbor turn over. Nobody heard a thing on Tuesday night. {v}, who collected the pitch fees, was found dead on Wednesday, with six residents up and about.",
 "{v} had been charging {k} a second fee to overlook a dog, a heater and an unregistered lodger. On Tuesday the fee went up again."],
// 28 Pottery Class
["The evening class fired its work at seven. {v}, the teacher, was found dead before the kiln had cooled. Six students had signed the register and none had signed out.",
 "{v} had been selling the best student pieces in town under a studio stamp. {k} saw a familiar blue jug in a shop window with a price on it, and brought the receipt to {room}."],
// 29 The Vet
["{v}, the duty vet, stayed late for an emergency that was never logged. The only witness is a parrot, and it has nothing useful to add. Six people had been in the practice after closing.",
 "{v} had refused to sign a health certificate for {k}'s prize animal, and the sale depended on it. {k} brought the form and a pen to {room}."],
// 30 Book Club
["Seven people met to discuss a 600 page novel. {v} was the only one who had finished it and was about to say so when the group broke for drinks. {v} did not come back to the discussion.",
 "{v} had been reading an unpublished manuscript too, and recognised it as the source of {k}'s prize-winning book. {k} suggested they talk in {room} before the others heard."],
// 31 Fishmonger
["The ice delivery came at six and the driver found {v} dead before the shutter was fully up. Six people had already been in through the back. All six smell of fish, so that rules out nobody.",
 "{v} had been relabelling farmed fish as line caught, and {k}'s restaurant had been paying the higher price for two years. The refund discussion in {room} went badly."],
// 32 The Wedding Eve
["The wedding is at eleven tomorrow and {v}, the best man, is dead tonight. The speech is in a jacket pocket with one page missing. Six members of the party were still awake.",
 "Page three of the speech was a story about a stag weekend abroad and it named {k}. {k} asked {v} to cut it. {v} said it got the biggest laugh in rehearsal."],
// 33 The Observatory
["The sky was clear and the telescope was booked all night. {v}, the senior astronomer, was found dead at 1 a.m. with the dome still open. Seven people had passes for the building.",
 "{v} had checked the photographic plates and found that a famous new comet was a scratch. {k} had named it, published it and been funded for it."],
// 34 Hotel Marigold
["The do not disturb sign went up at nine and stayed up past checkout. When the door was finally opened, {v} was dead. Seven people held a key or a card for that floor.",
 "{v} was a private investigator with an envelope of photographs for a client arriving at noon. {k} was in most of them, and came to {room} to buy the set early."],
// 35 The Auction
["Lot 44 reached a record price at 4:10. Ten minutes later {v}, the auctioneer, was dead and the hammer was on the floor. Seven bidders and staff had not left the building.",
 "{v} had quietly run up the price with bids from the back of the room that did not exist. {k} paid that price with borrowed money, then found out how."],
// 36 Spice Market
["The market closes at dusk and the air stays thick for an hour after. {v}, a saffron merchant, was found when the sweepers arrived. Seven traders had stalls still open.",
 "{v} weighed with honest scales and had proof that the next stall did not. {k} owned the next stall and the light weights. The inspector was due on Thursday."],
// 37 Village Hall
["The raffle was drawn at nine and ticket 112 won a hamper. {v} held ticket 112 and never came up to claim it. Seven people were still stacking chairs.",
 "{v} sold the tickets and had worked out that the hall fund was two thousand short. {k} held the fund. {v} mentioned it in {room} while looking for the hamper."],
// 38 The Old Rectory
["The third stair creaks, and it creaked twice between midnight and one. {v} was found dead at breakfast. Seven people slept under the roof, or say they slept.",
 "{v} had found the parish register that showed {k}'s claim to the house was a forgery by a great-grandparent. {k} could live with that only if nobody else did."],
// 39 Glassworks
["The furnaces stay lit all night, so there is always someone about. On Monday it was {v}, the master blower, who was found dead. Seven workers were on the rota and the gate log is complete.",
 "{v} was retiring and had chosen an apprentice to take over the works. It was not {k}, who had put in twenty-two years. {v} explained why in {room}, honestly."],
// 40 Night School
["The class broke at eight for fifteen minutes. {v}, who taught bookkeeping, did not come back to finish the lesson. Seven students and staff were in the building.",
 "{v} had set a real set of company accounts as the exercise, with the names removed. {k} recognised the company, the missing sum and who the class would think of."],
// 41 The Boatyard
["Low tide at 6 a.m. left {v}, the yard owner, lying where the water had been. The gate had been locked at ten the night before with eight people inside.",
 "{v} had agreed to sell the yard to a marina developer. {k} had spent three years building a boat on the slip with nowhere else to finish it."],
// 42 Gala Dinner
["The soup was served at eight and the speeches were due at nine. {v}, the host, was dead before either the fish or the fundraising. Seven guests had left the table.",
 "The gala was raising money for a charity that did not exist. {k} had given the most and had just found out. {k} asked {v} for a word in {room}."],
// 43 Sleeper Train
["The train left at 10:40 and does not stop until seven. {v} was found dead somewhere between those two stations. Seven people bought tickets for the same two carriages.",
 "{v} was carrying documents that would have reopened an old rail crash inquiry. {k} had signed the signal report that closed it."],
// 44 The Apothecary
["Two jar labels had been swapped, neatly, by someone who knew the shelves. {v}, the apothecary, made a usual evening draught and drank it. Seven people had been in the shop that day.",
 "{k} had been buying a remedy on credit for a year and {v} had ended the account that morning. {k} waited in {room} to make sure the labels did their work."],
// 45 Bath House
["The steam was thick enough that a person could pass a metre away unseen. When it cleared at closing, {v} was dead. Seven bathers had not collected their clothes.",
 "{v} attended the same hot room every week and heard everything said in it. {k} had said too much there about a tender bid, and {v} had a very good memory."],
// 46 The Stables
["The horses started kicking at half past four. By the time the grooms got down, {v}, the trainer, was dead. Eight people including the victim had been on the yard since dawn.",
 "{v} meant to scratch the favourite from Saturday's race because of a strained leg. {k} had bet the deposit on a house on that horse to win."],
// 47 Radio Station
["The station went silent at three minutes past midnight. {v}, the late host, had been about to read a listener's letter on air. Seven people were in the building.",
 "The letter described a hit and run on the coast road and named the car. It was {k}'s car. {v} said in {room} that it would be read after the news."],
// 48 The Seed Vault
["The vault holds thirty thousand varieties behind two doors, and the outer one records every entry. It recorded eight. {v}, the keeper, was found dead and seven others have no way to have left.",
 "{v} had discovered that a drawer of rare seed had been emptied and refilled with common grain. {k} had sold the originals to a private grower."],
// 49 Grand Library
["Silence is enforced so strictly that nobody thought it odd when {v}, the head librarian, stopped talking. {v} was found at closing time. Eight readers and staff had signed the book.",
 "{v} had traced pages cut from a sixteenth century atlas to a dealer's catalogue. {k} had the reading slips that week, and a sharp knife."],
// 50 Carnival Night
["The last ride stopped at eleven and the crew took off their masks. {v}, who ran the carnival, was found dead still wearing one. Eight performers and crew were on the lot.",
 "{v} was selling the carnival to a land buyer and had told nobody who would be kept on. {k} read the list in {room} and could not find their own name."],
// 51 The Winery
["The tasting finished at six with the best vintage in a decade. At seven {v}, the winemaker, was found dead. Eight people had been drinking, which will not help their memories.",
 "{v} had decided to admit that the prize bottles held wine bought in bulk from another valley. {k} had invested everything on the strength of the medal."],
// 52 Manor Weekend
["Eight invitations went out and all eight guests arrived for the weekend. {v}, the host, promised an announcement on Saturday night. {v} was dead by Saturday afternoon.",
 "The announcement was a new will. {k} had read the old one, liked it a great deal, and saw no reason for a second draft."],
// 53 Cargo Deck
["The manifest lists nine aboard and the ship is four days from port. {v}, the first officer, was found dead on the morning watch. Nobody is coming aboard to help.",
 "{v} had opened a container marked as machine parts and found something else. {k} was being paid to deliver it unopened."],
// 54 The Theatre
["The curtain was due at 7:30. {v}, the lead, was dead at 7:10 and the understudy was already in costume. Eight of the company were backstage or close to it.",
 "{v} had agreed with the director that {k} would be dropped at the end of the week. {k} heard it through a dressing room wall and did not wait for Friday."],
// 55 Mountain Refuge
["Snow closed the path at noon. The radio says rescue is a day away. {v}, the warden, was found dead that evening, with eight walkers inside and no tracks leading out.",
 "{v} had recognised {k} from a missing person poster for someone who had walked away from large debts. {k} preferred to stay missing."],
// 56 The Clockmaker
["{v} wound every clock in the shop at nine each morning. On Friday they were all left to run down. Eight people had been in since opening, several to complain about repairs.",
 "A customer's alibi in an old robbery rested on a clock {v} had set wrong on request. {v} wanted more money for remembering it that way. {k} was the customer."],
// 57 Flower Show
["The dahlia prize was announced at two and contested at five past. By half past, {v}, the show secretary, was dead. Eight exhibitors had access to the judging notes.",
 "{v} had found wire holding up the winning stem and planned to strip the prize. {k} had spent eight months on that flower and was not going to lose it over a piece of wire."],
// 58 The Embassy Ball
["Three hundred guests had gone by midnight and nine people remained. One of them, {v}, an interpreter, was dead. Diplomatic immunity has been mentioned twice already.",
 "{v} had translated a private conversation exactly, including the part about a payment. {k} had asked for a looser translation and been refused."],
// 59 Museum After Hours
["The alarm was switched off at 10:05 with a valid code. {v}, the night guard, was found dead before midnight. Eight people in the museum know that code.",
 "{v} noticed that a gold torque in the case was lighter than the catalogue weight. {k}, a conservator, had made the replacement and done excellent work on everything except the weight."],
// 60 Desert Station
["The nearest town is sixty miles away and the truck keys are in a locked box. {v}, the station chief, was found dead at dawn. Eight others slept on site.",
 "{v} had written up {k} for falsifying a month of water readings and was due to radio the report at seven. The report did not go out."],
// 61 The Brewery
["The third vat was due to be drained at five in the morning. The brewer found {v}, the owner, dead before the valve was opened. Eight staff had been on the late tasting.",
 "{v} was selling to a large chain that would close the brewery and keep the name. {k} had written the recipes and owned none of them."],
// 62 Film Set
["The stunt was rehearsed with a rubber prop. On the take, {v}, the director, was found dead off camera. Eight crew were within reach of the props table.",
 "{v} had recut the credits to remove the writer's name and add a relative's. {k} had written every page and saw the proof in {room}."],
// 63 Ice House
["{v}, the ice merchant, was found dead at opening, and the ice had kept the scene as it was. Eight carters and packers had been in since before light.",
 "{v} had docked a month's pay from {k} for a load that melted on the road. The load had been short when it left, and {k} could prove who packed it."],
// 64 The Long Gallery
["{v} had been hired to value forty family portraits and was found dead underneath them. Eight members of the family and staff were at home.",
 "{v} had concluded that the earl in the best portrait was painted over a butler. That made {k}'s title worth about as much as the frame."],
// 65 Orient Wharf
["The tide turned at 2:40 and the night barge had to leave with it. {v}, the customs officer due to inspect it, was dead. Nine people had business on the wharf.",
 "{v} had refused the usual envelope for the first time in six years. {k} had a hold full of undeclared cargo and no other officer to ask."],
// 66 The Sanatorium
["Every patient was prescribed rest between two and four. At four, {v}, the night sister covering a day shift, was found dead. Nine people should have been asleep.",
 "{v} had counted the medicine cabinet and found it short over three months. {k} signed the register, and had been selling what was signed for."],
// 67 Royal Arcade
["Ten shutters came down at six and one stayed up. It belonged to {v}, whose lease was the last one not signed over. Nine neighbors were still in the arcade.",
 "Every other shopkeeper had agreed to sell, and the deal needed all ten. {k} stood to lose the most if it fell through, and went to {room} with the papers one more time."],
// 68 Botanic House
["The rarest orchid in the collection was found on the floor beside {v}, the head grower. The pot was broken and one bloom was missing. Nine people had been through the glasshouses.",
 "{v} was about to register the orchid under {k}'s rival's name, since the rival had found it. {k} had funded the expedition and expected the flower to carry the family name."],
// 69 The Regatta
["The winning crew lined up for the cup with one seat empty. {v}, their stroke, was found dead near the finish. Nine people had been around the enclosure during the presentation.",
 "{v} had told {k} that the hull was under weight and that the club would be told after the party. {k} built the hull."],
// 70 City Archive
["Box 318 was requested at ten and returned at noon, empty. {v}, the archivist who fetched it, was dead by one. Nine people had reading room passes.",
 "The box held a birth record showing that {k}'s inheritance belonged to another branch of the family. {v} had already read it and would not agree to forget it."],
// 71 Winter Palace
["Frost had formed on the inside of the windows and the fires had not been lit. {v}, the chamberlain, was found dead. Nine courtiers were in the wing, all wearing gloves.",
 "{v} opened the court's letters and had found one from {k} to a foreign army. {k} asked for it back in {room}, politely the first time."],
// 72 The Liner
["The first sitting ended without incident. At the second, {v}'s chair stayed empty. {v} was found dead with the ship three days from land and nine people nearby.",
 "{v} was an insurance assessor travelling to inspect a warehouse fire. {k} had set it, booked the same crossing, and did not want the visit to happen."],
// 73 Exchange Floor
["The price fell nine percent in the last minute of trading. {v}, who had placed the sell order, was found dead before the bell stopped. Nine colleagues were still at their desks.",
 "{v} had discovered that the reserves did not exist and sold everything before saying so. {k} had invented the reserves and held the other side of the trade."],
// 74 The Silk Mill
["The looms ran all night and nobody minded them. The morning shift found tangled silk on every frame and {v}, the overseer, dead. Nine had been on the premises since dusk.",
 "{v} had been fining weavers for faults and keeping the fines. {k} had added them up in a school exercise book and asked for the total back in {room}."],
// 75 Festival Grounds
["The headline singer was due on at ten and {v}, the singer's manager, was found dead at quarter to. The act went on anyway. Nine people had backstage wristbands.",
 "{v} had signed away the rights to every song without telling the person who wrote them. {k} wrote them."],
// 76 The Conservatoire
["The final recitals ran until nine. {v}, the chief examiner, was found dead before the marks were posted. Nine people were still waiting for theirs.",
 "{v} had failed {k} for the third year, which under the rules was the last attempt. The mark sheet was in {room} and the ink was still wet."],
// 77 Castle Keep
["The drawbridge went up at sunset and the chain was not touched again. {v}, the steward, was dead by morning. The killer is still inside, with eight others who would like to know which one.",
 "{v} counted the grain and knew the keep could hold out four days, not forty. {k} had sold the rest and been paid by the army outside the walls."],
// 78 The Grand Hotel
["Room service called at seven with a breakfast nobody had ordered. By then {v}, the night manager, was dead. Nine people had passed the front desk after midnight.",
 "{v} kept a private list of which guests arrived with whom. {k} had asked for one line to be removed and offered a generous tip. {v} declined the tip."],
// 79 Polar Base
["The last flight left on Sunday and the next is in five months. On Wednesday {v}, the base doctor, was found dead. Nine people are staying the winter, and one of them did it.",
 "{v} had decided that {k} was not fit to overwinter and had written to have them flown out. The letter missed the plane, and {k} made sure it stayed unsent."],
// 80 The Final Ledger
["{v} kept the accounts for a great many people with a great deal to hide, and was closing the books for good. Nine clients came to collect their pages. One of them collected {v} instead.",
 "{v} returned every page but one. {k}'s page recorded a death that had always been called an accident, with a payment beside it. {k} had spent years above suspicion."],
];

module.exports = STORIES;
