/* ─────────────────────────────────────────────────────────────
   data.js — sentence database
   Each entry: { text, author: 'human'|'bot', explain, level }
   Levels 1-20: obvious. 21-50: tricky. 51-80: hard. 81-100: near impossible.
   ───────────────────────────────────────────────────────────── */

const SENTENCES = [
  /* ── LEVEL 1-5: VERY OBVIOUS ─────────────────────────────── */
  { text: "I hope you have a wonderful day filled with joy, productivity, and meaningful connections with those around you.", author: "bot", explain: "Overly polished, stacked positives with zero specificity — textbook AI filler.", level: 1 },
  { text: "ugh i forgot my charger at home again and my laptops at 8% this is literally the worst", author: "human", explain: "Typos, no caps, specific mundane frustration — unmistakably human.", level: 1 },
  { text: "As an AI language model, I strive to provide helpful, accurate, and thoughtful responses to all inquiries.", author: "bot", explain: "'As an AI language model' — classic bot self-description giveaway.", level: 1 },
  { text: "ok so my cat just walked across my keyboard and sent a half-finished email to my entire team", author: "human", explain: "Chaotic, specific, embarrassing — only a human would share this.", level: 2 },
  { text: "There are several key factors to consider when evaluating this complex situation from multiple perspectives.", author: "bot", explain: "Filler phrases like 'key factors' and 'multiple perspectives' with zero substance.", level: 2 },
  { text: "It is important to note that the information provided herein is for educational purposes only.", author: "bot", explain: "Legalese boilerplate — bots love qualifying every statement.", level: 2 },
  { text: "ngl the new season is mid. they peaked in s2 and everyone knows it but won't admit it", author: "human", explain: "Internet slang, confident hot take, casual dismissal — human energy.", level: 3 },
  { text: "I would be happy to assist you with that! Here is a comprehensive overview of the topic you mentioned.", author: "bot", explain: "Exclamation + 'comprehensive overview' — AI customer service template.", level: 3 },
  { text: "my therapist said something today that broke my brain a little. still thinking about it hours later", author: "human", explain: "Vulnerable, vague, emotionally real — bots don't share unresolved feelings.", level: 3 },
  { text: "In conclusion, it is evident that this multifaceted issue requires a nuanced approach and careful deliberation.", author: "bot", explain: "'In conclusion', 'multifaceted', 'nuanced approach' — AI essay outro word for word.", level: 4 },

  /* ── LEVEL 5-10: STILL OBVIOUS ───────────────────────────── */
  { text: "Furthermore, it is worth noting that the aforementioned points are interconnected in several meaningful ways.", author: "bot", explain: "'Furthermore', 'aforementioned', 'worth noting' — classic AI transition stacking.", level: 5 },
  { text: "three coffees in and i still can't figure out why this function only breaks on tuesdays", author: "human", explain: "Specific absurdity + self-deprecating frustration = human debugging.", level: 5 },
  { text: "I understand your concern and I want to assure you that your feedback is valuable to our team.", author: "bot", explain: "Corporate bot response — 'I understand your concern' is a trained pattern.", level: 6 },
  { text: "accidentally liked a photo from 2016 while deep in someone's instagram. closed the app. moving countries.", author: "human", explain: "Relatable panic + absurd escalation — bots don't mock themselves this way.", level: 6 },
  { text: "This innovative solution leverages cutting-edge technology to deliver seamless user experiences across all platforms.", author: "bot", explain: "Buzzword stacking: leverages, cutting-edge, seamless — marketing bot.", level: 7 },
  { text: "there's a specific type of tired that's not about sleep and i'm not explaining it further", author: "human", explain: "Deliberately vague emotional truth with refusal to elaborate — very human.", level: 7 },
  { text: "The synergy between these strategic initiatives will ultimately drive sustainable growth and long-term value creation.", author: "bot", explain: "Synergy + sustainable growth + value creation = corporate AI gibberish.", level: 8 },
  { text: "my autocorrect changed 'meeting' to 'meting' and now my boss thinks i'm meting punishments", author: "human", explain: "Specific autocorrect mishap with consequences — chaotically human.", level: 8 },
  { text: "Exploring the nuances of human connection reveals fascinating insights about our shared capacity for empathy.", author: "bot", explain: "Vague philosophical warmth with no personal angle — AI thought starter.", level: 9 },
  { text: "i reread that text 14 times trying to figure out the vibe and i still don't know", author: "human", explain: "Social anxiety over text, specific number, no resolution — human spiral.", level: 9 },

  /* ── LEVEL 11-20: GETTING TRICKIER ───────────────────────── */
  { text: "Sometimes I wonder if the version of me that exists in other people's memories is better than the real one.", author: "human", explain: "Introspective but coherent, personal without being generic — human musing.", level: 11 },
  { text: "The concept of identity is deeply complex, shaped by our experiences, relationships, and cultural contexts.", author: "bot", explain: "Textbook 3-part definition structure — bots love listing contributing factors.", level: 11 },
  { text: "just spent 20 minutes looking for my phone while using it as a flashlight to search. i need help.", author: "human", explain: "Physical impossibility + self-awareness at the end — human comedy.", level: 12 },
  { text: "When considering personal growth, it's essential to embrace challenges as opportunities for meaningful development.", author: "bot", explain: "'Essential to embrace challenges as opportunities' is pure motivational-bot script.", level: 12 },
  { text: "The rain tonight smells like the town I grew up in and I'm not prepared for the feelings that comes with.", author: "human", explain: "Sensory trigger + grammatical slip ('comes with') — authentically human.", level: 13 },
  { text: "Nature has a remarkable ability to restore our sense of peace and remind us of what truly matters.", author: "bot", explain: "Generic nature-peace link with 'what truly matters' — inspirational AI.", level: 14 },
  { text: "i said 'you too' when the waiter said 'enjoy your meal' and now we live together", author: "human", explain: "Classic social awkwardness joke — humans mock their own anxiety.", level: 14 },
  { text: "By fostering an inclusive environment, organizations can unlock the full potential of their diverse talent pool.", author: "bot", explain: "DEI buzzword sentence — 'inclusive', 'diverse talent pool', 'unlock potential'.", level: 15 },
  { text: "My brain at 3am: 'remember that embarrassing thing you did in 2009? here it is in 4K'", author: "human", explain: "Intrusive memory + tech metaphor for emphasis — human insomnia joke.", level: 15 },
  { text: "In today's rapidly evolving landscape, adaptability is no longer optional — it's a competitive necessity.", author: "bot", explain: "'Rapidly evolving landscape' + 'competitive necessity' — LinkedIn AI post.", level: 16 },

  /* ── LEVEL 17-30: TRICKY ─────────────────────────────────── */
  { text: "I think I romanticize productivity because it feels like control, and control feels like safety.", author: "human", explain: "Chain of emotional logic with personal insight — bots generalize, humans connect dots.", level: 17 },
  { text: "Recognizing the link between habits and emotional states can be the first step toward meaningful change.", author: "bot", explain: "Almost sounds personal but stays abstract — 'the first step toward meaningful change'.", level: 17 },
  { text: "There's something uniquely disorienting about finishing a really good book and having to return to your regular life.", author: "human", explain: "Specific emotional aftermath of reading — personal, non-instructional, genuinely felt.", level: 18 },
  { text: "Great literature has the power to transport us beyond our immediate circumstances and expand our understanding.", author: "bot", explain: "'Great literature', 'transport us', 'expand our understanding' — bot book-club.", level: 18 },
  { text: "I keep starting sentences with 'I feel like' because 'I think' sounds too confident and I'm not.", author: "human", explain: "Meta-observation about own speech patterns revealing insecurity — very human.", level: 19 },
  { text: "Emotional vulnerability, while challenging, is a cornerstone of authentic human connection and relationship-building.", author: "bot", explain: "'Cornerstone of authentic human connection' is bot therapy speak — no personal risk.", level: 19 },
  { text: "The worst part isn't failing, it's the moment right after when you have to decide if you try again.", author: "human", explain: "Specific temporal observation about failure — precise emotional beat, not a lesson.", level: 20 },
  { text: "Failure is not the opposite of success; it is a stepping stone on the path toward achieving your goals.", author: "bot", explain: "Semicolon + stepping stone metaphor + 'achieving your goals' — motivational bot.", level: 20 },
  { text: "Something about driving at night with music no one else knows about feels like the only private thing left.", author: "human", explain: "Specific private ritual described with subtle mourning — unusual enough to be real.", level: 22 },
  { text: "Music has a powerful ability to evoke memories and emotions, connecting us to moments from our past.", author: "bot", explain: "'Powerful ability to evoke memories' — surface-level observation, no personal stakes.", level: 22 },

  /* ── LEVEL 31-50: HARD ───────────────────────────────────── */
  { text: "The thing about grief is that it's not linear, and everyone's timeline looks completely different.", author: "bot", explain: "Sounds empathetic but 'not linear' + 'everyone's timeline' is counselor-bot phrasing.", level: 31 },
  { text: "I deleted the voicemail but I know exactly which shelf it was sitting on when I got the news.", author: "human", explain: "Specific spatial memory alongside emotional act — detail bots never invent.", level: 32 },
  { text: "It's okay to not have everything figured out — life is a journey, and growth takes time.", author: "bot", explain: "Life-is-a-journey cliché + permission-giving tone — comfort-bot script.", level: 33 },
  { text: "I've been fine for months and then a specific shade of afternoon light undoes the whole thing.", author: "human", explain: "Specific sensory trigger causing relapse — bots don't describe healing as fragile.", level: 34 },
  { text: "Practicing self-compassion means treating yourself with the same kindness you would offer a close friend.", author: "bot", explain: "'Treat yourself like a friend' framing is textbook CBT-bot output.", level: 34 },
  { text: "The first time I understood irony I laughed alone for so long I started to feel embarrassed.", author: "human", explain: "Developmental memory with social self-consciousness — oddly specific, not instructional.", level: 35 },
  { text: "Humor is a powerful tool for coping with difficult emotions and building resilience in challenging times.", author: "bot", explain: "Humor described as a 'tool for coping' — clinical framing, not experienced.", level: 36 },
  { text: "I want to be someone who journals every morning but I am, at my core, a person who presses snooze.", author: "human", explain: "Self-description involving a gap between aspiration and reality — personal and funny.", level: 37 },
  { text: "Establishing a morning routine can significantly improve focus, mental clarity, and overall well-being.", author: "bot", explain: "Productivity list without personal failure — aspirational, not self-aware.", level: 38 },
  { text: "Sometimes my anger is so clean and cold I almost respect it.", author: "human", explain: "Unusual emotional personification — unexpected and private, not instructional.", level: 40 },

  /* ── LEVEL 41-60: VERY HARD ──────────────────────────────── */
  { text: "There's a version of ambition that's really just fear wearing a better outfit.", author: "human", explain: "Metaphor that reframes a concept darkly — human insight, not prescriptive.", level: 41 },
  { text: "Ambition can sometimes be driven by fear of failure rather than a genuine desire for success.", author: "bot", explain: "Same idea, but stated plainly without the creative metaphor — classic bot flattening.", level: 42 },
  { text: "I've started noticing which rooms in my memory have good lighting and which ones I keep dark on purpose.", author: "human", explain: "Extended metaphor for selective memory — beautiful and specific, not a wellness tip.", level: 43 },
  { text: "Our minds often protect us by selectively focusing on positive memories and downplaying difficult ones.", author: "bot", explain: "Same idea rendered as psychological fact — informational, not personal.", level: 44 },
  { text: "The most honest thing I write is always the thing I delete right before sending.", author: "human", explain: "Digital-age vulnerability — the act of deleting as self-censorship. Very specific.", level: 45 },
  { text: "We often self-censor our most authentic thoughts due to fear of judgment or social rejection.", author: "bot", explain: "Clinical 'we often self-censor' — observation without the lived sting.", level: 46 },
  { text: "I don't miss the person, I miss the version of myself I was when I was around them.", author: "human", explain: "This sounds bot-like but the emotional precision is a real human realization.", level: 50 },
  { text: "Sometimes missing someone is really about missing who we were in that relationship.", author: "bot", explain: "Same idea, but the 'who we were in that relationship' phrasing is therapy-bot.", level: 50 },
  { text: "The loneliest I've ever felt was in a room full of people I loved.", author: "human", explain: "Paradox stated plainly, no explanation offered — bots always explain the paradox.", level: 52 },
  { text: "Loneliness can often feel most acute when surrounded by others, highlighting the complexity of human connection.", author: "bot", explain: "'Highlighting the complexity' — bot always teaches the lesson instead of living it.", level: 53 },

  /* ── LEVEL 61-80: EXPERT ─────────────────────────────────── */
  { text: "I've been thinking about how some people are permanently 22 inside and others were never 22 at all.", author: "human", explain: "Abstract age-as-state observation — original framing, no resolution or advice.", level: 61 },
  { text: "Age is not merely a number; it represents our accumulated experiences, wisdom, and emotional development.", author: "bot", explain: "'Age is not merely a number' + wisdom list — bot cliché.", level: 62 },
  { text: "My confidence is biggest in the exact hours I can't act on anything and smallest when it matters.", author: "human", explain: "Timing of confidence as irony — too specific and too unflattering to be bot.", level: 63 },
  { text: "Building genuine confidence requires consistent action and the ability to tolerate uncertainty over time.", author: "bot", explain: "'Consistent action' and 'tolerate uncertainty' — productivity-coach bot formula.", level: 64 },
  { text: "Some apologies are just descriptions of what happened, dressed up in sorry.", author: "human", explain: "Sharp reframe of insincere apologies — concise, cynical, human observation.", level: 65 },
  { text: "A sincere apology involves taking responsibility, expressing remorse, and committing to behavioral change.", author: "bot", explain: "Three-part apology definition — textbook bot answer to 'what is an apology'.", level: 66 },
  { text: "I keep collecting coping mechanisms the way some people collect candles — mostly unused, vaguely reassuring.", author: "human", explain: "Specific domestic metaphor + self-deprecating admission — too quirky for bot.", level: 70 },
  { text: "Developing healthy coping mechanisms is essential for managing stress and maintaining emotional balance.", author: "bot", explain: "'Essential for managing stress' — clinical bot recommendation.", level: 71 },
  { text: "The day I stopped needing people to think well of me was actually really boring.", author: "human", explain: "Anti-climactic punchline on growth — bots make growth sound triumphant.", level: 75 },
  { text: "True personal growth often leads to a sense of freedom from others' expectations and validation.", author: "bot", explain: "'Freedom from validation' as reward — prescriptive and triumphant, classic bot.", level: 76 },

  /* ── LEVEL 81-100: NEAR IMPOSSIBLE ──────────────────────── */
  { text: "I think about the version of me that took the other road sometimes, but not with longing — more like curiosity.", author: "human", explain: "Nuanced emotional qualifier at the end ('not longing — curiosity') — bots don't hedge feelings this precisely.", level: 81 },
  { text: "Reflecting on alternate life paths can evoke a range of emotions, from regret to curiosity and acceptance.", author: "bot", explain: "Alternate paths as 'range of emotions' list — bot covers all bases without committing.", level: 82 },
  { text: "There's a particular kind of competence that looks exactly like imposter syndrome from the inside.", author: "human", explain: "Inside-view observation — bots describe imposter syndrome, not what it looks like internally.", level: 83 },
  { text: "Imposter syndrome often affects high-achieving individuals who struggle to internalize their own success.", author: "bot", explain: "Definition + demographic — factual framing, not experiential.", level: 84 },
  { text: "The older I get, the more I realize maturity is mostly just learning which hills not to die on.", author: "human", explain: "Reframes maturity as strategic withdrawal — casual and slightly cynical, human voice.", level: 85 },
  { text: "Maturity involves developing the wisdom to prioritize what truly matters and let go of minor conflicts.", author: "bot", explain: "'Wisdom to prioritize what truly matters' — bot maturity definition.", level: 86 },
  { text: "I don't actually want the life I'm jealous of, I just want to stop wanting things for a minute.", author: "human", explain: "Two-layer emotional honesty — envy as exhaustion, not desire. Too self-aware for bot.", level: 88 },
  { text: "Jealousy often reveals our own desires and values, offering an opportunity for meaningful self-reflection.", author: "bot", explain: "'Offering an opportunity for self-reflection' — bot turning pain into a growth prompt.", level: 89 },
  { text: "Being known is the thing I want most and avoid most carefully and I'm not sure those two facts are unrelated.", author: "human", explain: "Contradiction held open without resolution — bots resolve contradictions.", level: 92 },
  { text: "The desire for deep connection often coexists with a fear of vulnerability, creating an internal tension.", author: "bot", explain: "'Internal tension' as clinical label — names the feeling instead of inhabiting it.", level: 93 },
  { text: "I've noticed I'm most myself in the first ten minutes of a conversation, before I start performing.", author: "human", explain: "Precise temporal self-observation — the '10 minutes' detail is too specific to be generated.", level: 95 },
  { text: "Authenticity in social interactions requires awareness of when we shift from genuine engagement to performance.", author: "bot", explain: "'Authenticity requires awareness' — prescriptive framing of a human observation.", level: 96 },
  { text: "The thing I'm proudest of is probably not the thing anyone would guess, and I'll never say what it is.", author: "human", explain: "Refuses to complete the thought — bots always complete the thought.", level: 98 },
  { text: "Our greatest sources of pride are often private achievements that don't align with external measures of success.", author: "bot", explain: "'External measures of success' — bot explains the private pride instead of leaving it private.", level: 99 },
  { text: "I have a complete theory of everything wrong with me and I guard it jealously from therapists.", author: "human", explain: "Dark humor + resistance to help + possessiveness of self-knowledge — quintessentially human.", level: 100 },
];

/* Clue hints shown in the side panel — level-dependent */
const CLUES = {
  easy: [
    "// watch for: 'As an AI language model'",
    "// watch for: stacked buzzwords",
    "// watch for: three-part lists",
    "// watch for: 'it is important to note'",
    "// watch for: perfect punctuation + grammar",
  ],
  medium: [
    "// harder now: bots mimic personal tone",
    "// watch for: insights with no personal risk",
    "// bot tell: resolves contradiction neatly",
    "// bot tell: ends with lesson or tip",
    "// human tell: embarrassment + specificity",
  ],
  hard: [
    "// both sound personal now",
    "// bot tell: 'highlights the complexity'",
    "// human tell: refuses to explain",
    "// human tell: anti-climactic ending",
    "// bot tell: emotion described, not felt",
  ],
  expert: [
    "// nearly identical register",
    "// human: holds contradiction open",
    "// bot: resolves + extracts lesson",
    "// human: specific number/time/detail",
    "// bot: labels the feeling clinically",
  ],
};

/* Timer per level — decreases as levels climb */
function getTimer(level) {
  if (level <= 10)  return 999; // unlimited early on
  if (level <= 20)  return 30;
  if (level <= 40)  return 22;
  if (level <= 60)  return 18;
  if (level <= 80)  return 14;
  return 10;
}

/* Points per correct answer — scales with level */
function getPoints(level) {
  return 10 + level * 2;
}

/* Penalty for wrong answer = 5 * level */
function getPenalty(level) {
  return 5 * level;
}
