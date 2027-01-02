// Many more example words for every combination of combos.ts.   # combo id, then  fr=en=np ; …   [ ] = the letters of the combination
import type { Row } from './levels/types'

const LIST = `
# vowels:ai
m[ai]re=mayor=मेयर ; [ai]mer=to like, to love=मन पराउनु ; [ai]der=to help=मद्दत गर्नु ; f[ai]re=to do, to make=गर्नु ; pl[ai]sir=pleasure=खुसी ; annivers[ai]re=birthday=जन्मदिन ; franç[ai]s=French=फ्रेन्च ; vr[ai]=true=साँचो ; sal[ai]re=salary=तलब ; secrét[ai]re=secretary=सचिव ; m[ai]s=but=तर ; l[ai]ne=wool=ऊन
# vowels:ei
b[ei]ge=beige=खैरो-सेतो रङ ; v[ei]ne=vein=नसा ; p[ei]ne=sorrow, effort=दुःख, मेहनत ; ens[ei]gner=to teach=पढाउनु ; s[ei]gneur=lord=प्रभु ; bal[ei]ne=whale=ह्वेल ; p[ei]gne=comb=काइँयो ; madel[ei]ne=madeleine (small cake)=सानो केक
# vowels:au
[au]to=car=गाडी ; h[au]t=high=अग्लो ; s[au]ce=sauce=चटनी, सस ; [au]tre=other=अर्को ; f[au]x=false=गलत ; [au]tomne=autumn=शरद ऋतु ; p[au]se=break=विश्राम ; f[au]te=mistake=गल्ती ; ép[au]le=shoulder=काँध ; s[au]mon=salmon=साल्मन माछा ; rest[au]rant=restaurant=रेस्टुरेन्ट ; p[au]vre=poor=गरिब
# vowels:eau
nouv[eau]=new=नयाँ ; cad[eau]=gift=उपहार ; chap[eau]=hat=टोपी ; ois[eau]=bird=चरा ; bat[eau]=boat=डुङ्गा ; tabl[eau]=board, painting=पाटी, चित्र ; cout[eau]=knife=चक्कु ; chât[eau]=castle=दरबार ; mart[eau]=hammer=हथौडा ; niv[eau]=level=स्तर ; p[eau]=skin=छाला ; morc[eau]=piece=टुक्रा
# vowels:ou
b[ou]che=mouth=मुख ; p[ou]r=for=का लागि ; t[ou]t=all=सबै ; c[ou]sin=cousin=दाजुभाइ नाताको ; s[ou]ris=mouse=मुसा ; tr[ou]ver=to find=भेट्टाउनु ; [ou]vrir=to open=खोल्नु ; d[ou]ze=twelve=बाह्र ; gen[ou]=knee=घुँडा ; j[ou]er=to play=खेल्नु ; n[ou]s=we=हामी ; c[ou]leur=colour=रङ
# vowels:oi
t[oi]=you=तिमी ; r[oi]=king=राजा ; d[oi]gt=finger=औँला ; n[oi]r=black=कालो ; p[oi]sson=fish=माछा ; b[oi]re=to drink=पिउनु ; m[oi]s=month=महिना ; v[oi]sin=neighbour=छिमेकी ; f[oi]s=time (once, twice)=पटक ; dr[oi]t=right, law=अधिकार, कानुन ; fr[oi]de=cold (feminine)=चिसो ; b[oi]s=wood=काठ
# vowels:eu
j[eu]=game=खेल ; f[eu]=fire, traffic light=आगो, ट्राफिक बत्ती ; h[eu]re=hour=घण्टा ; j[eu]di=Thursday=बिहीबार ; n[eu]veu=nephew=भतिजा ; li[eu]=place=ठाउँ ; mi[eu]x=better=अझ राम्रो ; s[eu]l=alone=एक्लो ; b[eu]rre=butter=माखन ; j[eu]ne=young=युवा ; chev[eu]x=hair=कपाल ; pn[eu]=tyre=टायर
# vowels:œu
n[œu]d=knot=गाँठो ; v[œu]=wish=शुभकामना, इच्छा ; [œu]vre=work of art=कलाकृति ; man[œu]vre=manoeuvre=चाल ; b[œu]fs=oxen=गोरुहरू ; [œu]fs=eggs=अण्डाहरू ; ch[œu]r=choir=गायन समूह
# vowels:ui
s[ui]s=am=हुँ ; fr[ui]t=fruit=फलफूल ; br[ui]t=noise=आवाज, हल्ला ; h[ui]le=oil=तेल ; parapl[ui]e=umbrella=छाता ; p[ui]s=then=त्यसपछि ; dep[ui]s=since=देखि ; c[ui]re=to cook=पकाउनु ; prod[ui]t=product=सामान ; min[ui]t=midnight=मध्यरात ; aujourd'h[ui]=today=आज ; s[ui]vre=to follow=पछ्याउनु
# vowels:ay · oy · uy
ess[ay]er=to try=प्रयास गर्नु ; env[oy]er=to send=पठाउनु ; l[oy]er=rent=घरभाडा ; nett[oy]er=to clean=सफा गर्नु ; m[oy]en=average, means=मध्यम, साधन ; r[oy]al=royal=शाही ; f[oy]er=home, hearth=घर, चुल्हो ; cit[oy]en=citizen=नागरिक ; ess[uy]er=to wipe=पुछ्नु ; t[uy]au=pipe=पाइप ; p[ay]s=country=देश
# vowels:i + vowel
b[iè]re=beer=बियर ; prem[ie]r=first=पहिलो ; dern[ie]r=last=अन्तिम ; pap[ie]r=paper=कागज ; quart[ie]r=neighbourhood=टोल ; mét[ie]r=job, trade=पेसा ; cah[ie]r=notebook=कापी ; escal[ie]r=stairs=भर्‍याङ ; rad[io]=radio=रेडियो ; pr[iè]re=prayer=प्रार्थना ; d[ia]bète=diabetes=मधुमेह ; étud[ie]r=to study=पढ्नु
# vowels:aï · oë
na[ï]ve=naive (feminine)=सोझी ; can[oë]=canoe=डुङ्गा ; ég[oï]ste=selfish=स्वार्थी ; héro[ï]que=heroic=वीर ; mosa[ï]que=mosaic=मोज़ेक ; la[ï]c=secular=धर्मनिरपेक्ष ; J[oë]lle=Joëlle (a name)=एउटा नाम
# vowels:ée
soir[ée]=evening, party=साँझ, पार्टी ; arriv[ée]=arrival=आगमन ; f[ée]=fairy=परी ; dur[ée]=length of time=अवधि ; matin[ée]=morning=बिहानभर; lyc[ée]=high school=उच्च मावि ; pur[ée]=mashed potatoes=मसिनो पारेको आलु ; all[ée]=avenue=बाटो ; fum[ée]=smoke=धुवाँ ; employ[ée]=employee (woman)=महिला कर्मचारी
# nose:on · om
n[on]=no=होइन ; m[on]=my=मेरो ; bonb[on]=sweet=मिठाई ; ball[on]=ball=बल ; sav[on]=soap=साबुन ; garç[on]=boy=केटा ; m[on]de=world=संसार ; [on]ze=eleven=एघार ; [on]cle=uncle=काका, मामा ; c[om]pte=account=खाता ; t[om]ber=to fall=लड्नु ; prén[om]=first name=पहिलो नाम
# nose:an · am
gr[an]d=big, tall=ठूलो, अग्लो ; d[an]s=in=भित्र ; s[an]s=without=बिना ; qu[an]d=when=कहिले ; vi[an]de=meat=मासु ; or[an]ge=orange=सुन्तला ; fr[an]çais=French=फ्रेन्च ; s[an]té=health=स्वास्थ्य ; vac[an]ces=holidays=बिदा ; j[am]be=leg=खुट्टा ; c[am]pagne=countryside=गाउँ ; ch[am]p=field=खेत
# nose:en · em
c[en]t=hundred=सय ; tr[en]te=thirty=तीस ; r[en]dez-vous=appointment=भेटघाट ; par[en]ts=parents=आमाबुबा ; comm[en]t=how=कसरी ; pr[en]dre=to take=लिनु ; v[en]dre=to sell=बेच्नु ; [en]semble=together=सँगै ; déc[em]bre=December=डिसेम्बर ; nov[em]bre=November=नोभेम्बर ; m[em]bre=member=सदस्य ; ex[em]ple=example=उदाहरण
# nose:in · im
jard[in]=garden=बगैँचा ; chem[in]=path=बाटो ; médec[in]=doctor=डाक्टर; lap[in]=rabbit=खरायो ; qu[in]ze=fifteen=पन्ध्र ; [in]vité=guest=पाहुना ; pr[in]temps=spring=वसन्त ; [in]firmier=nurse=नर्स ; t[im]bre=stamp=टिकट ; [im]possible=impossible=असम्भव ; gr[im]per=to climb=चढ्नु
# nose:ain · aim · ein
tr[ain]=train=रेल ; b[ain]=bath=नुहाइ ; s[ain]=healthy=स्वस्थ ; gr[ain]=grain=अन्न ; proch[ain]=next=आउने ; cert[ain]=certain=निश्चित ; écriv[ain]=writer=लेखक ; c[ein]ture=belt=पेटी ; p[ein]ture=paint, painting=रङ, चित्र ; p[ein]tre=painter=चित्रकार ; fr[ein]=brake=ब्रेक ; d[aim]=deer=मृग
# nose:yn · ym
s[ym]pathique=nice, friendly=मिलनसार ; ol[ym]pique=Olympic=ओलम्पिक ; s[yn]thèse=summary=सारांश ; s[ym]phonie=symphony=सिम्फोनी ; n[ym]phe=nymph=अप्सरा ; l[yn]x=lynx=वन बिरालो ; s[yn]drome=syndrome=रोगको लक्षण समूह ; t[ym]pan=eardrum=कानको जाली
# nose:un · um
auc[un]=none=कुनै पनि होइन ; quelqu'[un]=someone=कोही ; comm[un]=common=साझा ; h[um]ble=humble=नम्र ; empr[un]t=loan=ऋण ; empr[un]ter=to borrow=सापटी लिनु ; déf[un]t=late, deceased=स्वर्गीय ; chac[un]=each one=हरेक ; opport[un]=timely=उपयुक्त समयको
# nose:ien
anc[ien]=old, former=पुरानो ; ital[ien]=Italian=इटालियन ; ind[ien]=Indian=भारतीय ; music[ien]=musician=सङ्गीतकार ; gard[ien]=guard=पाले ; m[ien]=mine=मेरो (आफ्नै) ; quotid[ien]=daily=दैनिक ; pharmac[ien]=pharmacist=औषधि पसले ; électric[ien]=electrician=बिजुली मिस्त्री ; l[ien]=link=सम्बन्ध, लिङ्क ; il v[ien]t=he is coming=ऊ आउँछ ; je t[ien]s=I hold=म समात्छु
# nose:oin
s[oin]=care=हेरचाह ; f[oin]=hay=पराल ; p[oin]g=fist=मुठी ; p[oin]te=tip, point=टुप्पो ; j[oin]dre=to join=जोड्नु ; tém[oin]=witness=साक्षी ; rej[oin]dre=to meet, to join=भेट्न जानु ; p[oin]ture=shoe size=जुत्ताको नम्बर ; s[oin]s=medical care=उपचार ; l[oin]tain=distant=टाढाको
# nose:onn · ann · ine
pers[onn]e=person, nobody=मानिस, कोही छैन ; d[onn]er=to give=दिनु ; téléph[one]=telephone=फोन ; c[ann]e=cane=लौरो ; ban[ane]=banana=केरा ; cuis[ine]=kitchen=भान्सा ; sema[ine]=week=हप्ता ; mach[ine]=machine=मेसिन ; l[une]=moon=चन्द्रमा ; f[emm]e=woman, wife=महिला, श्रीमती ; h[omm]e=man=पुरुष ; c[omm]e=like, as=जस्तै
# consonants:ch
[ch]ien=dog=कुकुर ; [ch]eval=horse=घोडा ; [ch]ambre=bedroom=सुत्ने कोठा ; [ch]emise=shirt=कमिज ; [ch]ercher=to look for=खोज्नु ; mar[ch]é=market=बजार ; va[ch]e=cow=गाई ; dou[ch]e=shower=स्नान ; ri[ch]e=rich=धनी ; [ch]er=expensive=महँगो ; [ch]anter=to sing=गाउनु ; bou[ch]e=mouth=मुख
# consonants:ph
élé[ph]ant=elephant=हात्ती ; dau[ph]in=dolphin=डल्फिन ; al[ph]abet=alphabet=वर्णमाला ; géogra[ph]ie=geography=भूगोल ; [ph]ysique=physics=भौतिकशास्त्र ; or[ph]elin=orphan=टुहुरो ; paragra[ph]e=paragraph=अनुच्छेद ; [ph]iloso[ph]ie=philosophy=दर्शन ; [ph]are=lighthouse, headlight=बत्ती
# consonants:th
ma[th]ématiques=mathematics=गणित ; [th]ème=theme=विषय ; [th]on=tuna=टुना माछा ; [th]ermomètre=thermometer=थर्मोमिटर ; sympa[th]ique=friendly=मिलनसार ; mé[th]ode=method=तरिका ; ca[th]édrale=cathedral=ठूलो गिर्जाघर ; ry[th]me=rhythm=लय ; a[th]lète=athlete=खेलाडी ; pa[th]ologie=disease=रोग
# consonants:gn
monta[gn]es=mountains=हिमाल, पहाडहरू ; champi[gn]on=mushroom=च्याउ ; si[gn]er=to sign=सही गर्नु ; si[gn]e=sign=चिन्ह ; a[gn]eau=lamb=भेडाको पाठो ; accompa[gn]er=to go with=साथ जानु ; Allema[gn]e=Germany=जर्मनी ; Espa[gn]e=Spain=स्पेन ; oi[gn]on=onion=प्याज ; ma[gn]ifique=wonderful=भव्य ; soi[gn]er=to treat, to care for=उपचार गर्नु ; pei[gn]er=to comb=कपाल कोर्नु
# consonants:qu
[qu]inze=fifteen=पन्ध्र ; [qu]el=which=कुन ; [qu]oi=what=के ; pour[qu]oi=why=किन ; ban[qu]e=bank=बैंक ; prati[qu]er=to practise=अभ्यास गर्नु ; [qu]artier=neighbourhood=टोल ; bouti[qu]e=shop=पसल ; cin[qu]ante=fifty=पचास ; [qu]itter=to leave=छोड्नु ; é[qu]ipe=team=टोली ; uni[qu]e=unique=एक मात्र
# consonants:ca · co · cu
[ca]rte=card, map=कार्ड, नक्सा ; [co]mbien=how much=कति ; [cu]isine=kitchen=भान्सा ; [co]ca=cola=कोक ; [ca]nadien=Canadian=क्यानेडियन ; [co]rps=body=शरीर ; [co]u=neck=घाँटी ; [cu]rieux=curious=जिज्ञासु ; do[c]teur=doctor=डाक्टर ; sa[c]=bag=झोला ; a[c]tif=active=सक्रिय ; [co]pain=friend=साथी
# consonants:ce · ci · cy
[ci]el=sky=आकाश ; [ce]rise=cherry=चेरी ; poli[ce]=police=प्रहरी ; gla[ce]=ice, ice cream=बरफ, आइसक्रिम ; [ci]tron=lemon=कागती ; méde[ci]n=doctor=डाक्टर ; servi[ce]=service=सेवा ; pharma[ci]e=pharmacy=औषधि पसल ; [cy]cle=cycle=चक्र ; dou[ce]=sweet, soft=नरम, मीठो ; spé[ci]al=special=विशेष ; [ce]rtain=certain=निश्चित
# consonants:ça · ço · çu
fa[ça]de=front of a building=घरको अगाडिको भाग ; gla[ço]n=ice cube=बरफको टुक्रा ; fa[ço]n=way, manner=तरिका ; commen[ça]nt=starting=सुरु गर्दै ; dé[çu]=disappointed=निराश ; balan[ço]ire=swing=पिङ ; ma[ço]n=builder=डकर्मी ; aper[çu]=overview=झलक ; rempla[ça]nt=substitute=सट्टा काम गर्ने
# consonants:ga · go · gu
[ga]rçon=boy=केटा ; [go]ût=taste=स्वाद ; [ga]uche=left=बायाँ ; ba[ga]ges=luggage=झोलाहरू ; ma[ga]sin=shop=पसल ; [go]rge=throat=घाँटी ; re[ga]rder=to look at, to watch=हेर्नु ; an[go]isse=anxiety=चिन्ता ; [ga]nt=glove=पन्जा ; [gr]is=grey=खैरो ; [gl]ace=ice cream=आइसक्रिम ; ai[gu]=sharp, acute=तिखो
# consonants:ge · gi · gy
oran[ge]=orange=सुन्तला ; villa[ge]=village=गाउँ ; â[ge]=age=उमेर ; [ge]ns=people=मानिसहरू ; [ge]ntil=kind=दयालु ; [gi]rafe=giraffe=जिराफ ; nei[ge]=snow=हिउँ ; pla[ge]=beach=समुद्र किनार ; froma[ge]=cheese=चिज ; ar[ge]nt=money=पैसा ; étran[ge]r=foreigner, foreign=विदेशी ; lo[gi]que=logical=तार्किक
# consonants:gea · geo
bour[geo]n=bud=कोपिला ; rou[geo]le=measles=दादुरा ; ven[gea]nce=revenge=बदला ; oran[gea]des=orange drinks=सुन्तलाको रसहरू ; plon[geo]n=dive=डुबुल्की ; [geô]le=jail (old word)=जेल ; plon[geo]ir=diving board=हाम फाल्ने पाटी ; obli[gea]nt=helpful=सहयोगी ; nous chan[geo]ns=we change=हामी फेर्छौँ
# consonants:gue · gui
[gui]de=guide=मार्गदर्शक ; fati[gué]=tired=थकित ; va[gue]=wave=छाल ; lon[gue]=long (feminine)=लामो ; collè[gue]=colleague=सहकर्मी ; dro[gue]=drug=लागुपदार्थ ; fi[gue]=fig=अञ्जीर ; [gué]rir=to heal=निको हुनु; nari[gui]lé=water pipe=हुक्का ; catalo[gue]=catalogue=सूची
# consonants:vowel + s + vowel
cui[s]ine=kitchen=भान्सा ; voi[s]in=neighbour=छिमेकी ; cou[s]in=cousin=दाजुभाइ नाताको ; u[s]ine=factory=कारखाना ; cho[s]e=thing=कुरा ; oi[s]eau=bird=चरा ; fri[s]er=to curl=घुमाउरो पार्नु ; mu[s]ée=museum=सङ्ग्रहालय ; mu[s]ique=music=सङ्गीत ; ro[s]é=pinkish=गुलाबी ; rai[s]in=grape=अङ्गुर ; sai[s]on=season=ऋतु
# consonants:ss
de[ss]ert=dessert=मिठाई ; a[ss]iette=plate=थाल ; chau[ss]ure=shoe=जुत्ता ; fini[ss]ez=finish!=सक्नुहोस् ; profe[ss]eur=teacher=शिक्षक ; adre[ss]e=address=ठेगाना ; cla[ss]eur=binder=फाइल ; cui[ss]e=thigh=तिघ्रा ; me[ss]age=message=सन्देश ; impo[ss]ible=impossible=असम्भव ; gro[ss]e=big (feminine)=ठूली, मोटी ; pa[ss]er=to pass, to spend time=बिताउनु
# consonants:sc
[sc]ène=scene=दृश्य ; [sc]ie=saw (tool)=आरा ; adole[sc]ent=teenager=किशोर ; di[sc]ipline=discipline=अनुशासन ; con[sc]ience=conscience, awareness=चेतना ; fa[sc]inant=fascinating=मोहक ; [sc]ientifique=scientific, scientist=वैज्ञानिक ; de[sc]ente=way down, slope=ओरालो ; pi[sc]ines=swimming pools=पौडी पोखरीहरू ; con[sc]ient=aware=सचेत ; [sc]énario=script=पटकथा
# consonants:double letters
ba[ll]e=small ball=सानो बल ; a[ss]ez=enough=पुग्ने ; pe[rr]on=steps at a door=ढोकाको सिँढी ; ho[mm]e=man=पुरुष ; po[mm]e=apple=स्याउ ; be[ll]e=beautiful (feminine)=सुन्दर ; te[rr]e=earth=पृथ्वी, माटो ; ve[rr]e=glass=गिलास ; a[tt]endre=to wait=पर्खनु ; co[mm]encer=to start=सुरु गर्नु ; di[ff]icile=difficult=गाह्रो ; su[pp]ort=support=आधार
# consonants:x
e[x]ercice=exercise=अभ्यास ; e[x]emple=example=उदाहरण ; te[x]te=text=पाठ ; e[x]pliquer=to explain=बुझाउनु ; e[x]act=exact=ठ्याक्कै ; di[x]=ten=दश ; si[x]ième=sixth=छैटौँ ; voi[x]=voice=आवाज ; choi[x]=choice=रोजाइ ; heureu[x]=happy=खुसी ; mi[x]te=mixed=मिश्रित ; e[x]cellent=excellent=उत्कृष्ट
# consonants:h
[h]abiter=to live=बस्नु ; [h]istoire=story, history=कथा, इतिहास ; [h]uit=eight=आठ ; [h]aut=high=अग्लो ; [h]erbe=grass=घाँस ; [h]uile=oil=तेल ; [h]umide=damp=ओसिलो ; [h]aricot=bean=सिमी ; [h]ockey=hockey=हकी ; [h]onnête=honest=इमानदार ; ca[h]ier=notebook=कापी ; [h]abitude=habit=बानी
# endings:ille
gent[ille]=kind (feminine)=दयालु ; van[ille]=vanilla=भ्यानिला ; past[ille]=lozenge, tablet=चक्की ; chev[ille]=ankle=गोलीगाँठो ; gr[ille]=grid, gate=जाली ; qu[ille]=bowling pin=बलिङको खम्बा ; br[ill]er=to shine=चम्कनु ; béqu[ille]=crutch=बैसाखी ; hab[ill]er=to dress=लुगा लगाइदिनु ; cu[ill]ère=spoon=चम्चा ; céd[ille]=cedilla=ç को अङ्कुसे ; fam[ill]es=families=परिवारहरू
# endings:ail · aille
ém[ail]=enamel=इनामेल; p[aille]=straw=पराल ; méd[aille]=medal=पदक ; vol[aille]=poultry=कुखुरा जातका चरा ; trav[aill]er=to work=काम गर्नु ; b[ail]=lease=घरभाडा सम्झौता ; c[aill]ou=pebble=सानो ढुङ्गा ; évent[ail]=fan=पङ्खा; port[ail]=gate=मूल ढोका ; m[aill]ot=jersey, swimsuit=जर्सी, पौडी लुगा
# endings:eil · eille
par[eil]=the same=उस्तै ; rév[eil]=alarm clock=अलार्म घडी ; somm[eil]=sleep=निद्रा ; appar[eil]=device=यन्त्र ; v[eille]=the day before=अघिल्लो दिन ; ab[eille]=bee=मौरी ; corb[eille]=basket=टोकरी ; m[eill]eur=better, best=अझ राम्रो ; vi[eille]=old (feminine)=बूढी ; ort[eil]=toe=खुट्टाको औँला ; rév[eill]er=to wake=उठाउनु ; surv[eill]er=to watch over=निगरानी गर्नु
# endings:euil · euille
écur[euil]=squirrel=लोखर्के ; s[euil]=threshold=सँघार ; d[euil]=mourning=शोक ; chèvref[euille]=honeysuckle=एउटा फूल ; [œil]=eye=आँखा ; acc[ueil]=reception, welcome=स्वागत ; f[euill]et=sheet, leaflet=पाना ; rec[ueil]=collection=सङ्ग्रह ; f[euille]s=leaves=पातहरू ; faut[euil]s=armchairs=आरामकुर्सीहरू
# endings:ouille
n[ouille]=noodle=चाउचाउ ; r[ouille]=rust=खिया ; f[ouille]=search=खानतलासी ; ratat[ouille]=vegetable stew=तरकारीको परिकार ; b[ouill]oire=kettle=पानी उमाल्ने भाँडो ; m[ouill]é=wet=भिजेको ; br[ouill]ard=fog=कुहिरो ; br[ouill]on=rough draft=मस्यौदा ; f[ouill]er=to search=खानतलासी गर्नु ; b[ouill]on=broth=झोल ; gren[ouille]s=frogs=भ्यागुताहरू
# endings:tion
na[tion]=nation=राष्ट्र ; ac[tion]=action=कार्य ; addi[tion]=bill, sum=बिल, जोड ; réserva[tion]=booking=बुकिङ ; prononcia[tion]=pronunciation=उच्चारण ; forma[tion]=training=तालिम ; immigra[tion]=immigration=अध्यागमन ; conversa[tion]=conversation=कुराकानी ; éduca[tion]=education=शिक्षा ; invita[tion]=invitation=निम्तो ; situa[tion]=situation=अवस्था
# endings:sion
vi[sion]=vision=दृष्टि ; conclu[sion]=conclusion=निष्कर्ष ; inva[sion]=invasion=आक्रमण ; explo[sion]=explosion=विस्फोट ; divi[sion]=division=भाग ; préci[sion]=precision=शुद्धता ; illu[sion]=illusion=भ्रम ; confu[sion]=confusion=अलमल ; provi[sion]s=food supplies=खानेकुराको भण्डार ; éva[sion]=escape=भाग्ने काम
# endings:er · ez
travaill[er]=to work=काम गर्नु ; aim[er]=to like, to love=मन पराउनु ; écout[er]=to listen=सुन्नु ; regard[er]=to watch=हेर्नु ; habit[er]=to live=बस्नु ; march[er]=to walk=हिँड्नु ; pay[er]=to pay=तिर्नु ; vous av[ez]=you have=तपाईंसँग छ ; vous habit[ez]=you live=तपाईं बस्नुहुन्छ ; écout[ez]=listen!=सुन्नुहोस् ; ass[ez]=enough=पुग्ने ; premi[er]=first=पहिलो
# endings:et
tick[et]=ticket=टिकट ; paqu[et]=parcel=पोको ; bouqu[et]=bouquet=फूलको गुच्छा ; robin[et]=tap=धारा ; obj[et]=object=वस्तु ; suj[et]=subject=विषय ; buff[et]=buffet=बुफे ; cad[et]=younger=कान्छो ; gil[et]=vest=इस्टकोट ; compl[et]=full, complete=भरिएको ; fil[et]=fillet, net=जाली, मासुको टुक्रा ; secr[et]=secret=गोप्य
# endings:-ent
ils aim[ent]=they like=उनीहरू मन पराउँछन् ; elles travaill[ent]=they work (women)=उनीहरू काम गर्छन् ; ils écout[ent]=they listen=उनीहरू सुन्छन् ; elles regard[ent]=they watch (women)=उनीहरू हेर्छन् ; ils march[ent]=they walk=उनीहरू हिँड्छन् ; ils jou[ent]=they play=उनीहरू खेल्छन् ; elles arriv[ent]=they arrive (women)=उनीहरू आइपुग्छन् ; ils pay[ent]=they pay=उनीहरू तिर्छन् ; ils cherch[ent]=they look for=उनीहरू खोज्छन् ; elles chant[ent]=they sing (women)=उनीहरू गाउँछन् ; ils finiss[ent]=they finish=उनीहरू सक्छन्
# endings:eur
doct[eur]=doctor=डाक्टर ; fact[eur]=postman=हुलाकी ; coiff[eur]=hairdresser=कपाल काट्ने ; serv[eur]=waiter=वेटर ; direct[eur]=director=निर्देशक ; ordinat[eur]=computer=कम्प्युटर ; ascens[eur]=lift=लिफ्ट ; p[eur]=fear=डर ; fl[eur]=flower=फूल ; act[eur]=actor=अभिनेता ; val[eur]=value=मूल्य
# endings:eux · euse
génér[eux]=generous (man)=उदार ; génér[euse]=generous (woman)=उदार (महिला) ; séri[euse]=serious (woman)=गम्भीर (महिला) ; curi[eux]=curious (man)=जिज्ञासु ; curi[euse]=curious (woman)=जिज्ञासु (महिला) ; danger[eux]=dangerous=खतरनाक ; danger[euse]=dangerous (feminine)=खतरनाक (स्त्री.) ; vend[euse]=saleswoman=बिक्रेता महिला ; serv[euse]=waitress=महिला वेटर ; coiff[euse]=hairdresser (woman)=महिला केशसज्जाकार ; délici[eux]=delicious=स्वादिष्ट ; amour[eux]=in love=प्रेममा परेको
# endings:oir · oire
v[oir]=to see=देख्नु ; b[oire]=to drink=पिउनु ; dev[oir]=must, homework=पर्नु, गृहकार्य ; sav[oir]=to know=जान्नु ; pouv[oir]=can, to be able=सक्नु ; mir[oir]=mirror=ऐना ; coul[oir]=corridor=करिडोर ; tir[oir]=drawer=दराज ; mém[oire]=memory=सम्झना ; cr[oire]=to believe=विश्वास गर्नु ; vict[oire]=victory=विजय ; p[oire]=pear=नासपाती
# endings:ment
vête[ment]=piece of clothing=लुगा ; médica[ment]=medicine=औषधि ; docu[ment]=document=कागजात ; loge[ment]=housing=बासस्थान ; paie[ment]=payment=भुक्तानी ; douce[ment]=gently, slowly=बिस्तारै ; facile[ment]=easily=सजिलै ; heureuse[ment]=luckily=भाग्यवश ; change[ment]=change=परिवर्तन ; bâti[ment]=building=भवन ; seule[ment]=only=मात्र ; vrai[ment]=really=साँच्चै
# endings:age
from[age]=cheese=चिज ; mess[age]=message=सन्देश ; im[age]=picture=तस्बिर ; p[age]=page=पाना ; ét[age]=floor, storey=तला ; pl[age]=beach=समुद्र किनार ; mari[age]=wedding=बिहे ; bag[age]=luggage=झोला ; nu[age]=cloud=बादल ; chauff[age]=heating=तताउने प्रणाली ; or[age]=storm=आँधी ; vis[age]=face=अनुहार
# endings:ique
fantast[ique]=fantastic=अद्भुत ; électr[ique]=electric=बिजुलीको ; polit[ique]=politics=राजनीति ; un[ique]=unique=एक मात्र ; sympath[ique]=friendly=मिलनसार ; bout[ique]=shop=पसल ; Belg[ique]=Belgium=बेल्जियम ; Mex[ique]=Mexico=मेक्सिको ; class[ique]=classical=शास्त्रीय ; techn[ique]=technical=प्राविधिक ; phys[ique]=physics=भौतिकशास्त्र ; plast[ique]=plastic=प्लास्टिक
# endings:ette · elle
bagu[ette]=French bread=लामो पाउरोटी ; assi[ette]=plate=थाल ; cigar[ette]=cigarette=चुरोट ; chauss[ette]=sock=मोजा ; rec[ette]=recipe=पकाउने विधि ; omel[ette]=omelette=अमलेट ; n[ette]=clear (feminine)=प्रस्ट ; pub[elle]=dustbin=फोहोर फाल्ने भाँडो; qu[elle]=which (feminine)=कुन ; éch[elle]=ladder=भर्‍याङ ; mademois[elle]=miss=सुश्री ; natur[elle]=natural (feminine)=प्राकृतिक
# endings:al → aux
anim[al]=animal=जनावर ; anim[aux]=animals=जनावरहरू ; hôpit[al]=hospital=अस्पताल ; hôpit[aux]=hospitals=अस्पतालहरू ; génér[al]=general=सामान्य ; génér[aux]=general (plural)=सामान्य (बहु.) ; loc[al]=local=स्थानीय ; loc[aux]=local (plural)=स्थानीय (बहु.) ; nation[al]=national=राष्ट्रिय ; nation[aux]=national (plural)=राष्ट्रिय (बहु.) ; norm[al]=normal=सामान्य ; norm[aux]=normal (plural)=सामान्य (बहु.)
# joins:je → j'
[j'ar]rive=I am coming=म आउँदै छु ; [j'é]tudie=I study=म पढ्छु ; [j'ou]vre=I open=म खोल्छु ; [j'a]chète=I buy=म किन्छु ; [j'es]père=I hope=म आशा गर्छु ; [j'en]tends=I hear=म सुन्छु ; [j'a]ttends=I am waiting=म पर्खंदै छु ; [j'é]cris=I write=म लेख्छु ; [j'ou]blie=I forget=म बिर्सन्छु ; [j'u]tilise=I use=म प्रयोग गर्छु
# joins:le / la → l'
[l'ar]gent=the money=पैसा ; [l'en]fant=the child=बच्चा ; [l'heu]re=the hour, the time=समय ; [l'hô]pital=the hospital=अस्पताल ; [l'hi]ver=the winter=जाडो ; [l'a]dresse=the address=ठेगाना ; [l'o]range=the orange=सुन्तला ; [l'é]té=the summer=गर्मी ; [l'hom]me=the man=पुरुष ; [l'i]dée=the idea=विचार ; [l'au]tobus=the bus=बस
# joins:ne → n'
je [n'ha]bite pas ici=I do not live here=म यहाँ बस्दिनँ ; elle [n'a] pas faim=she is not hungry=उसलाई भोक लागेको छैन ; il [n'y] a pas de bus=there is no bus=बस छैन ; tu [n'é]coutes pas=you are not listening=तिमी सुन्दैनौ ; nous [n'a]vons pas de voiture=we do not have a car=हामीसँग गाडी छैन ; ce [n'es]t pas grave=it does not matter=केही फरक पर्दैन ; je [n'en]tends rien=I hear nothing=म केही सुन्दिनँ ; il [n'ou]vre pas=it does not open=यो खुल्दैन
# joins:ce → c'
[c'es]t cher=it is expensive=यो महँगो छ ; [c'es]t facile=it is easy=यो सजिलो छ ; [c'es]t fini=it is finished=सकियो ; [c'es]t combien ?=how much is it?=यो कति हो? ; [c'es]t vrai=it is true=यो साँचो हो ; [c'es]t un ami=he is a friend=ऊ साथी हो ; [c'é]tait facile=it was easy=यो सजिलो थियो ; [c'es]t ma sœur=this is my sister=यो मेरी दिदी/बहिनी हो
# joins:de → d'
une bouteille [d'eau]=a bottle of water=एक बोतल पानी ; un peu [d'ar]gent=a little money=अलिकति पैसा ; pas [d'en]fants=no children=बच्चा छैन ; je viens [d'A]sie=I come from Asia=म एसियाबाट आएको हुँ ; la carte [d'i]dentité=the identity card=परिचयपत्र ; un numéro [d'ur]gence=an emergency number=आपतकालीन नम्बर ; trop [d'hui]le=too much oil=धेरै तेल ; la salle [d'at]tente=the waiting room=प्रतीक्षालय ; un ticket [d'au]tobus=a bus ticket=बसको टिकट
# joins:que → qu'
est-ce [qu'e]lle vient ?=is she coming?=के उनी आउँदै छिन्? ; je pense [qu'i]l pleut=I think it is raining=मलाई लाग्छ पानी पर्दै छ ; parce [qu'i]l est malade=because he is ill=किनभने ऊ बिरामी छ ; jus[qu'à] lundi=until Monday=सोमबारसम्म ; [qu'a]vez-vous ?=what is wrong?=तपाईंलाई के भयो? ; est-ce [qu'on] mange ?=shall we eat?=खाऔँ? ; plus grand [qu'u]n chat=bigger than a cat=बिरालोभन्दा ठूलो ; je sais [qu'e]lle a raison=I know she is right=मलाई थाहा छ उनी ठिक छिन्
# joins:si → s'
[s'i]l vient=if he comes=ऊ आयो भने ; [s'i]l te plaît=please (to a friend)=कृपया (साथीलाई) ; [s'i]l fait beau=if the weather is nice=मौसम राम्रो भयो भने ; [s'i]ls veulent=if they want=उनीहरू चाहन्छन् भने ; [s'i]l y a un problème=if there is a problem=समस्या भयो भने ; [si o]n mange=if we eat=हामीले खायौँ भने ; [si e]lle veut=if she wants=उनी चाहन्छिन् भने
# joins:à + le → au
[au] bureau=at the office=कार्यालयमा ; [au] restaurant=at the restaurant=रेस्टुरेन्टमा ; [au] cinéma=at the cinema=सिनेमा हलमा ; [au] parc=in the park=पार्कमा ; [au] téléphone=on the phone=फोनमा ; [au] Népal=in Nepal=नेपालमा ; [au] Québec=in Quebec=क्युबेकमा ; un pain [au] chocolat=a chocolate pastry=चकलेट रोटी ; je parle [au] médecin=I talk to the doctor=म डाक्टरसँग कुरा गर्छु ; [au] revoir=goodbye=फेरि भेटौँला
# joins:à + les → aux
[aux] enfants=to the children=बच्चाहरूलाई ; [aux] urgences=at the emergency room=आपतकालीन कक्षमा ; [aux] parents=to the parents=आमाबुबालाई ; [aux] Pays-Bas=in the Netherlands=नेदरल्यान्ड्समा ; une tarte [aux] pommes=an apple pie=स्याउको पाई ; je réponds [aux] questions=I answer the questions=म प्रश्नको जवाफ दिन्छु ; j'ai mal [aux] dents=my teeth hurt=मेरो दाँत दुख्छ ; [aux] amis=to the friends=साथीहरूलाई
# joins:de + le → du
[du] lait=some milk=दूध ; [du] riz=some rice=भात, चामल ; [du] café=some coffee=कफी ; le numéro [du] client=the customer's number=ग्राहकको नम्बर ; à côté [du] marché=next to the market=बजारको छेउमा ; je viens [du] Népal=I come from Nepal=म नेपालबाट आएको हुँ ; la porte [du] garage=the garage door=ग्यारेजको ढोका ; [du] fromage=some cheese=चिज ; en face [du] parc=opposite the park=पार्कको अगाडि
# joins:de + les → des
[des] légumes=some vegetables=तरकारी ; [des] fruits=some fruit=फलफूल ; la chambre [des] enfants=the children's bedroom=बच्चाहरूको कोठा ; le prix [des] légumes=the price of vegetables=तरकारीको मूल्य ; je viens [des] États-Unis=I come from the United States=म अमेरिकाबाट आएको हुँ ; [des] amis=some friends=केही साथी ; [des] questions=some questions=केही प्रश्न ; près [des] magasins=near the shops=पसलहरूको नजिक
# joins:s · x + vowel → z
des[‿]enfants=some children=केही बच्चा ; mes[‿]amis=my friends=मेरा साथीहरू ; ils[‿]ont=they have=उनीहरूसँग छ ; trois[‿]heures=three o'clock=तीन बजे ; six[‿]ans=six years=छ वर्ष ; dix[‿]heures=ten o'clock=दश बजे ; très[‿]important=very important=धेरै महत्त्वपूर्ण ; ces[‿]hommes=these men=यी पुरुषहरू ; chez[‿]elle=at her place=उनको घरमा ; nos[‿]idées=our ideas=हाम्रा विचार
# joins:n + vowel → n
un[‿]enfant=a child=एउटा बच्चा ; un[‿]homme=a man=एक जना पुरुष ; un[‿]hôtel=a hotel=एउटा होटल ; mon[‿]ami=my friend=मेरो साथी ; ton[‿]adresse=your address=तिम्रो ठेगाना ; en[‿]été=in summer=गर्मीमा ; en[‿]avion=by plane=हवाईजहाजबाट ; on[‿]arrive=we are coming=हामी आउँदै छौँ ; aucun[‿]ami=no friend=कुनै साथी छैन ; en[‿]Inde=in India=भारतमा
# joins:t · d + vowel → t
un petit[‿]hôtel=a small hotel=सानो होटल ; c'est[‿]un ami=he is a friend=ऊ साथी हो ; quand[‿]il pleut=when it rains=पानी पर्दा ; un grand[‿]hôtel=a big hotel=ठूलो होटल ; elle est[‿]à l'école=she is at school=उनी विद्यालयमा छिन् ; vingt[‿]ans=twenty years=बीस वर्ष ; tout[‿]à l'heure=in a moment=एकै छिनमा ; c'est[‿]important=it is important=यो महत्त्वपूर्ण छ
# joins:f + ans / heures → v
il a neuf[‿]ans=he is nine=ऊ नौ वर्षको हो ; à neuf[‿]heures=at nine o'clock=नौ बजे ; vingt-neuf[‿]ans=twenty-nine years=उनन्तीस वर्ष ; trente-neuf[‿]ans=thirty-nine years=उनन्चालीस वर्ष ; il est neuf[‿]heures=it is nine o'clock=नौ बज्यो
# joins:spoken letter + vowel
pour[‿]elle=for her=उनका लागि ; avec[‿]un ami=with a friend=साथीसँग ; il[‿]est là=he is there=ऊ त्यहाँ छ ; elle[‿]habite ici=she lives here=उनी यहाँ बस्छिन् ; une[‿]école=a school=एउटा विद्यालय ; une[‿]heure=one hour=एक घण्टा ; sept[‿]ans=seven years=सात वर्ष ; par[‿]avion=by air=हवाईजहाजबाट ; quel[‿]hôtel ?=which hotel?=कुन होटल?
# joins:ma → mon
[mon] école=my school=मेरो विद्यालय ; [ton] amie=your friend (woman)=तिम्री साथी ; [son] amie=his or her friend (woman)=उसकी साथी ; [mon] équipe=my team=मेरो टोली ; [ton] adresse=your address=तिम्रो ठेगाना ; [son] histoire=his or her story=उसको कथा ; [mon] idée=my idea=मेरो विचार ; [ton] assiette=your plate=तिम्रो थाल ; [mon] enfance=my childhood=मेरो बाल्यकाल
# joins:ce → cet
[cet] été=this summer=यो गर्मी ; [cet] enfant=this child=यो बच्चा ; [cet] ami=this friend=यो साथी ; [cet] hôpital=this hospital=यो अस्पताल ; [cet] appartement=this apartment=यो अपार्टमेन्ट ; [cet] exercice=this exercise=यो अभ्यास ; [cet] emploi=this job=यो जागिर ; [cet] après-midi=this afternoon=आज दिउँसो
# joins:beau → bel
un [bel] homme=a handsome man=सुन्दर पुरुष ; un [bel] enfant=a beautiful child=सुन्दर बच्चा ; un [bel] hôtel=a beautiful hotel=सुन्दर होटल ; un [nouvel] ami=a new friend=नयाँ साथी ; un [nouvel] emploi=a new job=नयाँ जागिर ; un [nouvel] appartement=a new apartment=नयाँ अपार्टमेन्ट ; un [vieil] homme=an old man=बूढो मानिस ; un [vieil] hôtel=an old hotel=पुरानो होटल
# joins:a + il → a-t-il
y a[-t-]il une banque ?=is there a bank?=के यहाँ बैंक छ? ; a[-t-]elle faim ?=is she hungry?=के उनलाई भोक लाग्यो? ; habite[-t-]il ici ?=does he live here?=के ऊ यहाँ बस्छ? ; travaille[-t-]elle ?=does she work?=के उनी काम गर्छिन्? ; aime[-t-]il le café ?=does he like coffee?=के उसलाई कफी मन पर्छ? ; où va[-t-]il ?=where is he going?=ऊ कहाँ जाँदै छ? ; comment va[-t-]elle ?=how is she?=उनी कस्ती छिन्?
`

const cut = (l: string): Row[] => l.split(';').map((w) => w.split('=').map((x) => x.trim()) as Row)
/** combo id → more words */
export const MORE_WORDS: Record<string, Row[]> = Object.fromEntries(LIST.trim().split('\n# ').map((b) => {
  const [id, list] = b.replace(/^# /, '').split('\n')
  return [id.trim(), cut(list)]
}))
