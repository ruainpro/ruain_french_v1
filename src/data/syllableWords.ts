// More example words for every box of the consonant + vowel chart (SYLLABLES).   # consonant:vowel, then  fr=en=np ; …   [ ] = the syllable
import type { Row } from './levels/types'

const LIST = `
# b:a
[ba]s=the bottom=तल ; [ba]gue=ring=औँठी ; [ba]lle=small ball=सानो बल ; [ba]teau=boat=डुङ्गा ; [ba]llon=ball=बल ; [ba]gage=luggage=झोला ; [ba]leine=whale=ह्वेल ; [ba]taille=battle=लडाइँ ; [ba]guette=French bread=लामो पाउरोटी
# b:é
[bé]quille=crutch=बैसाखी ; tom[ber]=to fall=लड्नु ; [bé]ton=concrete=कङ्क्रिट ; li[bé]rer=to free=मुक्त गर्नु
# b:è
[bei]ge=beige=खैरो-सेतो रङ ; [be]lle=beautiful (feminine)=सुन्दर ; [be]rnache=Canada goose=क्यानडा हाँस ; dia[bè]te=diabetes=मधुमेह ; pu[be]lle=dustbin=फोहोर फाल्ने भाँडो ; li[be]rté=freedom, liberty=स्वतन्त्रता ; alpha[be]t=alphabet=वर्णमाला
# b:e
[be]lette=weasel=मलसाँप्रो ; [be]daine=belly=भुँडी
# b:i
[bi]bliothèque=library=पुस्तकालय ; ha[bi]ter=to live=बस्नु ; ca[bi]net=doctor's office=क्लिनिक ; ro[bi]net=tap=धारा ; ha[bi]tude=habit=बानी ; [bi]lingue=bilingual=द्विभाषी ; [bi]scuit=biscuit=बिस्कुट
# b:o
[beau]té=beauty=सुन्दरता ; [beau]coup=a lot=धेरै ; [bo]nne=good (feminine)=राम्री ; sym[bo]le=symbol=प्रतीक
# b:u
[bu]reau=office, desk=कार्यालय, डेस्क ; [bu]ffet=buffet=बुफे ; [bu]reaux=the offices=कार्यालयहरू ; auto[bu]s=bus=बस ; am[bu]lance=the ambulance=एम्बुलेन्स
# b:ou
[bou]quet=bouquet=फूलको गुच्छा ; [bou]tique=shop=पसल ; [bou]rgeon=bud=कोपिला ; [bou]teille=bottle=बोतल ; [bou]langerie=the bakery=बेकरी ; cari[bou]=caribou (on the 25¢ coin)=क्यारिबु
# b:eu
[bœu]f=beef=गोरुको मासु ; [beu]rrer=to butter=माखन लगाउनु
# b:oi
[boi]s=wood=काठ ; [boî]te=the box=बट्टा ; [boi]sson=drink=पेय पदार्थ
# b:an
[ban]c=bench=बेन्च ; [ban]lieue=suburb=सहर वरिपरिको बस्ती ; [ban]de=strip, group=पट्टी, समूह ; ru[ban]=ribbon=रिबन
# b:on
[bon]=good=राम्रो ; [bon]bon=sweet=मिठाई ; jam[bon]=the ham=ह्याम ; char[bon]=coal=कोइला ; [bom]be=bomb=बम
# b:in
bam[bin]=small child=सानो बच्चा
# c:a
[ca]noë=canoe=डुङ्गा ; [ca]nne=cane=लौरो ; [ca]rte=card, map=कार्ड, नक्सा ; [ca]det=younger=कान्छो ; [ca]deau=gift=उपहार ; [ca]hier=notebook=कापी ; [ca]mion=the truck=ट्रक ; [ca]nard=duck=हाँस ; [ca]stor=beaver=बीभर
# c:é
prati[quer]=to practise=अभ्यास गर्नु ; expli[quer]=to explain=बुझाउनु ; mar[qué]=marked=चिन्ह लगाएको ; man[quer]=to miss=छुटाउनु ; atta[quer]=to attack=आक्रमण गर्नु ; cho[qué]=shocked=स्तब्ध
# c:è
[que]l=which=कुन ; [que]lle=which (feminine)=कुन ; pa[que]t=parcel=पोको ; bou[que]t=bouquet=फूलको गुच्छा ; [cai]sse=checkout=पैसा तिर्ने काउन्टर ; tic[ke]t=ticket=टिकट ; en[quê]te=the inquiry (inquest)=छानबिन
# c:e
[que]relle=quarrel=झगडा ; [que]nelle=dumpling=पिठोको डल्लो
# c:i
[qui]tter=to leave=छोड्नु ; é[qui]pe=team=टोली ; [ki]lo=the kilo=किलो ; [ki]lomètre=the kilometre=किलोमिटर ; s[ki]=skiing=स्की
# c:o
[co]q=rooster=भाले ; [co]ca=cola=कोक ; [co]mme=like, as=जस्तै ; [co]rps=body=शरीर ; [co]mmun=common=साझा ; [co]pain=friend=साथी ; [co]chon=pig=सुँगुर ; [co]mment=how=कसरी ; [co]llègue=colleague=सहकर्मी
# c:u
[cu]rieux=curious=जिज्ञासु ; [cu]rieuse=curious (woman)=जिज्ञासु (महिला) ; au[cu]ne=none (feminine)=कुनै पनि छैन (स्त्रीलिङ्ग) ; cha[cu]ne=each one (feminine)=हरेक (स्त्रीलिङ्ग) ; é[cu]reuil=squirrel=लोखर्के ; do[cu]ment=document=कागजात ; sé[cu]rité=safety, security=सुरक्षा
# c:ou
[cou]=neck=घाँटी ; [cou]rs=class=कक्षा ; [cou]sin=cousin=दाजुभाइ नाताको ; [cou]leur=colour=रङ ; [cou]sine=cousin (woman)=दिदी, बहिनी (काका-मामाकी) ; [cou]loir=corridor=करिडोर ; [cou]rriel=email (Canada)=इमेल ; é[cou]ter=to listen=सुन्नु ; é[cou]tez=listen!=सुन्नुहोस्
# c:eu
[queu]e=tail, queue=पुच्छर, लाइन ; vain[queu]r=winner=विजेता ; li[queu]r=liqueur=मीठो रक्सी ; mo[queu]r=mocking=खिल्ली उडाउने
# c:oi
pour[quoi]=why=किन ; [coi]ffeur=hairdresser=कपाल काट्ने ; [coi]ffeuse=hairdresser (woman)=महिला केशसज्जाकार ; [coi]ffer=to do someone's hair=कपाल मिलाउनु
# c:an
cin[quan]te=fifty=पचास ; [cam]pagne=countryside=गाउँ ; va[can]ces=holidays=बिदा ; [can]didat=candidate=उम्मेदवार ; [can]cer=cancer=क्यान्सर ; [quan]tité=quantity=परिमाण
# c:on
[con]gé=leave / day off=बिदा ; [con]seil=advice=सल्लाह ; [con]trôle=the check, the test=जाँच ; [con]tente=happy (feminine)=खुसी ; [con]duire=to drive=गाडी चलाउनु ; [con]scient=aware=सचेत ; [con]fusion=confusion=अलमल ; [con]science=conscience, awareness=चेतना ; [con]clusion=conclusion=निष्कर्ष
# c:in
re[quin]=shark=सार्क ; co[quin]=naughty=चकचके ; ta[quin]=teasing=जिस्किने ; bou[quin]=book (informal)=किताब (बोलचाल) ; manne[quin]=model, dummy=मोडेल, पुतला
# d:a
agen[da]=the diary, planner=डायरी ; [da]me=lady=महिला ; sol[da]t=soldier=सिपाही ; [da]tte=date (fruit)=खजुर
# d:é
[dé]çu=disappointed=निराश ; [dé]jà=already=पहिल्यै ; [dé]funt=late, deceased=स्वर्गीय ; [dé]tail=detail=विवरण ; [dé]part=the departure=प्रस्थान ; [dé]cembre=December=डिसेम्बर ; [dé]cision=decision=निर्णय ; [dé]licieux=delicious=स्वादिष्ट ; [dé]panneur=corner store (Québec)=सानो पसल
# d:è
[de]rnier=last=अन्तिम ; [de]rnière=last (feminine)=अन्तिम ; ca[de]t=younger=कान्छो ; mo[dè]le=the model=नमुना
# d:e
[de]puis=since=देखि ; [de]voir=must, homework=पर्नु, गृहकार्य ; [de]mande=application / request=आवेदन / निवेदन ; [de]mander=to ask=सोध्नु ; ma[de]leine=madeleine (small cake)=सानो केक ; rapi[de]ment=quickly=छिटो ; ma[de]moiselle=miss=सुश्री
# d:i
[di]re=to say=भन्नु ; [di]plôme=the diploma=प्रमाणपत्र ; [di]vorcé=divorced=सम्बन्धविच्छेद भएको ; [di]manche=Sunday=आइतबार ; [di]vision=division=भाग ; [di]fficile=difficult=गाह्रो ; [di]recteur=director=निर्देशक ; [di]rection=the direction=दिशा ; [di]scipline=discipline=अनुशासन
# d:o
[do]nner=to give=दिनु ; [do]rmir=to sleep=सुत्नु ; [do]cteur=doctor=डाक्टर ; [do]cument=document=कागजात ; [do]micile=the home address=घर, निवास ; a[do]lescent=teenager=किशोर ; or[do]nnance=prescription=डाक्टरको पुर्जा ; [dau]phin=dolphin=डल्फिन ; ca[deau]=gift=उपहार
# d:u
[du]rée=length of time=अवधि ; é[du]cation=education=शिक्षा ; ré[du]ction=discount=छुट ; ven[du]=sold=बिक्री भएको ; per[du]=lost=हराएको ; atten[du]=expected=पर्खिएको
# d:ou
[dou]ze=twelve=बाह्र ; [dou]ce=sweet, soft=नरम, मीठो ; [dou]che=shower=स्नान ; [dou]cement=gently, slowly=बिस्तारै
# d:eu
[deu]xième=second=दोस्रो ; ven[deu]r=salesman=बिक्रेता ; ven[deu]se=saleswoman=बिक्रेता महिला ; o[deu]r=smell=गन्ध ; gran[deu]r=size=आकार ; ar[deu]r=enthusiasm=जोस
# d:oi
je [doi]s=I must=मैले गर्नुपर्छ ; ils [doi]vent=they must=उनीहरूले गर्नुपर्छ
# d:an
[dan]gereux=dangerous=खतरनाक ; [dan]gereuse=dangerous (feminine)=खतरनाक (स्त्री.) ; cepen[dan]t=however=यद्यपि / तर पनि ; [den]t=tooth=दाँत ; i[den]tité=identity=पहिचान ; coïnci[den]ce=the coincidence=संयोग
# d:on
par[don]=sorry, excuse me=माफ गर्नुहोस् ; [don]=gift, donation=दान ; bi[don]=can (container)=जर्किन ; cor[don]=cord=डोरी ; aban[don]=giving up=त्याग
# d:in
[din]de=turkey=टर्की ; [daim]=deer=मृग ; [din]don=turkey=टर्की ; bou[din]=blood sausage=रगतको ससेज ; sou[dain]=suddenly=अचानक
# f:a
[fa]çon=way, manner=तरिका ; [fa]çade=front of a building=घरको अगाडिको भाग ; [fa]rine=the flour=पिठो ; [fa]tigué=tired=थकित ; [fa]mille=family=परिवार ; [fa]cteur=postman=हुलाकी ; [fa]cture=bill / invoice=बिल ; [fa]scinant=fascinating=मोहक ; [fa]cilement=easily=सजिलै
# f:é
[fé]e=fairy=परी ; ca[fé]=coffee=कफी ; pré[fé]rer=to prefer=बढी मन पराउनु ; chauf[fer]=to heat=तताउनु ; agra[fer]=to staple=स्टेपल गर्नु
# f:è
[fai]re=to do, to make=गर्नु ; [fe]rmer=to close=बन्द गर्नु ; buf[fe]t=buffet=बुफे ; [fê]ter=to celebrate=मनाउनु ; par[fai]t=perfect=उत्तम ; ef[fe]t=effect=असर
# f:e
or[phe]lin=orphan=टुहुरो ; [fe]melle=female=पोथी ; [fe]nouil=fennel=सौँफको बोट
# f:i
[fi]ls=the son (say the s)=छोरा (s बोलिन्छ) ; [fi]gue=fig=अञ्जीर ; [fi]let=fillet, net=जाली, मासुको टुक्रा ; [fi]nir=to finish=सक्नु ; [fi]nissez=finish!=सक्नुहोस् ; wi[fi]=the wifi=वाइफाइ ; in[fi]rmier=nurse=नर्स ; dif[fi]cile=difficult=गाह्रो ; magni[fi]que=wonderful=भव्य
# f:o
sym[pho]nie=symphony=सिम्फोनी ; télé[pho]ne=telephone=फोन ; [fau]x=false=गलत ; [fau]te=mistake=गल्ती ; [fo]rêt=the forest=जंगल ; [fo]rum=the forum=मञ्च ; [fau]teuil=armchair=आरामकुर्सी ; [fo]rmation=training=तालिम ; [fo]rmulaire=form=फारम
# f:u
[fu]mée=smoke=धुवाँ ; [fu]mer=to smoke=चुरोट पिउनु ; con[fu]sion=confusion=अलमल ; [fu]sée=rocket=रकेट ; re[fu]s=refusal=अस्वीकार ; [fu]rieux=furious=रिसाएको
# f:ou
[fou]rmi=ant=कमिला ; [fou]rchette=fork=काँटा ; [fou]=crazy=पागल ; [fou]le=crowd=भीड ; [fou]lard=scarf=गलबन्दी
# f:eu
coif[feu]r=hairdresser=कपाल काट्ने ; chauf[feu]r=driver=चालक ; coif[feu]se=hairdresser (woman)=महिला केशसज्जाकार
# f:oi
[foi]re=fair, market=मेला ; [foi]=faith=विश्वास ; par[foi]s=sometimes=कहिलेकाहीँ ; autre[foi]s=in the past=पहिले पहिले
# f:an
[fan]tastique=fantastic=अद्भुत ; élé[phan]t=elephant=हात्ती ; [fan]tôme=ghost=भूत ; en[fan]ce=childhood=बाल्यकाल ; [fen]te=slit=चिरा
# f:on
pro[fon]d=deep=गहिरो ; [fon]dre=to melt=पग्लनु ; [fon]taine=fountain=फोहोरा ; [fon]ction=function, job=काम, पद
# f:in
[fin]=the end=अन्त्य ; en[fin]=finally=अन्तमा ; dau[phin]=dolphin=डल्फिन
# g:a
[ga]z=gas=ग्यास ; [ga]rçon=boy=केटा ; [ga]gner=to win, to earn=जित्नु, कमाउनु ; [ga]rage=garage=ग्यारेज ; [ga]rdien=guard=पाले ; ba[ga]ge=luggage=झोला ; ma[ga]sin=shop=पसल ; re[ga]rder=to look at, to watch=हेर्नु ; ci[ga]rette=cigarette=चुरोट
# g:é
[gué]rir=to heal=निको हुनु ; fati[gué]=tired=थकित ; navi[guer]=to browse, to sail=ब्राउज गर्नु, जलयात्रा गर्नु ; bla[guer]=to joke=ठट्टा गर्नु ; fati[guer]=to tire=थकाउनु
# g:è
ba[gue]tte=French bread=लामो पाउरोटी ; [guê]pe=wasp=बारुलो ; mu[gue]t=lily of the valley=सेतो सानो फूल ; [gai]=cheerful=रमाइलो
# g:i
[gui]de=guide=मार्गदर्शक ; [gui]chet=counter=काउन्टर ; nari[gui]lé=water pipe=हुक्का ; [gui]don=handlebar=साइकलको ह्यान्डल ; [gui]rlande=garland=माला
# g:o
[go]mme=eraser=मेटाउने रबर ; [go]rge=throat=घाँटी ; escar[go]t=snail=शंखेकीरा ; [go]mmer=to rub out=मेट्नु
# g:u
ai[gu]=sharp, acute=तिखो ; fi[gu]re=face=अनुहार ; ré[gu]lier=regular=नियमित ; ar[gu]ment=argument=तर्क
# g:ou
yo[gou]rt=the yogurt (Québec)=दही ; [goû]ter=to taste=चाख्नु ; [gou]tte=drop=थोपा ; é[gou]t=sewer=ढल ; ra[goû]t=stew=झोलदार तरकारी ; dé[goû]t=disgust=घृणा
# g:eu
ri[gueu]r=strictness=कडाइ ; vi[gueu]r=energy=शक्ति ; bla[gueu]r=joker=ठट्यौले
# g:oi
an[goi]ssé=anxious=चिन्तित
# g:an
élé[gan]t=elegant=सुरुचिपूर्ण ; oura[gan]=hurricane=ठूलो आँधी ; fati[gan]t=tiring=थकाउने ; arro[gan]t=arrogant=घमण्डी
# g:on
wa[gon]=the train car=रेलको डिब्बा ; [gon]fler=to inflate=हावा भर्नु ; jar[gon]=jargon=विशेष बोली ; four[gon]=van=भ्यान
# g:in
san[guin]=of the blood=रगतको ; re[gain]=renewal=फेरि बढ्नु
# j:a
py[ja]ma=the pyjamas=पाइजामा ; dé[jà]=already=पहिल्यै ; oran[gea]de=orange drink=सुन्तलाको सर्बत
# j:é
[gé]néral=general=सामान्य ; [gé]néreux=generous (man)=उदार ; [gé]néraux=general (plural)=सामान्य (बहु.) ; [gé]néreuse=generous (woman)=उदार (महिला) ; [gé]ographie=geography=भूगोल ; con[gé]=leave / day off=बिदा ; in[gé]nieur=the engineer=इन्जिनियर ; man[ger]=to eat=खानु ; étran[ger]=foreigner, foreign=विदेशी
# j:è
ob[je]t=object=वस्तु ; su[je]t=subject=विषय ; étran[gè]re=foreign (feminine)=विदेशी ; [ge]ste=gesture=इशारा ; [ge]rme=germ=कीटाणु
# j:e
[ge]nou=knee=घुँडा ; lo[ge]ment=housing=बासस्थान ; dan[ge]reux=dangerous=खतरनाक ; dan[ge]reuse=dangerous (feminine)=खतरनाक (स्त्री.) ; chan[ge]ment=change=परिवर्तन
# j:i
[gi]let=vest=इस्टकोट ; [gi]rafe=giraffe=जिराफ ; lo[gi]que=logical=तार्किक ; [gî]te=lodge=बस्ने घर ; ma[gi]e=magic=जादु ; bou[gi]e=candle=मैनबत्ती
# j:o
[geô]le=jail (old word)=जेल ; rou[geo]le=measles=दादुरा ; [jo]li=pretty=राम्रो ; ma[jo]r=major=मेजर ; [jo]gging=jogging=जगिङ
# j:u
[ju]s=juice=जुस ; [ju]ge=judge=न्यायाधीश ; [ju]stice=justice=न्याय ; [ju]ste=fair, right=ठिक ; in[ju]re=insult=गाली ; [ju]ment=mare=घोडी
# j:ou
[jou]rnée=day=दिनभर ; [jou]rnal=newspaper=पत्रिका ; [jou]rnaux=newspapers=पत्रिकाहरू ; bon[jou]r=hello=नमस्ते ; bi[jou]=jewel=गहना ; tou[jou]rs=always=सधैँ
# j:eu
[jeu]di=Thursday=बिहीबार ; [jeu]ne=young=युवा ; dé[jeu]ner=lunch (France) / breakfast (Québec)=दिउँसोको खाना (फ्रान्स)
# j:oi
plon[geoi]r=diving board=हाम फाल्ने पाटी ; [joy]eux=joyful=खुसी ; villa[geoi]s=villager=गाउँले ; na[geoi]re=fin=माछाको पखेटा
# j:an
[jam]bon=the ham=ह्याम ; [gen]s=people=मानिसहरू ; [gen]til=kind=दयालु ; [jan]vier=January=जनवरी ; [gen]tille=kind (feminine)=दयालु ; ar[gen]t=money=पैसा ; ur[gen]ces=emergency room=आपतकालीन कक्ष ; ven[gean]ce=revenge=बदला ; obli[gean]t=helpful=सहयोगी
# j:on
bour[geon]=bud=कोपिला ; plon[geon]=dive=डुबुल्की ; [jon]gler=to juggle=बल उफार्ने खेल गर्नु ; don[jon]=castle tower=किल्लाको मिनार
# j:in
[gin]gembre=ginger=अदुवा
# l:a
[la]ïc=secular=धर्मनिरपेक्ष ; [la]pin=rabbit=खरायो ; sa[la]de=the salad=सलाद ; ma[la]de=sick=बिरामी ; vil[la]ge=village=गाउँ ; [là]=there=त्यहाँ ; voi[là]=here it is=यी लिनुहोस्
# l:é
al[lé]e=avenue=बाटो ; é[lé]phant=elephant=हात्ती ; té[lé]phone=telephone=फोन ; narigui[lé]=water pipe=हुक्का ; té[lé]vision=television=टेलिभिजन ; al[ler]=to go=जानु ; par[ler]=to speak=बोल्नु ; appe[ler]=to call=बोलाउनु ; postu[ler]=to apply (for a job)=आवेदन दिनु
# l:è
é[lè]ve=the pupil=विद्यार्थी ; ath[lè]te=athlete=खेलाडी ; col[lè]gue=colleague=सहकर्मी ; [lai]t=milk=दूध ; [lai]ne=wool=ऊन ; gi[le]t=vest=इस्टकोट ; fi[le]t=fillet, net=जाली, मासुको टुक्रा ; pou[le]t=chicken=कुखुरा ; sa[lai]re=salary=तलब
# l:e
seu[le]ment=only=मात्र ; faci[le]ment=easily=सजिलै ; [le]ver=to raise=उठाउनु ; re[le]ver=to lift again=फेरि उठाउनु
# l:i
[li]t=the bed=ओछ्यान ; [li]re=to read=पढ्नु ; [li]gne=line=रेखा ; [li]berté=freedom, liberty=स्वतन्त्रता ; po[li]ce=police=प्रहरी ; qua[li]té=quality=गुणस्तर ; dé[li]cieux=delicious=स्वादिष्ट ; po[li]tique=politics=राजनीति ; cé[li]bataire=single=अविवाहित
# l:o
[lo]cal=local=स्थानीय ; [lo]caux=local (plural)=स्थानीय (बहु.) ; [lo]gique=logical=तार्किक ; [lo]gement=housing=बासस्थान ; ki[lo]=the kilo=किलो ; sty[lo]=the pen=कलम ; a[lo]rs=so / then=अनि / त्यसो भए ; cata[lo]gue=catalogue=सूची ; ki[lo]mètre=the kilometre=किलोमिटर
# l:u
sa[lu]t=hi, bye=नमस्ते, बाई ; so[lu]tion=solution=समाधान ; il[lu]sion=illusion=भ्रम ; cel[lu]laire=mobile phone (Canada)=मोबाइल फोन
# l:ou
[lou]er=to rent=भाडामा लिनु ; [lou]rd=heavy=गह्रौँ ; ja[lou]x=jealous=ईर्ष्यालु ; pe[lou]se=lawn=चौर ; ve[lou]rs=velvet=मखमल
# l:eu
va[leu]r=value=मूल्य ; cou[leu]r=colour=रङ ; dou[leu]r=pain=दुखाइ ; cha[leu]r=heat=गर्मी
# l:oi
cou[loi]r=corridor=करिडोर ; vou[loi]r=to want=चाहनु ; [loi]sir=hobby=सोख ; é[loi]gné=far away=टाढाको
# l:an
ambu[lan]ce=the ambulance=एम्बुलेन्स ; ba[lan]çoire=swing=पिङ ; bou[lan]gerie=the bakery=बेकरी ; [lam]pe=lamp=बत्ती ; [len]tement=slowly=बिस्तारै ; excel[len]t=excellent=उत्कृष्ट
# l:on
[lon]gue=long (feminine)=लामो ; sa[lon]=living room=बैठक कोठा ; bal[lon]=ball=बल ; panta[lon]=the trousers=पाइन्ट
# l:in
orphe[lin]=orphan=टुहुरो ; [lyn]x=lynx=वन बिरालो ; o[lym]pique=Olympic=ओलम्पिक ; câ[lin]=cuddle=अँगालो ; mou[lin]=mill=घट्ट
# m:a
[ma]ïs=corn=मकै ; [ma]ri=husband=श्रीमान् ; [ma]rs=March=मार्च ; [ma]tin=morning=बिहान ; [ma]ths=maths=गणित ; [ma]çon=builder=डकर्मी ; [ma]rdi=Tuesday=मङ्गलबार ; [ma]rié=married=विवाहित ; [ma]rché=market=बजार
# m:é
[mé]tier=job, trade=पेसा ; [mé]nage=housework=घरको सरसफाइ ; [mé]decin=doctor=डाक्टर ; [mé]thode=method=तरिका ; [mé]moire=memory=सम्झना ; [mé]daille=medal=पदक ; [mé]dicament=medicine=औषधि ; fu[mé]e=smoke=धुवाँ ; nu[mé]ro=the number=नम्बर
# m:è
[mè]tre=the metre=मिटर ; kilo[mè]tre=the kilometre=किलोमिटर ; thermo[mè]tre=thermometer=थर्मोमिटर ; [mai]=May=मे ; [mê]me=same, even=उही, पनि ; [mai]re=mayor=मेयर ; [me]rci=thank you=धन्यवाद ; [mai]son=house=घर ; [me]ttre=to put / to wear=राख्नु / लगाउनु
# m:e
o[me]lette=omelette=अमलेट ; [me]sure=measure=नाप ; [me]nace=threat=धम्की ; [me]ner=to lead=लैजानु ; ra[me]ner=to bring back=फिर्ता ल्याउनु
# m:i
[mi]xte=mixed=मिश्रित ; [mi]nuit=midnight=मध्यरात ; [mi]roir=mirror=ऐना ; [mi]nute=the minute=मिनेट ; [mi]nimum=the minimum=कम्तीमा ; a[mi]=the friend=साथी ; hu[mi]de=damp=ओसिलो ; four[mi]=ant=कमिला ; dor[mi]r=to sleep=सुत्नु
# m:o
[mo]ment=moment=क्षण ; [mo]dèle=the model=नमुना ; [mo]rceau=piece=टुक्रा ; [mo]saïque=mosaic=मोज़ेक ; ther[mo]mètre=thermometer=थर्मोमिटर ; ani[mau]x=animals=जनावरहरू ; nor[mau]x=normal (plural)=सामान्य (बहु.)
# m:u
[mu]sée=museum=सङ्ग्रहालय ; [mu]sicien=musician=सङ्गीतकार ; for[mu]laire=form=फारम ; [mû]r=ripe=पाकेको
# m:ou
[mou]ton=sheep=भेडा ; [mou]che=fly=झिंगा ; [mou]stique=mosquito=लामखुट्टे ; a[mou]reux=in love=प्रेममा परेको
# m:eu
im[meu]ble=the building=भवन ; hu[meu]r=mood=मनस्थिति ; fu[meu]r=smoker=चुरोट खाने मानिस ; ru[meu]r=rumour=हल्ला ; de[meu]re=residence=निवास
# m:oi
[moi]=me=म ; [moi]ne=the monk=भिक्षु ; mé[moi]re=memory=सम्झना ; patri[moi]ne=the heritage=सम्पदा ; made[moi]selle=miss=सुश्री
# m:an
[man]teau=coat=कोट ; de[man]de=application / request=आवेदन / निवेदन ; di[man]che=Sunday=आइतबार ; de[man]der=to ask=सोध्नु ; [mem]bre=member=सदस्य ; mo[men]t=moment=क्षण ; com[men]t=how=कसरी ; vête[men]t=piece of clothing=लुगा ; docu[men]t=document=कागजात
# m:on
[mon]=my=मेरो ; [mon]tre=the watch=घडी ; [mon]tagne=mountain=पहाड ; sau[mon]=salmon=साल्मन माछा
# m:in
[main]tenant=now=अहिले ; de[main]=tomorrow=भोलि ; che[min]=path=बाटो ; ga[min]=kid=बच्चा
# n:a
[na]ïf=naive=सोझो ; [na]ïve=naive (feminine)=सोझी ; [na]tion=nation=राष्ट्र ; [na]tional=national=राष्ट्रिय ; [na]riguilé=water pipe=हुक्का ; [na]turelle=natural (feminine)=प्राकृतिक ; [na]tionaux=national (plural)=राष्ट्रिय (बहु.) ; ba[na]ne=banana=केरा ; mé[na]ge=housework=घरको सरसफाइ
# n:é
an[né]e=year=वर्ष ; ci[né]ma=cinema=सिनेमा ; jour[né]e=day=दिनभर ; mati[né]e=morning=बिहानभर ; gé[né]ral=general=सामान्य ; gé[né]reux=generous (man)=उदार ; gé[né]raux=general (plural)=सामान्य (बहु.) ; gé[né]reuse=generous (woman)=उदार (महिला) ; [nez]=nose=नाक
# n:è
[ne]tte=clear (feminine)=प्रस्ट ; [ne]ttoyer=to clean=सफा गर्नु ; hon[nê]te=honest=इमानदार ; cabi[ne]t=doctor's office=क्लिनिक ; robi[ne]t=tap=धारा ; fe[nê]tre=the window=झ्याल ; cocci[ne]lle=ladybug=लेडीबग
# n:e
citoyen[ne]té=citizenship=नागरिकता ; [ne]veux=nephews=भतिजाहरू
# n:i
fi[ni]r=to finish=सक्नु ; ve[ni]r=to come=आउनु ; u[ni]que=unique=एक मात्र ; a[ni]mal=animal=जनावर ; a[ni]maux=animals=जनावरहरू ; mi[ni]mum=the minimum=कम्तीमा ; fi[ni]ssez=finish!=सक्नुहोस् ; tech[ni]que=technical=प्राविधिक ; u[ni]versité=the university=विश्वविद्यालय
# n:o
[no]rmal=normal=सामान्य ; [no]rmaux=normal (plural)=सामान्य (बहु.) ; [no]vembre=November=नोभेम्बर ; pia[no]=piano=पियानो ; éco[no]mie=the economy=अर्थतन्त्र ; in[no]cent=innocent=निर्दोष ; rhi[no]céros=rhinoceros=गैंडा ; jour[nau]x=newspapers=पत्रिकाहरू ; natio[nau]x=national (plural)=राष्ट्रिय (बहु.)
# n:u
me[nu]=the menu=मेनु ; mi[nu]te=the minute=मिनेट ; bienve[nue]=welcome=स्वागत ; [nu]=naked=नाङ्गो ; [nu]l=no good, zero=बेकार, शून्य
# n:ou
[nou]veau=new=नयाँ ; [nou]velle=new (feminine)=नयाँ ; ge[nou]=knee=घुँडा ; [nou]rrir=to feed=खुवाउनु ; [nou]rriture=food=खाना
# n:eu
[neu]veu=nephew=भतिजा ; p[neu]=tyre=टायर ; dépan[neu]r=corner store (Québec)=सानो पसल ; [nœu]d=knot=गाँठो ; ma[nœu]vre=manoeuvre=चाल
# n:oi
[noi]x=walnut=ओखर ; chi[noi]s=Chinese=चिनियाँ ; pati[noi]re=ice rink=बरफमा चिप्लेटी खेल्ने ठाउँ ; [noi]sette=hazelnut=हेजलनट
# n:an
fasci[nan]t=fascinating=मोहक ; ordon[nan]ce=prescription=डाक्टरको पुर्जा ; fi[nan]ce=finance=वित्त ; éton[nan]t=surprising=अचम्मको ; gê[nan]t=annoying=अप्ठ्यारो पार्ने ; tour[nan]t=bend=मोड
# n:on
pro[non]ciation=pronunciation=उच्चारण ; [nom]=the name=नाम ; [nom]bre=number=सङ्ख्या ; pré[nom]=first name=पहिलो नाम ; sur[nom]=the nickname=उपनाम
# n:in
[nym]phe=nymph=अप्सरा ; ve[nin]=venom=विष ; [nain]=dwarf=बाउन्ने
# p:a
[pa]ge=page=पाना ; [pa]rc=park=पार्क ; [pa]pier=paper=कागज ; [pa]rfum=perfume=अत्तर ; [pa]sser=to pass, to spend time=बिताउनु ; [pa]reil=the same=उस्तै ; [pa]rler=to speak=बोल्नु ; [pa]quet=parcel=पोको ; [pa]tron=boss=हाकिम / मालिक
# p:é
s[pé]cial=special=विशेष ; ré[pé]ter=to repeat=दोहोर्‍याउनु ; ré[pé]tez=repeat!=दोहोर्‍याउनुहोस्! ; ex[pé]rience=the experience=अनुभव ; tem[pé]rature=the temperature=तापक्रम ; com[pé]tences=skills=सीप ; sou[per]=dinner (Québec)=बेलुकाको खाना (Québec) ; grim[per]=to climb=चढ्नु
# p:è
[pei]ne=sorrow, effort=दुःख, मेहनत ; [pei]gne=comb=काइँयो ; [pei]gner=to comb=कपाल कोर्नु ; [pai]ement=payment=भुक्तानी ; tem[pê]te=the storm (tempest)=आँधी ; su[pe]rmarché=supermarket=सुपरमार्केट
# p:e
[pe]tite=small (feminine)=सानी ; ap[pe]ler=to call=बोलाउनु ; [pe]louse=lawn=चौर ; [pe]ser=to weigh=तौलनु
# p:i
[pi]geon=pigeon=परेवा ; [pi]voine=the peony (flower)=पियोनी फूल ; é[pi]ce=the spice=मसला ; ra[pi]de=fast=छिटो ; hô[pi]tal=hospital=अस्पताल ; hô[pi]taux=hospitals=अस्पतालहरू ; é[pi]cerie=grocery store=किराना पसल ; olym[pi]que=Olympic=ओलम्पिक ; cham[pi]gnon=mushroom=च्याउ
# p:o
cha[peau]=hat=टोपी ; [po]rc=pork=सुँगुरको मासु ; [pau]se=break=विश्राम ; [po]mme=apple=स्याउ ; [po]rte=the door=ढोका ; [po]ste=position=पद ; [pau]vre=poor=गरिब ; [po]lice=police=प्रहरी ; [po]rtail=gate=मूल ढोका
# p:u
[pu]rée=mashed potatoes=मसिनो पारेको आलु ; [pu]belle=dustbin=फोहोर फाल्ने भाँडो ; [pu]blique=public (feminine)=सार्वजनिक ; [pu]ce=flea, chip=उपियाँ, चिप ; [pu]blicité=advert=विज्ञापन ; ré[pu]tation=reputation=प्रतिष्ठा ; [pu]nir=to punish=सजाय दिनु
# p:ou
[pou]r=for=का लागि ; [pou]le=hen / chicken=कुखुरा ; [pou]voir=can, to be able=सक्नु ; [pou]rquoi=why=किन ; [pou]rtant=yet / even so=तैपनि
# p:eu
[peu]=little, not much=थोरै ; va[peu]r=steam=बाफ ; [peu]ple=people, nation=जनता ; il [peu]t=he can=ऊ सक्छ ; [peu]reux=fearful=डरछेरुवा
# p:oi
[poi]sson=fish=माछा ; [poi]ds=weight=तौल ; [poi]s=pea=केराउ ; [poi]vre=pepper=मरिच ; es[poi]r=hope=आशा ; [poi]trine=chest=छाती
# p:an
[pen]ser=to think=सोच्नु ; ser[pen]t=snake=सर्प ; ce[pen]dant=however=यद्यपि / तर पनि ; [pan]talon=the trousers=पाइन्ट ; tym[pan]=eardrum=कानको जाली
# p:on
é[pon]ge=the sponge=स्पन्ज ; ré[pon]se=the answer=उत्तर ; ré[pon]dre=to answer=जवाफ दिनु ; cou[pon]=coupon=कुपन ; [pom]pier=firefighter=दमकलकर्मी ; [pom]pe=pump=पम्प
# p:in
co[pain]=friend=साथी ; [pein]tre=painter=चित्रकार ; [pein]ture=paint, painting=रङ, चित्र ; la[pin]=rabbit=खरायो ; sa[pin]=fir tree=सल्लाको रूख
# r:a
[ra]pide=fast=छिटो ; [ra]pidement=quickly=छिटो ; [ra]tatouille=vegetable stew=तरकारीको परिकार ; o[ra]ge=storm=आँधी ; ph[ra]se=sentence=वाक्य ; gi[ra]fe=giraffe=जिराफ ; ga[ra]ge=garage=ग्यारेज ; géné[ra]l=general=सामान्य ; pa[ra]pluie=umbrella=छाता
# r:é
[ré]veil=alarm clock=अलार्म घडी ; [ré]péter=to repeat=दोहोर्‍याउनु ; [ré]pétez=repeat!=दोहोर्‍याउनुहोस्! ; [ré]pondre=to answer=जवाफ दिनु ; [ré]veiller=to wake=उठाउनु ; [ré]servation=booking=बुकिङ ; du[ré]e=length of time=अवधि ; pu[ré]e=mashed potatoes=मसिनो पारेको आलु ; soi[ré]e=evening, party=साँझ, पार्टी
# r:è
fo[rê]t=the forest=जंगल ; ar[rê]t=the stop (arrest)=बिसौनी ; inté[rê]t=the interest=रुचि, ब्याज ; [rei]ne=queen=रानी ; [rè]gle=the rule=नियम ; [rai]sin=grape=अङ्गुर ; [re]staurant=restaurant=रेस्टुरेन्ट ; ho[rai]re=schedule=समय तालिका ; a[rai]gnée=spider=माकुरो
# r:e
[re]nard=fox=फ्याउरो ; [re]quin=shark=सार्क ; [re]cueil=collection=सङ्ग्रह ; [re]cette=recipe=पकाउने विधि ; [re]garder=to look at, to watch=हेर्नु ; [re]joindre=to meet, to join=भेट्न जानु
# r:i
[ri]che=rich=धनी ; [ri]vière=the river=नदी ; ma[ri]=husband=श्रीमान् ; sou[ri]s=mouse=मुसा ; ce[ri]se=cherry=चेरी ; gué[ri]r=to heal=निको हुनु ; fa[ri]ne=the flour=पिठो ; ar[ri]vée=arrival=आगमन ; ar[ri]ver=to arrive=आइपुग्नु
# r:o
[ro]se=pink, rose=गुलाबी, गुलाब ; [ro]sé=pinkish=गुलाबी ; [ro]binet=tap=धारा ; zé[ro]=the zero=शून्य ; hé[ro]s=the hero=नायक ; numé[ro]=the number=नम्बर ; eu[ro]péen=European=युरोपेली ; rhinocé[ro]s=rhinoceros=गैंडा ; bu[reau]=office, desk=कार्यालय, डेस्क
# r:u
per[ru]che=budgie / parakeet=सुगा ; [ru]ban=ribbon=रिबन ; [ru]sse=Russian=रुसी ; [ru]che=beehive=मौरीको घार ; [ru]elle=alley=गल्ली
# r:ou
[rou]geole=measles=दादुरा ; [rou]te=road=बाटो ; [rou]ler=to roll, to drive=गुड्नु ; [rou]e=wheel=पाङ्ग्रा ; [rou]ille=rust=खिया ; kangou[rou]=kangaroo=कङ्गारु
# r:eu
heu[reu]se=happy (woman)=खुसी (महिला) ; géné[reu]x=generous (man)=उदार ; amou[reu]x=in love=प्रेममा परेको ; géné[reu]se=generous (woman)=उदार (महिला) ; dange[reu]x=dangerous=खतरनाक ; dange[reu]se=dangerous (feminine)=खतरनाक (स्त्री.) ; heu[reu]sement=luckily=भाग्यवश
# r:oi
mi[roi]r=mirror=ऐना ; ti[roi]r=drawer=दराज ; pa[roi]=wall=भित्ता ; cour[roi]e=strap=पेटी
# r:an
pa[ren]ts=parents=आमाबुबा ; [rem]plaçant=substitute=सट्टा काम गर्ने ; o[ran]ge=orange=सुन्तला ; o[ran]geade=orange drink=सुन्तलाको सर्बत ; restau[ran]t=restaurant=रेस्टुरेन्ट
# r:on
per[ron]=steps at a door=ढोकाको सिँढी ; mar[ron]=brown=खैरो ; envi[ron]=about=लगभग ; [ron]fler=to snore=घुर्नु ; hé[ron]=heron=बकुल्ला
# r:in
ma[rin]=sailor=नाविक ; ter[rain]=ground=मैदान ; par[rain]=godfather=धर्मपिता ; [rin]cer=to rinse=पखाल्नु ; se[rein]=calm=शान्त
# s:a
[sa]c=bag=झोला ; [sa]le=dirty=फोहोर ; [sa]von=soap=साबुन ; [sa]lut=hi, bye=नमस्ते, बाई ; [sa]lon=living room=बैठक कोठा ; [sa]voir=to know=जान्नु ; [sa]medi=Saturday=शनिबार ; [sa]laire=salary=तलब ; conver[sa]tion=conversation=कुराकानी
# s:é
[cé]dille=cedilla=ç को अङ्कुसे ; [cé]libataire=single=अविवाहित ; ly[cé]e=high school=उच्च मावि ; divor[cé]=divorced=सम्बन्धविच्छेद भएको ; s[cé]nario=script=पटकथा ; rhino[cé]ros=rhinoceros=गैंडा ; [sé]rieux=serious=गम्भीर ; [sé]rieuse=serious (woman)=गम्भीर (महिला) ; [sé]curité=safety, security=सुरक्षा
# s:è
[sei]gneur=lord=प्रभु ; en[sei]gner=to teach=पढाउनु ; [se]l=salt=नुन ; [ce]rf=deer=मृग ; [ce]tte=this (feminine)=यो ; [sai]son=season=ऋतु ; [ce]rtain=certain=निश्चित ; [se]rvice=service=सेवा ; [se]rveur=waiter=वेटर
# s:e
[se]cret=secret=गोप्य ; [se]crétaire=secretary=सचिव ; [ce]rise=cherry=चेरी ; [ce]pendant=however=यद्यपि / तर पनि ; dou[ce]ment=gently, slowly=बिस्तारै
# s:i
[si]=if=यदि ; [si]gne=sign=चिन्ह ; [si]gner=to sign=सही गर्नु ; [si]xième=sixth=छैटौँ ; [si]tuation=situation=अवस्था ; univer[si]té=the university=विश्वविद्यालय ; [cy]cle=cycle=चक्र ; [ci]néma=cinema=सिनेमा ; [ci]tron=lemon=कागती
# s:o
[sau]ce=sauce=चटनी, सस ; [sau]mon=salmon=साल्मन माछा ; [so]leil=sun=घाम ; [so]ldes=sales (discounts)=छुट बिक्री ; [so]rtir=to go out=बाहिर जानु ; [so]mmeil=sleep=निद्रा ; [so]ciété=society, company=समाज, कम्पनी ; [so]lution=solution=समाधान ; mor[ceau]=piece=टुक्रा
# s:u
[su]d=the south=दक्षिण ; [su]jet=subject=विषय ; [su]ccès=success=सफलता ; [su]rnom=the nickname=उपनाम ; [su]pport=support=आधार ; [su]rveiller=to watch over=निगरानी गर्नु ; [su]permarché=supermarket=सुपरमार्केट ; [sû]r=sure=पक्का ; re[çu]=receipt=रसिद
# s:ou
[sou]ris=mouse=मुसा ; [sou]per=dinner (Québec)=बेलुकाको खाना (Québec) ; [sou]vent=often=प्रायः ; [sou]rire=smile=मुस्कान ; [sou]rce=spring, source=मूल, स्रोत ; des[sou]s=below=तल
# s:eu
[seu]l=alone=एक्लो ; [seu]lement=only=मात्र ; cla[sseu]r=binder=फाइल ; ascen[seu]r=lift=लिफ्ट ; profe[sseu]r=teacher=शिक्षक
# s:oi
[soi]rée=evening, party=साँझ, पार्टी ; [soi]gner=to treat, to care for=उपचार गर्नु ; balan[çoi]re=swing=पिङ ; [soi]f=thirst=तिर्खा ; [soi]xante=sixty=साठी ; [soi]e=silk=रेशम ; bon[soi]r=good evening=शुभ साँझ
# s:an
[san]s=without=बिना ; [san]g=blood=रगत ; [san]dwich=the sandwich=स्यान्डविच ; [cen]t=hundred=सय ; [cen]tre=the centre=केन्द्र ; en[sem]ble=together=सँगै ; dé[cem]bre=December=डिसेम्बर ; des[cen]te=way down, slope=ओरालो ; inno[cen]t=innocent=निर्दोष
# s:on
fa[çon]=way, manner=तरिका ; ma[çon]=builder=डकर्मी ; gar[çon]=boy=केटा ; gla[çon]=ice cube=बरफको टुक्रा ; poi[sson]=fish=माछा ; héri[sson]=hedgehog=हेजहग
# s:in
[cin]quante=fifty=पचास ; méde[cin]=doctor=डाक्टर ; [sain]=healthy=स्वस्थ ; [sym]pa=nice, friendly=मिलनसार ; [sin]ge=monkey=बाँदर ; [sim]ple=simple=सजिलो ; [sym]bole=symbol=प्रतीक ; [cein]ture=belt=पेटी ; [syn]dicat=trade union=मजदुर सङ्गठन
# t:a
[ta]xi=taxi=ट्याक्सी ; [ta]rd=late=ढिलो ; [ta]sse=cup=कप ; [ta]bleau=board, painting=पाटी, चित्र ; é[ta]t=the state, condition=राज्य, अवस्था ; é[ta]ge=floor, storey=तला ; i[ta]lien=Italian=इटालियन ; gui[ta]re=guitar=गितार ; hôpi[ta]l=hospital=अस्पताल
# t:é
[thé]âtre=theatre=नाटकघर ; ca[thé]drale=cathedral=ठूलो गिर्जाघर ; ma[thé]matiques=mathematics=गणित ; [té]moin=witness=साक्षी ; [té]léphone=telephone=फोन ; [té]lévision=television=टेलिभिजन ; é[té]=summer=गर्मी ; cô[té]=the side=पट्टि ; san[té]=health=स्वास्थ्य
# t:è
[thè]me=theme=विषय ; [te]xte=text=पाठ ; [the]rmomètre=thermometer=थर्मोमिटर ; hô[te]l=hotel=होटल ; syn[thè]se=summary=सारांश ; secré[tai]re=secretary=सचिव ; céliba[tai]re=single=अविवाहित ; biblio[thè]que=library=पुस्तकालय ; proprié[tai]re=landlord / owner=घरधनी
# t:e
vê[te]ment=piece of clothing=लुगा ; len[te]ment=slowly=बिस्तारै ; main[te]nant=now=अहिले ; appar[te]ment=apartment=अपार्टमेन्ट ; por[te]feuille=wallet=पर्स ; immédia[te]ment=immediately=तुरुन्तै
# t:i
[ti]gre=tiger=बाघ ; [ti]cket=ticket=टिकट ; [ti]roir=drawer=दराज ; ac[ti]f=active=सक्रिय ; pe[ti]t=small=सानो ; pe[ti]te=small (feminine)=सानी ; sor[ti]r=to go out=बाहिर जानु ; ma[ti]née=morning=बिहानभर ; fa[ti]gué=tired=थकित
# t:o
plu[tô]t=rather=बरु ; bien[tô]t=soon=चाँडै ; symp[tô]me=symptom=लक्षण ; [to]mate=the tomato=गोलभेँडा ; [to]rtue=turtle / tortoise=कछुवा ; [tau]reau=bull=साँढे ; au[to]=car=गाडी ; pho[to]=photo=फोटो ; gâ[teau]=cake=केक
# t:u
[tu]que=winter hat (Canada)=जाडोको टोपी ; voi[tu]re=car=गाडी ; é[tu]dier=to study=पढ्नु ; cul[tu]re=culture=संस्कृति ; fac[tu]re=bill / invoice=बिल ; cein[tu]re=belt=पेटी ; pein[tu]re=paint, painting=रङ, चित्र ; poin[tu]re=shoe size=जुत्ताको नम्बर ; habi[tu]de=habit=बानी
# t:ou
[tou]jours=always=सधैँ ; [tou]r=tour, tower=घुमाइ, टावर ; [tou]rner=to turn=मोड्नु ; par[tou]t=everywhere=जताततै ; [tou]cher=to touch=छुनु ; [tou]riste=tourist=पर्यटक
# t:eu
ac[teu]r=actor=अभिनेता ; doc[teu]r=doctor=डाक्टर ; fac[teu]r=postman=हुलाकी ; direc[teu]r=director=निर्देशक ; ordina[teu]r=computer=कम्प्युटर
# t:oi
[toi]lette=the toilet=शौचालय ; é[toi]le=the star=तारा ; his[toi]re=story, history=कथा, इतिहास ; vic[toi]re=victory=विजय
# t:an
con[ten]t=happy=खुसी ; at[ten]dre=to wait=पर्खनु ; con[ten]te=happy (feminine)=खुसी ; at[ten]tion=attention=होस ; compé[ten]ces=skills=सीप ; [tem]ps=time, weather=समय, मौसम ; [tan]te=the aunt=काकी, फुपू ; [tem]pête=the storm (tempest)=आँधी ; [tem]pérature=the temperature=तापक्रम
# t:on
mou[ton]=sheep=भेडा ; [thon]=tuna=टुना माछा ; [tom]ber=to fall=लड्नु ; bou[ton]=button=टाँक, बटन ; car[ton]=cardboard box=कार्टुन ; pié[ton]=pedestrian=पैदलयात्री ; co[ton]=cotton=कपास
# t:in
[tim]bre=stamp=टिकट ; [tym]pan=eardrum=कानको जाली ; cer[tain]=certain=निश्चित ; loin[tain]=distant=टाढाको ; pa[tin]=skate=स्केट ; la[tin]=Latin=ल्याटिन
# v:a
[va]se=vase=फूलदान ; [va]gue=wave=छाल ; [va]leur=value=मूल्य ; [va]nille=vanilla=भ्यानिला ; [va]cances=holidays=बिदा ; che[va]l=horse=घोडा ; é[va]sion=escape=भाग्ने काम ; in[va]sion=invasion=आक्रमण ; réser[va]tion=booking=बुकिङ
# v:é
arri[vé]e=arrival=आगमन ; trou[ver]=to find=भेट्टाउनु ; arri[ver]=to arrive=आइपुग्नु ; [vé]rité=truth=सत्य ; la[ver]=to wash=धुनु
# v:è
[ve]rte=green (feminine)=हरियो ; a[ve]c=with=सँग ; nou[ve]lle=new (feminine)=नयाँ ; [vei]ne=vein=नसा ; [vê]tement=piece of clothing=लुगा ; [vai]sselle=dishes=भाँडाकुँडा
# v:e
bien[ve]nue=welcome=स्वागत ; de[ve]nir=to become=बन्नु ; re[ve]nir=to come back=फर्कनु
# v:i
[vi]sa=visa=भिसा ; [vi]sion=vision=दृष्टि ; [vi]sage=face=अनुहार ; [vi]ctoire=victory=विजय ; in[vi]té=guest=पाहुना ; ser[vi]ce=service=सेवा ; in[vi]ter=to invite=निम्तो दिनु ; di[vi]sion=division=भाग ; in[vi]tation=invitation=निम्तो
# v:o
ni[veau]=level=स्तर ; nou[veau]=new=नयाँ ; [vo]laille=poultry=कुखुरा जातका चरा ; che[vau]x=horses=घोडाहरू ; di[vo]rcé=divorced=सम्बन्धविच्छेद भएको
# v:u
entre[vue]=job interview (Canada)=अन्तर्वार्ता ; pré[vu]=planned=योजना गरिएको ; re[vue]=magazine=पत्रिका ; [vu]lgaire=vulgar=अशिष्ट
# v:ou
[vou]loir=to want=चाहनु ; [voû]te=vault=गुम्बज ; je [vou]drais=I would like=म चाहन्छु
# v:eu
neu[veu]=nephew=भतिजा ; che[veu]x=hair=कपाल ; ser[veu]r=waiter=वेटर ; ser[veu]se=waitress=महिला वेटर ; [vœu]=wish=शुभकामना, इच्छा
# v:oi
[voi]r=to see=देख्नु ; [voi]là=here it is=यी लिनुहोस् ; [voi]sin=neighbour=छिमेकी ; [voi]ture=car=गाडी ; [voi]sine=the neighbour (woman)=छिमेकी (महिला) ; a[voi]r=to have=हुनु (सँग) ; de[voi]r=must, homework=पर्नु, गृहकार्य ; sa[voi]r=to know=जान्नु ; a[voi]ne=the oats=जई
# v:an
[ven]dre=to sell=बेच्नु ; [ven]tre=stomach / belly=पेट ; [ven]deur=salesman=बिक्रेता ; [ven]deuse=saleswoman=बिक्रेता महिला ; [ven]dredi=Friday=शुक्रबार ; [ven]geance=revenge=बदला ; sou[ven]t=often=प्रायः ; é[ven]tail=fan=पङ्खा ; no[vem]bre=November=नोभेम्बर
# v:on
sa[von]=soap=साबुन ; elles [von]t=they go (women)=उनीहरू जान्छन् ; nous a[von]s=we have=हामीसँग छ ; nous sa[von]s=we know=हामीलाई थाहा छ ; nous de[von]s=we must=हामीले गर्नुपर्छ
# v:in
[vin]=wine=वाइन ; écri[vain]=writer=लेखक ; di[vin]=divine=दिव्य ; [vain]cre=to beat, to win=जित्नु ; ra[vin]=ravine=खोँच
# z:a
vi[sa]ge=face=अनुहार ; mo[sa]ïque=mosaic=मोज़ेक ; lé[za]rd=lizard=छेपारो ; ba[za]r=bazaar=बजार ; ha[sa]rd=chance=संयोग
# z:é
ro[sé]=pinkish=गुलाबी ; mu[sé]e=museum=सङ्ग्रहालय ; fri[ser]=to curl=घुमाउरो पार्नु ; u[sé]=worn out=पुरानो भएको ; repo[sé]=rested=आराम गरेको
# z:è
ré[se]rvation=booking=बुकिङ ; mademoi[se]lle=miss=सुश्री ; dé[se]rt=desert=मरुभूमि ; mi[sè]re=poverty=गरिबी ; noi[se]tte=hazelnut=हेजलनट
# z:i
u[si]ne=factory=कारखाना ; plai[si]r=pleasure=खुसी ; cou[si]ne=cousin (woman)=दिदी, बहिनी (काका-मामाकी) ; mu[si]que=music=सङ्गीत ; voi[si]ne=the neighbour (woman)=छिमेकी (महिला) ; mu[si]cien=musician=सङ्गीतकार ; phy[si]que=physics=भौतिकशास्त्र ; maga[si]ner=to go shopping (Canada)=किनमेल गर्नु ; cui[si]nière=the cook (woman)=भान्से
# z:o
oi[seau]=bird=चरा ; philo[so]phie=philosophy=दर्शन ; [zo]o=zoo=चिडियाखाना ; ré[seau]=network=सञ्जाल ; ci[seau]x=scissors=कैँची ; ro[seau]=reed=नर्कट
# z:u
ré[su]mé=summary=सारांश ; ré[su]ltat=result=नतिजा ; me[su]rer=to measure=नाप्नु ; cou[su]=sewn=सिलाएको
# z:eu
cau[seu]r=talkative person=गफाडी ; oi[seu]x=pointless=बेकारको
# z:oi
arro[soi]r=watering can=पानी हाल्ने भाँडो
# z:an
pré[sen]t=present=वर्तमान, उपस्थित ; amu[san]t=funny=रमाइलो ; arti[san]=craftsman=कारिगर ; fai[san]=pheasant=कालिज चरा
# z:on
sai[son]=season=ऋतु ; rai[son]=reason=कारण ; pri[son]=prison=जेल ; poi[son]=poison=विष ; hori[zon]=horizon=क्षितिज ; ga[zon]=grass, lawn=दुबो
# z:in
cou[sin]=cousin=दाजुभाइ नाताको ; rai[sin]=grape=अङ्गुर ; maga[sin]=shop=पसल
# ch:a
[cha]r=car (Québec, informal)=कार (अनौपचारिक) ; [cha]cun=each one=हरेक ; [cha]peau=hat=टोपी ; [cha]cune=each one (feminine)=हरेक (स्त्रीलिङ्ग) ; [châ]teau=castle=दरबार
# ch:é
mar[ché]=market=बजार ; supermar[ché]=supermarket=सुपरमार्केट ; [chez]=at the home of=को घरमा ; mar[cher]=to walk=हिँड्नु ; cher[cher]=to look for=खोज्नु
# ch:è
[che]f=the boss, the chef=हाकिम, सेफ ; [chè]re=dear, expensive (feminine)=प्रिय, महँगो ; [chè]vre=the goat=बाख्रा ; [che]rcher=to look for=खोज्नु ; [chè]vrefeuille=honeysuckle=एउटा फूल ; gui[che]t=counter=काउन्टर ; é[che]lle=ladder=भर्‍याङ ; four[che]tte=fork=काँटा
# ch:e
[che]val=horse=घोडा ; [che]veux=hair=कपाल ; [che]mise=shirt=कमिज ; [che]vaux=horses=घोडाहरू ; [che]ville=ankle=गोलीगाँठो
# ch:i
ma[chi]ne=machine=मेसिन ; [chi]ffre=number, digit=अङ्क ; [chi]mie=chemistry=रसायनशास्त्र ; [chi]nois=Chinese=चिनियाँ ; ar[chi]tecte=architect=वास्तुकार
# ch:o
[chau]de=hot (feminine)=तातो ; [chau]ssure=shoe=जुत्ता ; [chau]ffeur=driver=चालक ; [chau]ffage=heating=तताउने प्रणाली ; [chau]ssette=sock=मोजा ; [cho]se=thing=कुरा
# ch:u
[chu]te=fall=खसाइ ; [chu]choter=to whisper=साउती गर्नु ; re[chu]te=relapse=रोग फेरि बल्झिनु
# ch:ou
[chou]x=cabbages=बन्दागोभीहरू ; [chou]chou=favourite, darling=प्यारो ; [chou]croute=sauerkraut=अमिलो बन्दागोभी
# ch:eu
pê[cheu]r=fisherman=माछा मार्ने ; cher[cheu]r=researcher=अनुसन्धानकर्ता ; mar[cheu]r=walker=हिँड्ने मानिस ; blan[cheu]r=whiteness=सेतोपन
# ch:oi
[choi]sir=to choose=छान्नु ; mou[choi]r=handkerchief=रुमाल ; mâ[choi]re=jaw=बङ्गारा
# ch:an
[chan]ter=to sing=गाउनु ; [chan]gement=change=परिवर्तन ; [cham]p=field=खेत ; [cham]bre=bedroom=सुत्ने कोठा ; [cham]pignon=mushroom=च्याउ
# ch:on
co[chon]=pig=सुँगुर ; tor[chon]=tea towel=भाँडा पुछ्ने कपडा ; corni[chon]=gherkin=अचारको सानो काँक्रो ; capu[chon]=hood=टाउको ढाक्ने टोपी
# ch:in
ma[chin]=thing (informal)=त्यो चिज (बोलचाल)
# gn:é
si[gner]=to sign=सही गर्नु ; soi[gner]=to treat, to care for=उपचार गर्नु ; pei[gner]=to comb=कपाल कोर्नु ; ensei[gner]=to teach=पढाउनु ; accompa[gner]=to go with=साथ जानु ; arai[gné]e=spider=माकुरो
# gn:è
bei[gne]t=doughnut=डोनट ; il ga[gnai]t=he was winning=ऊ जित्दै थियो
# gn:i
compa[gni]e=company=कम्पनी ; di[gni]té=dignity=मर्यादा
# gn:o
espa[gno]l=Spanish=स्पेनिस ; i[gno]rer=not to know=थाहा नपाउनु ; vi[gno]ble=vineyard=अङ्गुर खेती ; si[gnau]x=signals=सङ्केतहरू
# gn:eu
soi[gneu]x=careful=होसियार ; bai[gneu]r=swimmer=नुहाउने मानिस
# gn:oi
pei[gnoi]r=bathrobe=नुहाएपछि लगाउने गाउन
# gn:an
ga[gnan]t=winner=विजेता ; soi[gnan]t=caregiver=स्याहार गर्ने व्यक्ति ; sai[gnan]t=rare (meat)=आधा पाकेको
# gn:on
oi[gnon]=onion=प्याज ; compa[gnon]=companion=साथी ; mi[gnon]=cute=प्यारो ; gro[gnon]=grumpy=झर्को मान्ने
`
/** « b:a » → words with that syllable */
export const SYLLABLE_WORDS: Record<string, Row[]> = Object.fromEntries(LIST.trim().split(/\n?# /).slice(1).map((b) => {
  const [id, list = ''] = b.split('\n')
  return [id.trim(), list.trim() ? list.split(' ; ').map((w) => w.split('=') as Row) : []]
}))
