window.SC_DATA=(function(){
/* ---------- CONTENT (Stop and check 1A, Units 1-4) ---------- */
var UNIT="1–4";
var TESTNAME="Stop and check 1A";
var SECS=[
{"title": "Tenses: correct the underlined mistakes.", "pts": 8, "col": "c1", "hint": "Write the correct form of the underlined words.","items":[
{"ex": 1, "t": "[listened]", "h": "I __listen__ to the radio last night."},
{"t": "{{S}}", "h": "__I prepare__ for my driving test at the moment."},
{"t": "{{S}}", "h": "My brother __finish__ work at 6 p.m."},
{"t": "{{S}}", "h": "I __have__ long hair when I was child."},
{"t": "{{S}}", "h": "She __didn’t__ born in England."},
{"t": "{{S}}", "h": "You __don’t__ call me yesterday."},
{"t": "{{S}}", "h": "They __not come__ to my last party."},
{"t": "{{S}}", "h": "My __sister going__ to study economics."},
{"t": "{{S}}", "h": "__We going__ to Paris this weekend."}]},
{"title": "Questions: make questions about the missing information.", "pts": 6, "col": "c2","items":[
{"ex": 1, "t": "[Where does she live?]", "h": "She lives in … ."},
{"t": "{{S}}", "h": "Laura can speak … languages. (Two? Three?)"},
{"t": "{{S}}", "h": "The gym costs … a month."},
{"t": "{{S}}", "h": "We drove … car. (Joe’s? Sue’s?)"},
{"t": "{{S}}", "h": "We have German classes … . (Once or twice a week?)"},
{"t": "{{S}}", "h": "She went to the police station because … ."},
{"t": "{{S}}", "h": "I’m going to buy Andy a … for his birthday."}]},
{"title": "Present tenses: complete the sentences with the Present Simple or Present Continuous form of the verbs in brackets.", "pts": 8, "col": "c3", "peritem": true,"items":[
{"ex": 1, "t": "[Are] you [enjoying] (enjoy) your new job?"},
{"t": "We {{M}} (not play) in the World Cup this year."},
{"t": "This is Kasia. She {{M}} (come) from Warsaw."},
{"t": "We {{M}} (have) a barbecue tonight."},
{"t": "I {{M}} (wait) for an important parcel to arrive."},
{"t": "He {{M}} (not like) wearing a tie."},
{"t": "{{T}} she {{T}} (have) a very busy social life?"},
{"t": "Why {{T}} he {{T}} (wear) sunglasses indoors today?"},
{"t": "He {{M}} (study) French for about 15 hours a week."}]},
{"title": "have / have got: choose the correct forms.", "pts": 6, "col": "c4","items":[
{"ex": 1, "t": "[Has she got] any children?"},
{"t": "He {{seg:doesn’t have|doesn’t have got}} a girlfriend."},
{"t": "I {{seg:have|have got}} a shower at 7.30 a.m."},
{"t": "She {{seg:hasn’t|hasn’t got}} a car."},
{"t": "{{seg:Do you have got|Have you got}} a dog?"},
{"t": "He {{seg:often has|has often got}} breakfast at work."},
{"t": "{{seg:He’s|He has}} two brothers."}]},
{"title": "Irregular past forms: write the Past Simple form of these irregular verbs.", "pts": 10, "col": "c5","items":[
{"ex": 1, "t": "leave → [left]"},
{"t": "can → {{T}}"},
{"t": "tell → {{T}}"},
{"t": "begin → {{T}}"},
{"t": "take → {{T}}"},
{"t": "fall → {{T}}"},
{"t": "make → {{T}}"},
{"t": "become → {{T}}"},
{"t": "give → {{T}}"},
{"t": "think → {{T}}"},
{"t": "go → {{T}}"}]},
{"title": "Past tenses: complete the sentences with the Past Simple or the Past Continuous form of the verbs in brackets.", "pts": 8, "col": "c6", "peritem": true,"items":[
{"ex": 1, "t": "It [wasn’t raining] (not rain) when we left the house."},
{"t": "When I saw Kevin on Saturday, he {{M}} (buy) some clothes."},
{"t": "When {{T}} you {{T}} (get) back from your holiday?"},
{"t": "She {{M}} (graduate) from Yale University in 2011."},
{"t": "I {{M}} (wash) my hair when you phoned."},
{"t": "He {{M}} (get) excellent marks in his law exam."},
{"t": "She {{M}} (forget) to send me a birthday card."},
{"t": "I {{M}} (work) in New York when I met Tom."},
{"t": "We were quiet because the baby {{M}} (sleep)."}]},
{"title": "Expressions of quantity (1): complete the sentences with some or any.", "pts": 8, "col": "c1","items":[
{"ex": 1, "t": "We had [some] delicious fish for dinner."},
{"t": "I’d like {{seg:some|any}} tea, but I don’t want {{seg:some|any}} biscuits."},
{"t": "Is there {{seg:some|any}} sugar? I can’t see {{seg:some|any}}."},
{"t": "I bought {{seg:some|any}} bread yesterday."},
{"t": "I didn’t buy {{seg:some|any}} coffee, because I thought we had {{seg:some|any}}."},
{"t": "We need {{seg:some|any}} milk. I’ll get it later."}]},
{"title": "Expressions of quantity (2): find one mistake in each sentence and correct it.", "pts": 8, "col": "c2", "fix": true,"items":[
{"ex": 1, "t": "I’ve got a few of magazines for you.", "fx": "a few of → a few"},
{"t": "How many money have you got?"},
{"t": "Just give me a little potatoes, please."},
{"t": "I don’t have many time, so I can’t help you. Sorry."},
{"t": "In the summer there are a lot tourists."},
{"t": "We haven’t got many petrol left."},
{"t": "It’s a small class, there aren’t some students."},
{"t": "Can I have any salad, please?"},
{"t": "He speaks only little German."}]},
{"title": "something, everywhere, etc.: choose the correct words.", "pts": 8, "col": "c3","items":[
{"ex": 1, "t": "Did you go [anywhere] nice on holiday?"},
{"t": "We couldn’t find a good restaurant {{seg:nowhere|anywhere}}."},
{"t": "I’m bored. I want {{seg:someone|something}} interesting to talk to."},
{"t": "She’s so popular, {{seg:everybody|everything}} likes her."},
{"t": "I’m a vegetarian and there was {{seg:anything|nothing}} I could eat at the party."},
{"t": "Close your eyes. I’ve got {{seg:anything|something}} for you."},
{"t": "John lives {{seg:anywhere|somewhere}} near York."},
{"t": "{{seg:Somebody|Nobody}} told me you’re getting married. Is it true?"},
{"t": "The security guard didn’t find {{seg:nothing|anything}} unusual in her bag."}]},
{"title": "Articles: complete the sentences with a, an, the, or nothing (—).", "pts": 10, "col": "c4","items":[
{"ex": 1, "t": "My dad’s [an] actor."},
{"t": "Marina is {{A}} youngest student in {{A}} class."},
{"t": "I usually come to {{A}} school by {{A}} bus."},
{"t": "Do you like {{A}} Thai food?"},
{"t": "She comes from {{A}} village in {{A}} south of Italy."},
{"t": "The children have {{A}} breakfast at {{A}} school."},
{"t": "She lives in {{A}} old apartment block."}]},
{"title": "The right words: choose the correct words.", "pts": 12, "col": "c5","items":[
{"ex": 1, "t": "Does she [go] running every day?"},
{"t": "How many hours of homework do you {{seg:make|do}}?"},
{"t": "Does he {{seg:talk|speak}} Spanish?"},
{"t": "He’s the {{seg:highest|tallest}} child in the class."},
{"t": "We’re all crazy {{seg:for|about}} rugby in our family."},
{"t": "Would you like to go {{seg:for|to}} a run?"},
{"t": "What subjects is she good {{seg:with|at}}?"},
{"t": "We had very {{seg:heavy|heavily}} rain all week."},
{"t": "Please be a bit more {{seg:careful|carefully}}."},
{"t": "She’s always at the office. She works too {{seg:hard|hardly}}."},
{"t": "My new Internet connection works really {{seg:faster|fast}}."},
{"t": "Can I have a {{seg:piece|loaf}} of bread and butter?"},
{"t": "Are there any {{seg:packets|cans}} of Coke in the fridge?"}]},
{"title": "Verb phrases: write a phrase from the box with each of the verbs.", "pts": 8, "col": "c6", "box": ["games on my phone", "a lie-in", "~to music~", "for clothes", "to the gym", "other cities", "friends for a drink", "online magazines", "for a meal"],"items":[
{"ex": 1, "t": "listen [to music]"},
{"t": "shop {{V}}"},
{"t": "play {{V}}"},
{"t": "read {{V}}"},
{"t": "go out {{V}}"},
{"t": "meet {{V}}"},
{"t": "visit {{V}}"},
{"t": "have {{V}}"},
{"t": "go {{V}}"}]}
];
var GROUPS=["d","t","id"];var GLAB=["/d/","/t/","/id/"];
var ART=["a","an","the","— (nothing)"];
var VOPTS=["games on my phone", "a lie-in", "for clothes", "to the gym", "other cities", "friends for a drink", "online magazines", "for a meal"];
var TIPS=["Present Continuous for now (I’m preparing), Present Simple with he/she/it adds -s (finishes). Past: had, wasn’t born, didn’t call, didn’t come. going to needs be: My sister’s going to…, We’re going to…", "Question words: How many + plural noun, How much (price), Whose + noun, How often, Why, What. Present Simple questions use do/does; Past Simple questions use did + infinitive.", "Present Continuous (am/is/are + -ing) for actions happening now, this year or future plans (We’re having a barbecue tonight). Present Simple for facts and routines (She comes from Warsaw, He studies…). like is not usually continuous.", "have got is for possession (She hasn’t got a car, Have you got a dog?). Use have (not have got) for actions and with do/does (have a shower, often has breakfast, He doesn’t have…). He’s = He is, not He has.", "Learn the irregular verbs: can → could, tell → told, begin → began, take → took, fall → fell, make → made, become → became, give → gave, think → thought, go → went.", "Past Continuous (was/were + -ing) = an action in progress (I was washing my hair when you phoned). Past Simple = a complete action (She graduated in 2011). Questions: When did you get back?", "some in positive sentences and offers/requests; any in negatives and questions (I don’t want any biscuits, Is there any sugar?).", "much + uncountable nouns (money, time, petrol), many + plural nouns. a few + plural, a little + uncountable. a lot of (not a lot). any in negatives, some in requests (Can I have some salad?).", "some- words in positive sentences and offers, any- words in negatives and questions, no- words with a positive verb (there was nothing). Don’t use two negatives: didn’t find anything.", "the for superlatives and unique things (the youngest, the south). No article with school, bus (by bus), meals and food in general. a/an for one of many: a village, an old apartment block.", "Collocations: do homework, speak a language, tall people, crazy about, go for a run, good at. Adjectives with nouns (heavy rain), adverbs with verbs (works hard, works fast). a piece of bread, a can of Coke.", "Verb phrases: shop for clothes, play games, read magazines, go out for a meal, meet friends for a drink, visit other cities, have a lie-in, go to the gym."];
var TOP_ES=["uso de los tiempos verbales (presente y pasado, going to)", "formación de preguntas (how many, how much, whose, how often, why)", "presente simple vs. presente continuo", "have / have got", "pasado de verbos irregulares", "pasado simple vs. pasado continuo", "some / any", "expresiones de cantidad (much, many, a few, a little, a lot of)", "something, anywhere, nothing, etc.", "artículos (a, an, the, sin artículo)", "vocabulario y colocaciones", "frases verbales (verb phrases)"];
var KK="==QfdJSb5dGIlhGdg8GdisFI6ICMfhzXxEzciACLdJibp1SZpxGIhJyWgojIw81NfFTMzJCIs0lIzVWa0l2YgIXZoR3bisFI6ICMfZzXxEzciACLdJyaulmckBSYgI3bmByck5WZpJnZisFI6ICMfVzXxEzciACLdJCbhVWbgEGIy9mZisFI6ICMfRzXxEzciACLdJycl5Wa6F2Zh1GIl5Was52bisFI6ICMfNzXxEzciACLdJSZu9GawBSetBibvBycl1WYnJyWgojIw8lMfFTMzJCIs0lIzVGa09GbjBicvZmIbBiOiAzXx8VMxMnIgwSXiMnbhNmIbBiOiAzXyEzXwEzciACLdJSZjVWawJyWgojIw8VMx8FMxMnIgwSXiQ3chZmIbBiOiAzXwEzXwEzciACLdJCZyFGaisFI6ICMflzXwEzciACLdJCb1ZWZyF2YisFI6ICMfhzXwEzciACLdJSe2FWZoJyWgojIw81NfBTMzJCIs0lI0FmIbBiOiAzX28FMxMnIgwSXiI3bmJyWgojIw8VNfBTMzJCIs0lI0V3biFmIbBiOiAzX08FMxMnIgwSXiQ3clxGbhRnIbBiOiAzXz8FMxMnIgwSXisWYlB3cisFI6ICMfJzXwEzciACLdJybkJyWgojIw8VMfBTMzJCIs0lIuFmIbBiOiAzX28VOzJCIs0lItIyWgojIx8VNflzciACLdJSLisFI6ICMfVzX5MnIgwSXiUGa0JyWgojIx8FNflzciACLdJSYisFI6ICMfRzX5MnIgwSXi0iIbBiOiAzXz8VOzJCIs0lItIyWgojIx8lMflzciACLdJSLisFI6ICMfJzX5MnIgwSXiUGa0JyWgojIx8VMflzciACLdJSZoRnIbBiOiAzXx8VOzJCIs0lIn5WaoRXeuFmIbBiOiAzX48FOzJCIs0lI5R2biVWbvNlIbBiOiAzX38FOzJCIs0lIlJXZodXZt92cisFI6ICMfZzX4MnIgwSXicmbphGdl12bzJyWgojIw8VNfhzciACLdJyZulGa09mbisFI6ICMfRzX4MnIgwSXikHZvJWeyVmdlJyWgojIw81MfhzciACLdJSZu9WZt92cisFI6ICMfJzX4MnIgwSXiUmclh2d55WYisFI6ICMfFzX4MnIgwSfd1XXiEGI5xmbvJyWgojIyJCIsIDI6Iydis3WgojI0xWYiACLdJSZsRHdpxGIhJyWgojIyJCIsU2csFmZgojIsVGZiACLzAiOicnI7BiOiAzX481NzJCIs0XXbBiOiQHbhJCIs0lIl12bzJyWgojIyJCIsU2csFmZgojIsVGZiACLzAiOicnI7BiOiAzX381NzJCIs0XXbBiOiQHbhJCIs0lI55WYisFI6IiciACLlNHbhZGI6ICblRmIgwiNgojI3JyegojIw8lNfdzciACL911WgojI0xWYiACLdJCajVXbisFI6IiciACLlNHbhZGI6ICblRmIgwyMgojI3JyegojIw8VNfdzciACL91VfdJyc0NXayV3b0BiZvJyWgojIyJCIscDI6IydisHIs0XXiY2bgQ3bsBSYisFI6IiciACL1AiOicnI7tFI6ICdsFmIgwSXiY2bgQ3bsJyWgojIyJCIsU2csFmZgojIsVGZiACL2AiOicnI7BiOiAzX081NzJCIs0XXbBiOiQHbhJCIs0lIoNWdtJyWgojIyJCIsU2csFmZgojIsVGZiACLzAiOicnI7BiOiAzXz81NzJCIs0XX91lI3VmZgEmIbBiOiInIgwyMgojI3JyebBiOiQHbhJCIs0lI3VmZgEmIgwiI3VmZisFI6IiciACLlNHbhZGI6ICblRmIgwCNgojI3JyegojIw8lMfdzciACL911WgojI0xWYiACLdJCajVXbisFI6IiciACLlNHbhZGI6ICblRmIgwSMgojI3JyegojIw8VMfdzciACLdJSZt92cisFI6ICMfVzX2MnIgwSXiUWbvNnIbBiOiEzX08lNzJCIs0lI55WYisFI6ICMfRzX2MnIgwSXiUWbvNnIbBiOiAzXz8lNzJCIs0lI55WYisFI6ISMfJzX2MnIgwSXiknbhJyWgojIw8lMfZzciACLdJSeuFmIbBiOiEzXx8lNzJCIs0lIl12bzJyWgojIw8VMfZzciACLdJyZulGclVGbzBychdnIbBiOiAzX48VNzJCIs0lIn5WarJ3b3BychdnIbBiOiAzX38VNzJCIs0lI092Zy9mZisFI6ICMfZzX1MnIgwSXiQ3bnJyWgojIw8VNfVzciACLdJyZulGazF2dgMXY3JyWgojIw8FNfVzciACLdJCZlRXY1RWYydmIbBiOiAzXz8VNzJCIs0lI0V2ZisFI6ISMfJzX1MnIgwSXiQWakJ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";
return {UNIT:UNIT,TESTNAME:TESTNAME,SECS:SECS,GROUPS:GROUPS,GLAB:GLAB,ART:ART,VOPTS:VOPTS,TIPS:TIPS,TOP_ES:TOP_ES,KK:KK};
})();
