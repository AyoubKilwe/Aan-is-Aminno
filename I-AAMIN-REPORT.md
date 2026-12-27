# i-aamin | Warbixinta MVP-ga ArdayKaab AI Agent Week 1

**Mashruuca** Aan Is Aamino · **Wakiilka AI** i-aamin · **Taariikh** 27 Diseembar 2026

## 1. Fikradda aad qof kale ugu sharxi karto

Hagbaddu lacag way ururin kartaa. Marka la gaaro maalgelinta, xubnuhu waxay u baahan yihiin inay isku raacaan inta ay gelin karaan, ganacsiga ay marka hore booqanayaan iyo waxa ay milkiilaha weydiinayaan. i-aamin wuxuu xogta kala firirsan u beddelaa qorshe ay xubnuhu ka wada hadli karaan. Qorshuhu wuxuu tusayaa sababta ganacsi loo soo xulay, waxa keeni kara in saadaashu is beddesho iyo caddeynta weli maqan.

**Waxa aan rabno inaan ku cabbirno guusha** waa in guddoomiyuhu kulanka ka baxo isagoo sharxi kara inta kayd ahaan u haraysa, cidda loo tagayo iyo waxa la hubinayo. Weli isticmaaleyaal dhab ah kuma aynaan cabbirin arrintan.

## 2. Sida loo isticmaalo

1. Fur [demo-ga gudaha](http://localhost:4188/#/app), dooro doorka hagbadda, kadib taabo **i-aamin**. Qorsheeyuhu wuxuu u muuqdaa hagbadda. Milkiiluhu wuxuu isticmaali karaa wada sheekaysiga.
2. Geli miisaaniyadda doolarka, muddada bilaha ah iyo degmada. Dooro haddii aad rabto in saddexda hubinba la dhammaystiray.
3. Taabo **Ii diyaari qorshe**. Waxaad arkaysaa hawlaha dhammaaday iyo habka la isticmaalay. Tallaabooyinka gudaha si degdeg ah ayay u dhammaan karaan.
4. Eeg wadarta, kaydka iyo lacagta ka hartay. Fur **Kuwa laga reebay** si aad u aragto sababta koowaad ee ganacsi kasta loo reebay.
5. Taabo **Ku kaydi qalabkan** ka hor intaadan bogga ka bixin. Hal qorshe ayaa kooxdiiba browser-kan loogu kaydin karaa. Qorshaha kaydsan waa sawirka xogtii waqtigaas. Dib u orod marka xogtu is beddesho.
6. Taabo **Eeg ganacsiga**. Kooxdu ha samayso hubinta dhabta ah. Waxaad dib ugu noqon kartaa i-aamin oo aad mar kale xisaabin kartaa. Qaybta heshiisyada ee app-ka ayaa weli ah hawl gaar ah oo dadku bilaabaan.

Qorshaha waxaa laga bilaabaa foomka. Su’aal qoraal ah oo chat-ka loo diro waxay martaa /api/ai oo talo bixisa. Si toos ah uma bilaabeyso qorshaha.

## 3. Halkee ayuu agent-ku shaqada ka galayaa?

React wuxuu hadafka u diraa POST /api/agent. Express wuxuu ka soo qaataa kaydka, heshiisyada iyo ganacsiyada nuqulka MongoDB ee server-ka ku jira. App-ku wuxuu cusboonaysiiyaa nuqulkan marka wax lagu kaydiyo iyo shantii daqiiqoba mar. Kadib server-ku wuxuu Gemini u bandhigaa afar hawlood oo keliya.

| Hawsha | Waxa ay qabato |
|---|---|
| funds | Xisaabi kaydka, maalgelintii hore iyo xadka la isticmaali karo |
| compare | Kala saar ganacsiyada, xisaabi dhibcaha iyo labada saadaal, diyaari liiska |
| review | Soo ururi hubinta ka dhiman ganacsiyada la doortay |
| finish | Hubi in qorshuhu diyaar yahay iyo in wixii caddeyn ka maqnaa la soo ururiyey |

Gemini wuxuu codsadaa hawl. Server-ku wuu fuliyaa, wuxuuna natiijada ku celiyaa Gemini si uu tallaabada xigta u doorto. Tusaale ahaan, haddii loo baahan yahay in damiin lala hadlo, finish ma aqbalo dhammeystirka ilaa review la fuliyo. Wareeggu wuxuu leeyahay ugu badnaan shan codsi oo model-ka ah. Hawl aan liiska ku jirin lama fuliyo.

**Awoodda agent-ka waa xaddidan tahay.** Gemini wuxuu maamulaa tallaabooyinka. Xeerarka koodhka ayaa go’aamiya tirooyinka iyo sida loo kala hormarinayo ganacsiyada. Qorsheeyuhu Gemini uma diro magacyada milkiilayaasha ama ganacsiyada. Wuxuu la wadaagaa xuduudaha codsiga, xog maaliyadeed oo la isku geeyey iyo noocyada hubinta maqan. Chat-kii hore wuxuu leeyahay hab xog-wadaag u gaar ah oo ay ku jiraan faahfaahinta ganacsiyada.

Haddii furuhu maqan yahay, adeeggu jawaabi waayo ama wareeggu dhammaystirmi waayo, server-ku isla hawlaha ayuu si go’an u fuliyaa. Waxaa markaas muuqda **Xisaab gudaha ah**. Tani waxay u baahan tahay server-ka iyo MongoDB. Calaamadda Gemini AI waxay soo baxdaa marka model-ku dhammeeyo wareegga.

## 4. Xisaabta iyo go’aamada naqshadda

- Lacagta la heli karo = 80% kaydka oo doolarka ugu dhow loo soo koobay, laga jaray wadarta heshiisyada kooxda. Xadka qorshuhu waa inta ka yar lacagtaas iyo codsiga.
- Dhibcaha mulkiiluhu saamayn karo waa 85. Muddada ganacsigu jiray 20, diiwaan 15, damiin 10, tartan 10, alaab aan si fudud u xumaan 10, muddada soo kabashada 20. Booqashada, eegista buugga iyo la hadalka damiinku midkiiba waa 5.
- Waxaan u doortay MVP-ga ugu yaraan 70/100, oo waafaqsan heerka cagaaran ee app-ka. Dhibcuhu ma cabbiraan boqolkiiba suurtagalnimada guusha. Xitaa 85 waa la heli karaa iyada oo kooxdu aanay booqan.
- Qorshuhu wuxuu qaataa oo keliya ganacsiyada leh calaamadda halal. Xogtan milkiilaha ayaa bixiyey. Baaritaan madax-bannaan oo shareeco ama shahaado xalaalnimo ma jiro.
- Ganacsi hore loo maalgeliyey xitaa qayb ahaan waa laga reebayaa ilaa la qeexo sida faa’iidada loogu qaybinayo kooxo badan. Qorshuhu wuxuu daboolaa codsiga oo dhan.
- Saamiga faa’iidada waxaa lagu qiyaasaa 40%. Bilaha = lacagta la gelinayo oo loo qaybiyey saamiga faa’iidada bishii, jajabkana kor ayaa loo soo koobaa. Tijaabada labaad faa’iidada ayaa lagu dhuftaa 0.70. Iibka iyo kharashka gooni looma hayo, sidaas darteed hoos u dhaca iibka si gaar ah looma xisaabin.
- Ganacsiyada muddadaas dhaafa waa laga reebaa. Kuwa haray waxaa lagu kala hormariyaa dhibcaha, kadib muddada xaaladda adag, kadib lacagta yar. Mid kasta oo lacagta hartay ku filan tahay ayaa la qaataa. Habkani mar walba ma helo isku darka ugu badan, mana qasbayo in lacagta oo dhan la isticmaalo.
- Kooxdu ayaa ansixinaysa tallaabada dambe. Agent-ku ma saxayo calaamadaha booqashada, ma abuurayo heshiis, lacagna ma wareejiyo. Kaydinta qorshuhu waa kaydinta qabyo keliya.

## 5. Demo laba daqiiqo ah

**0–20 ilbiriqsi.** “Toban haween ah ayaa urursaday $5,000. Maanta waxay rabaan inay ogaadaan ganacsiga ay marka hore booqanayaan iyo sababta.”

**20–50 ilbiriqsi.** Dooro $3,000, 18 bilood, dhammaan degmooyinka. Ka tag sanduuqa hubinta isagoo bannaan. Bilow qorshaha. Sharax in $1,000 loo reebay badbaado, $4,000 la heli karo.

**50–80 ilbiriqsi.** Tijaabadii API-ga ee xogta demo-ga waxay soo xushay Nasra Tailoring. Codsigu waa $1,500, dhibcuhu waa 95. $450 × 40% = $180 bishii. $1,500 ÷ $180 waxay u baahan tahay 9 bilood oo buuxa. Marka faa’iidada 30% hoos u dhacdo, saamigu waa $126, muddadu waa 12 bilood. Lacagta la heli karo qorshaha ka dib waa $2,500, oo ka baxsan kaydka badbaadada.

**80–100 ilbiriqsi.** “Maxaa $1,500 oo keliya loo doortay?” Fur liiska laga reebay. Ubax Cosmetics waxay u baahan tahay $2,000 halka miisaaniyadda codsiga ay ka hartay $1,500. Nasra waxaa weli ka dhiman la hadalka damiinka.

**100–120 ilbiriqsi.** Daar kuwa si buuxda loo hubiyey oo keliya. Xogta demo-ga asalka ah ma soo saarayso ganacsi ku habboon, sababtoo ah Hiran oo hubintiisu dhammaatay hore ayaa qayb loo maalgeliyey. Tani waxay muujinaysaa in nidaamku ka jawaabi karo “wali ma jiro mid ku habboon”. Haddii aad hore u beddeshay xogta, natiijadu way is beddeli kartaa.

## 6. Su’aalaha garsoorayaasha

**Maxaa AI-ga loo baahan yahay haddii koodhku xisaabin karo?** Xisaabta koodhka ayaa lagu celin karaa lana baari karaa. Gemini wuxuu isku xiraa hawlaha oo ka jawaabaa natiijooyinkooda. MVP-gan foomkiisu kooban yahay, isla qorshaha waxaa sidoo kale soo saari kara xeerar go’an. Horumarka ugu qiimaha badan waa in agent-ku hadaf hadal dabiici ah ka fahmo, su’aal ka weydiiyo wixii maqan, kadibna kooxda u tuso shuruudaha uu fahmay.

**Maxaa ka hortagaya in AI-gu lacag bixiyo?** Liiska hawlaha agent-ka kuma jiraan wax diiwaangeliya heshiis ama lacag bixin. API-yada kale ee demo-gu weli waxay u baahan yihiin aqoonsi iyo kala xadidid awoodaha ka hor adeegsiga dhabta ah.

**Ma ballanqaad baa 12 bilood?** Waa qiyaas ku salaysan faa’iido joogto ah iyo saami la qaatay. Khasaaro wuu dhici karaa. Isugeynta faa’iidada oo gaarta qiimaha maalgelinta iyo soo celinta raasamaalku waa laba arrimood oo kala duwan.

## 7. Sida loo orodsiiyo iyo waxa la xaqiijiyey

Node 22 iyo MongoDB gudaha ah ayaa loo adeegsaday tijaabada. Xirmooyinka iyo build-ka waa la diyaariyey. Si aad mar dambe u bilowdo demo-ga ku qor PowerShell gudaha galka mashruuca adigoo adeegsanaya port bannaan.

~~~powershell
$env:MONGODB_URI='mongodb://127.0.0.1:27017/ia_demo_1227'
$env:API_PORT=4188
npm.cmd start
~~~

Xogta demo-ga waa la geliyey. Kombiyuutar cusub ku orod npm.cmd ci iyo npm.cmd run build, deji labada doorsoome ee kore, kadib npm.cmd run seed hal mar kahor start. Seed wuxuu beddelaa diiwaannada demo-ga, sidaas darteed u isticmaal database tijaabo gaar ah.

Si aad Gemini dhab ah u tijaabiso, geli GEMINI_API_KEY gudaha .env ee galka mashruuca, dib u bilow server-ka, samee qorshe oo hubi in calaamadda Gemini AI muuqato. Furaha ha gelin React, Git ama bandhigga. Haddii lagu tuso xisaab gudaha ah, ha ku tilmaamin demo Gemini toos ah.

| Tijaabo | Natiijo |
|---|---|
| npm.cmd run build | Gudubtay |
| node server/agent.test.js | 6 tijaabo, xog gelin, kayd, saadaal, shaandhayn, wareeg Gemini la matalay iyo cilad model |
| POST /api/agent iyo MongoDB | 200 iyo 8 ganacsi, saddex dhacdo iyo qorshe |
| Codsi madhan | 400 |
| Gemini dhab ah | gemini-3.1-flash-lite ayaa ka jawaabay su’aasha kaydka Af-Soomaali ($1,000). Qorsheeyuhu wuxuu fuliyey funds, compare iyo review, wuxuuna soo celiyey ai=true iyo qorshe $1,500 ah. Labada API waxay soo celiyeen HTTP 200. |
| Browser iyo telefoon | Muuqaalka iyo socodka gujinta gacanta weli lama xaqiijin |

## 8. Khariidadda koodhka iyo tallaabada xigta

- server/agent.js wuxuu leeyahay xeerarka, isbarbardhigga iyo wareegga Gemini. server/agent.test.js waa tijaabooyinka.
- server/index.js wuxuu isku xiraa xogta iyo API-ga. Jawaabta waxaa loo soo diraa sadar JSON ah mar kasta oo hawl dhammaato.
- src/pages/Planner.jsx iyo planner.css waxay soo bandhigaan foomka, tallaabooyinka, qorshaha iyo kaydinta.
- src/App.jsx iyo src/pages/Advisor.jsx waxay xiraan doorka hagbadda iyo bogga i-aamin. i18n.js, AIWidget.jsx, gemini.js iyo advisorPrompt.js waxay maareeyaan magaca iyo luqadda.
- src/lib/trustScore.js waa xisaabtii hore ee dib loo isticmaalay.

**Ka hor adeegsiga lacag dhab ah** waxaa mudnaan leh aqoonsiga xubnaha, kala saarista kooxaha, oggolaansho la diiwaangeliyo, ilaalinta xogta, xakamaynta codsiyada AI, ka hortagga laba heshiis oo isku mar miisaaniyadda dhaafa iyo dib-u-eegis maaliyadeed iyo shareeco. Xogta bandhiggu waa tusaale.

## 9. Pitch kooban oo English ah

“Our savings group has $5,000. Which business should we visit first, and what should we check? i-aamin helps the group answer those questions in Somali or English. It protects a reserve in the plan, compares local listings, tests a 30% drop in profit and identifies missing evidence. In our demo, even a business scoring 95 out of 100 still needs a guarantor check. The group can inspect the numbers, save a draft and decide what to do next.”
