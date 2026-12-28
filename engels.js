'use strict'
// Eigen oefeningen. Een vaste sleutel per reeks bewaart de leergeschiedenis.
// Vraag | antwoord | afleiders | korte uitleg in de doeltaal.
const engelseLessen=[
 ['daily','Dagelijks Engels',`
Could I ___ a coffee, please?|have|get off~make up|“Could I have …?” is a polite way to order.
How ___ does this ticket cost?|much|many~long|Ask “how much” about a price.
Can you ___ me the way to the station?|show|look~say|Show someone the way to a place.
I need to make an ___ with the dentist.|appointment|application~agreement|An appointment is a time arranged for a visit.
I'm sorry. Could you say that ___?|again|more~backwards|Ask someone to repeat something by saying “again”.
The café is ___ the bank and the bakery.|between|through~among|Use “between” to give a position relative to two places.
What time does the next train ___?|leave|leaves~left|After “does” use the base form of the verb.
I'd like to try this jacket ___ before I buy it.|on|out of~across|Try on clothes to see if they fit.
Please keep the ___ in case you need to return the shoes.|receipt|recipe~reception|A receipt proves you paid. A recipe tells you how to cook.
Is this seat ___ or is someone sitting here?|free|cheap~emptying|A free seat is available.
Thanks for helping me. — You're ___.|welcome|welcomed~welcoming|“You're welcome” is a common reply to “Thank you”.
Could you speak more ___? I'm still learning.|slowly|slowerly~slowest|Use the adverb “slowly” to describe how someone speaks.`],
 ['travel','Reizen en werk',`
Please ___ in at the airport two hours before departure.|check|test~look|Check in before a flight.
Our flight was ___ because of fog. We left two hours late.|delayed|deleted~delivered|A delayed flight leaves later than planned.
What ___ does the train leave from?|platform|floor~office|At a station, trains stop at platforms.
May I see your boarding ___?|pass|way~path|A boarding pass lets you board your flight.
We booked a double ___ at the hotel.|room|house~floor|A double room is usually for two people.
Please find my CV ___ to this email.|attached|included on~closed in|An attached file travels with the email.
We need to ___ the deadline on Friday.|meet|know about meeting~arrive to|To meet a deadline is to finish on time.
I look forward to ___ from you.|hearing|hear~heard|Here “to” is a preposition, so use the -ing form.
Our meeting was called ___, so we can go home.|off|into~for|To call off a meeting means to cancel it.
Could you fill ___ this form, please? (British English)|in|over~through|“Fill in a form” means complete it. “Fill out” is also common.
I'd like to apply ___ this job.|for|on~at|Apply for a position at a company.
Please let me ___ if you have any questions.|know|to know~knowing|Use the base form after “let” and a person.`],
 ['present','Tegenwoordige tijd',`
My sister ___ to school every day. (walk)|walks|walk~walking|In the present simple, add -s after he, she or it.
We ___ breakfast at seven on weekdays. (have)|have|has~having|Use the base form with we.
___ he play tennis on Sundays?|Does|Do~Is|Use “does” for a present simple question with he.
They ___ ready for the test. (be)|are|is~am|Use “are” with they.
I ___ not understand this question.|do|does~am|Use “do not” before a base verb with I.
Listen! The baby is ___. (cry)|crying|cries~cried|“Is” plus a verb ending in -ing describes an action now.
She ___ watching a film right now.|is|does~has|The present continuous uses am, is or are.
Our bus usually ___ at eight. (arrive)|arrives|arrive~arriving|“Usually” signals a routine. Bus is singular.
He ___ not like spicy food.|does|do~is|Use “does not” with he.
These shoes ___ too small for me. (be)|are|is~am|Shoes is plural, even when it is a single pair.
Where ___ you live?|do|does~are|Use “do” with you for a present simple question.
My father ___ English at a local school. (teach)|teaches|teachs~teach|Verbs ending in -ch take -es with he, she and it.`],
 ['past','Verleden tijd',`
We ___ to the cinema yesterday. (go)|went|goed~gone|The past simple of go is went.
She ___ her keys last night. (lose)|lost|losed~loses|The past simple of lose is lost.
Did you ___ the film? (enjoy)|enjoy|enjoyed~enjoying|“Did” already marks the past.
They ___ at the museum on Saturday. (be)|were|was~are|Use “were” with they in the past.
I ___ a new book last week. (buy)|bought|buyed~brought|Bought comes from buy. Brought comes from bring.
He didn't ___ the bus this morning. (catch)|catch|caught~catched|Use the base form after “didn't”.
When you called, I was ___ dinner. (cook)|cooking|cooked~cook|The cooking was in progress when the phone rang.
My friend ___ me a message. (send, past simple)|sent|sended~send|Send becomes sent in the past.
I ___ the answer at the time. (know)|knew|known~knowed|Knew is the past simple. Known is the past participle.
We ___ lunch at noon yesterday. (eat)|ate|eaten~eated|Use ate for a completed event yesterday.
The children ___ a song at the concert last night. (sing)|sang|sung~singed|Sing, sang, sung. Use sang here.
She ___ a letter last Monday. (write)|wrote|written~writed|The past simple of write is wrote.`],
 ['perfect','Voltooide tijd',`
I have never ___ to London. (be)|been|went~was|Use the past participle of be after have.
She has ___ her homework. (finish)|finished|finish~finishing|Use has plus the past participle.
They have lived here ___ 2020.|since|for~during|Since refers to a starting point.
He has worked here ___ three years.|for|since~while|For introduces a duration.
Have you ever ___ a horse? (ride)|ridden|rode~rided|Ride, rode, ridden. Use ridden after have.
My train has already ___. (leave)|left|leave~leaved|The past participle of leave is left.
I haven't seen her ___. (up to now)|yet|already~ever since|In a negative sentence, “yet” can mean up to now.
We have ___ our tickets. (forget)|forgotten|forgot~forget|In standard British English use forgotten after have.
The film had already ___ when we arrived. (begin)|begun|began~beginned|The earlier event uses had plus begun.
She has ___ her glasses. (break)|broken|broke~breaked|The past participle of break is broken.
___ your brother ever tried surfing?|Has|Have~Did|Use has with a singular subject and a past participle.
The guests have just ___. (arrive)|arrived|arrives~arrive|“Have just arrived” describes a recent arrival.`],
 ['prep','Voorzetsels',`
The meeting starts ___ nine o’clock.|at|in~on|Use at for a precise time.
My birthday is ___ July.|in|on~at|Use in with a month.
We play football ___ Fridays.|on|at~in|Use on with days.
She is interested ___ photography.|in|on~for|The fixed phrase is “interested in”.
He is good ___ maths.|at|to~in front of|Say “good at” a skill or subject.
Please listen ___ the instructions.|to|at~on|Listen takes to before an object.
It depends ___ the weather.|on|in~from|The verb depend usually goes with on.
This bag belongs ___ my cousin.|to|with~for|Use “belong to” to show ownership.
We're waiting ___ the bus.|for|to~on top of|Wait for someone or something to arrive.
I am afraid ___ spiders.|of|from~by|The fixed phrase is “afraid of”.
She apologised ___ being late.|for|to~by|Apologise to a person for a reason.
They arrived ___ the airport at noon.|at|to~on|Use arrive at for a specific place such as an airport.`],
 ['words','Woordkeuze',`
Can I ___ your pen? I'll give it back.|borrow|lend~rent out|Borrow means receive temporarily. Lend means give temporarily.
Could you ___ me your pen for a moment?|lend|borrow~hire|You lend something to someone.
There are too ___ cars on this road.|many|much~little|Cars are countable, so use many.
There isn't ___ milk left.|much|many~few|Milk is uncountable in this sentence.
That was the ___ day of the holiday. (good)|best|better~goodest|Best is the superlative of good.
This bag is ___ than mine. (heavy)|heavier|heavyer~heaviest|Change the final y to i before adding -er.
Please ___ me the truth.|tell|say~talk|Tell takes a person as its object.
She wants to ___ a photo of the view.|take|make~do|In English you take a photo.
I need to ___ my homework before dinner.|do|make~build|Use do with homework.
The new rules will ___ everyone. (influence)|affect|effect~affection|Affect is the verb meaning influence here.
We left ___ bags on the train. (we)|our|ours~us|Use our before a noun.
The dog hurt ___ paw. (belonging to the dog)|its|it's~it|Its shows possession. It’s means it is or it has.`],
 ['links','Verbanden leggen',`
I stayed home ___ I was ill.|because|although~unless|Because introduces the reason.
___ it was raining, we went for a walk.|Although|Because of~Despite|Although introduces a contrasting clause with a verb.
We missed the bus, ___ we walked home.|so|because~unless|So introduces a result.
You won't pass ___ you study. (if you do not)|unless|because~while|Unless means if not.
I will call you as ___ as I arrive.|soon|quick~early|As soon as means immediately after.
If I had more time, I ___ travel more.|would|will~am|In an imaginary present situation, use would plus the base verb.
If it rains tomorrow, we ___ stay inside. (future)|will|would have~were|Use will in the result clause for a possible future event.
I like reading, ___ my brother prefers films. (contrast)|whereas|so~therefore|Whereas contrasts two preferences.
She studied hard. ___, she passed the exam. (result)|Therefore|However~Instead|Therefore introduces a result.
___ the cold weather, we went swimming. (contrast)|Despite|Although~Because|Despite is followed by a noun phrase.
We waited ___ the shop opened. (up to that moment)|until|during~since|Until marks the end of a period.
He wrote it down ___ that he would remember.|so|because~despite|“So that” introduces a purpose.`],
 ['exam','Examengrammatica',`
English is ___ in many countries. (speak)|spoken|spoke~speaking|A passive construction uses be plus a past participle.
The bridge was ___ in 1990. (build)|built|builded~building|The past participle of build is built.
This is the woman ___ helped me. (person, use a wh-word)|who|which~whose|Who is the subject of the relative clause.
The book ___ cover is blue is mine. (possession)|whose|which~whom|Whose introduces the owner of the cover.
I enjoy ___ in the sea. (swim)|swimming|to swim~swim|Enjoy is followed by a verb in the -ing form.
She decided ___ earlier. (leave, infinitive with to)|to leave|leaving~leave|Decide takes a to-infinitive.
He asked me where I ___. (live, past simple)|lived|did I live~living|An indirect question has statement word order.
You ___ smoke here. It is forbidden. (must + not)|must not|do not have to~might not|Must not means prohibited. Do not have to means optional.
We have enough time. We ___ hurry. (no obligation, do + not)|do not have to|must not~could not|Do not have to means there is no need.
If I ___ you, I would ask for help. (formal English)|were|am~will be|In formal hypothetical advice use “If I were you”.
We were tired after ___ for two hours. (run)|running|run~ran|A verb after a preposition takes the -ing form.
The book was written ___ a young author.|by|from~of|Use by to introduce the agent in a passive sentence.`],
 ['reading','Leesvaardigheid',`
The library usually closes at six. On Fridays it closes two hours earlier. — When does it close on Friday?|4 pm|6 pm~8 pm|Count back two hours from six.
Maya missed the 8.15 train. Trains run every half hour. — When is the next one?|8.45|8.30~9.15|Add thirty minutes to 8.15.
A sign says “Staff only beyond this point”. — Who can enter?|Employees|All visitors~Customers with tickets|Staff means people who work there.
Two tickets cost £18 in total. The second ticket was free. — What was the full price of the first ticket?|£18|£9~£36|Only the first ticket was paid for.
Eva locked the door, then noticed her keys on the kitchen table through the window. — What is the problem?|Her keys are inside|She broke the window~She lost her phone|She can see the keys inside after locking the door.
The museum is free for children under 12. Alex turns 12 today. — Does Alex qualify for free entry under this rule?|No|Yes~Only after noon|Under 12 excludes people who are already 12.
The bus stop has moved opposite the post office while the road is repaired. — Why has it moved?|Roadworks|A new post office~A change in ticket prices|The move is linked to road repairs.
Leo could have walked for ten minutes, but chose a taxi because of his luggage. — What mattered most to Leo?|His bags|The sunny weather~The price|Because introduces his reason.
The outdoor concert will go ahead unless there is a storm. — What could stop the concert?|A storm|A clear sky~A long queue|Unless introduces the exception.
Our café now opens on Sundays too. Come and try our new lunch menu! — What is the purpose of this text?|To attract customers|To report an accident~To explain a recipe|The invitation encourages readers to visit.
Ben lent Mia his charger. She returned it to him the next morning. — Who owned the charger?|Ben|Mia~Neither of them|His and lent both point to Ben.
Orders placed after 5 pm on Friday are processed on Monday. — When will a Friday 6 pm order be processed?|Monday|Saturday~Friday|Six in the evening is after the cut-off time.`]
]
const engelseVragen=engelseLessen.flatMap(([topic,,lines])=>lines.trim().split('\n').map((line,i)=>{
  const [q,a,other,why]=line.split('|')
  return {id:topic+'-'+i,topic,q,a,other:other.split('~'),why}
}))
