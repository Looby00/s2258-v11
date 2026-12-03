var rf=Object.defineProperty;var of=(i,t,e)=>t in i?rf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Rc=(i,t,e)=>of(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const V11S={"meta":{"nazev":"S2258 – byt 3+kk, 2. NP – V11 kuchyň u protější stěny, WC a koupelna zvlášť (návrh)","verze":1,"jednotky":"cm","pocatek":"vnitřní roh bytu: fasáda park × vstupní stěna; osa x → ulice (délka 1250), osa y → protější stěna (šířka 582–586)","zdroje":["podklady/ (v repu)"],"odhadVyznam":"odhad: true = celý prvek je odhad/návrh; odhad: [pole…] = odhadem jsou jen vyjmenovaná pole","dvere":"pant: a|b = u začátku/konce otvoru (ve směru a→b stěny); strana: 1|-1 = kam se křídlo otevírá (kolmice (-uy,ux) × strana). Převzato z V9.","dispozice":"v11","pozn":"V11 = úpravy V10 (zadání 3. 12. 2026): kuchyň přesunutá na protější stěnu obýváku (místo komody 150), jídelní stůl blíž k pohovce, dveře do obýváku níž, velká skříň v zádveří místo botníku vlevo od vstupu, WC (vlevo) a koupelna (vpravo) zase zvlášť. Ostatní beze změny proti V10."},"obrys":{"delka":1250,"sirkaPark":582,"sirkaUlice":586.4,"sirkaUliceMerena":585,"strop":253,"spalety":240,"podhledMax":13.5,"pozn":"šikmá stěna: B(x) = 582 + 3·x/845 (dle V9; 585 naměřeno ~405 cm od ulice), u ulice dopočteno 586,4"},"steny":[{"id":"S-vstup","nazev":"obvodová – vstupní (chodba domu)","typ":"obvod","stav":"stavajici","a":[-25,-12.5],"b":[1275,-12.5],"tl":25,"odhad":["tl"],"otvory":[{"id":"O-vstup","typ":"vstup","nazev":"vstupní dveře (nové i se zárubní, otvírání otočené)","od":719,"sirka":96,"parapet":0,"vyska":197,"odhad":["vyska"],"pant":"b","strana":1,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): pant u P2, křídlo se otvírá ke stěně s rozvaděčem; botník a kabáty za otevřeným křídlem"}]},{"id":"S-soused","nazev":"obvodová – protější (šikmá)","typ":"obvod","stav":"stavajici","a":[-25,594.4],"b":[1275,599],"tl":25,"odhad":["tl"],"otvory":[]},{"id":"S-park","nazev":"fasáda – park","typ":"obvod","stav":"stavajici","a":[-12.5,0],"b":[-12.5,582],"tl":25,"odhad":["tl"],"otvory":[{"id":"O-fr","typ":"fr-okno","nazev":"francouzské okno / dveře na lodžii","od":51,"sirka":85,"parapet":6,"vyska":233,"pant":"a","strana":-1},{"id":"O-park1","typ":"okno","nazev":"okno obývák (u fr. okna)","od":136,"sirka":182,"parapet":85,"vyska":170,"odhad":["sirka"],"pozn":"JPG: kóta 188 (vnější) × poloha pilíře 318 → světlost 182 dle V9"},{"id":"O-park2","typ":"okno","nazev":"okno obývák (jídelna)","od":380,"sirka":140,"parapet":85,"vyska":170}]},{"id":"S-ulice","nazev":"fasáda – ulice","typ":"obvod","stav":"stavajici","a":[1262.5,0],"b":[1262.5,586.4],"tl":25,"odhad":["tl"],"otvory":[{"id":"O-ul1","typ":"okno","nazev":"okno ložnice 1","od":54,"sirka":207,"parapet":85,"vyska":170,"odhad":["parapet","vyska"]},{"id":"O-ul2","typ":"okno","nazev":"okno ložnice 2","od":331.4,"sirka":202,"parapet":85,"vyska":170,"odhad":["od","parapet","vyska"],"pozn":"poloha dopočtena z pilíře (D − 54 − 207 − 202 − 53)"}]},{"id":"P1","nazev":"příčka obývák | chodba + WC","typ":"pricka","stav":"nova","a":[536,0],"b":[536,583.9],"tl":10,"otvory":[{"id":"D-obyvak","typ":"dvere","nazev":"dveře obývák 80","od":180,"sirka":80,"parapet":0,"vyska":197,"odhad":["od","vyska"],"pant":"a","strana":1,"pozn":"V11 návrh 3. 12. 2026: posunuté o 135 cm níž proti V10 (otvor y 180–260, naproti dveřím do ložnice 1); úložná skříň v chodbě zrušená; pant nahoře, otevřené křídlo se opře o volnou stěnu nad dveřmi"}]},{"id":"P2","nazev":"příčka chodba + koupelna | ložnice","typ":"pricka","stav":"nova","a":[825,0],"b":[825,584.9],"tl":10,"otvory":[{"id":"D-loz1","typ":"dvere","nazev":"dveře ložnice 1","od":167,"sirka":80,"parapet":0,"vyska":197,"odhad":["vyska"],"pant":"b","strana":-1},{"id":"D-loz2","typ":"dvere","nazev":"dveře ložnice 2","od":280,"sirka":80,"parapet":0,"vyska":197,"odhad":["vyska"],"pant":"a","strana":-1}]},{"id":"P3","nazev":"příčka ložnice 1 | ložnice 2","typ":"pricka","stav":"nova","a":[830,266],"b":[1250,266],"tl":10,"otvory":[]},{"id":"P4","nazev":"příčka chodba | WC + koupelna","typ":"pricka","stav":"nova","a":[541,375],"b":[820,375],"tl":10,"otvory":[{"id":"D-wc","typ":"dvere","nazev":"dveře WC 70","od":15,"sirka":70,"parapet":0,"vyska":197,"odhad":["vyska"],"pant":"a","strana":-1,"pozn":"V11 návrh 3. 12. 2026: jako V9 – otvírání ven do chodby"},{"id":"D-koup","typ":"dvere","nazev":"dveře koupelna 80","od":110,"sirka":80,"parapet":0,"vyska":197,"odhad":["od","vyska"],"pant":"a","strana":-1,"pozn":"V11 návrh 3. 12. 2026: otvírání ven do chodby (jako V9/V10), 5 cm od příčky P5"}]},{"id":"P5","nazev":"příčka WC | koupelna","typ":"pricka","stav":"nova","a":[641,380],"b":[641,584.3],"tl":10,"otvory":[],"pozn":"V11 návrh 3. 12. 2026: vrácená z V9 (WC vlevo, koupelna vpravo)"}],"mistnosti":[{"id":"1.01","nazev":"Obývací pokoj + KK","poly":[[0,0],[531,0],[531,583.9],[0,582]]},{"id":"1.02","nazev":"Zádveří","poly":[[541,0],[820,0],[820,130],[541,130]],"pozn":"hranice zádveří/chodba je jen myšlená čára (V9)"},{"id":"1.03","nazev":"Chodba","poly":[[541,130],[820,130],[820,370],[541,370]]},{"id":"1.04","nazev":"Ložnice","poly":[[830,0],[1250,0],[1250,261],[830,261]]},{"id":"1.05","nazev":"Ložnice 2 / pracovna","poly":[[830,271],[1250,271],[1250,586.4],[830,584.9]]},{"id":"1.06","nazev":"Koupelna","poly":[[646,380],[820,380],[820,584.9],[646,584.3]],"mokra":true,"pozn":"V11 návrh 3. 12. 2026: koupelna zvlášť (vpravo)"},{"id":"1.07","nazev":"WC","poly":[[541,380],[636,380],[636,516.3],[541,515.9]],"mokra":true,"pozn":"V11 návrh 3. 12. 2026: WC zvlášť (vlevo), rozměr dle V9"}],"pevne":[{"id":"sachta","typ":"sachta","nazev":"instalační šachta (odpady, voda, digestoř, plyn)","x":541,"y":515.9,"w":95,"h":68,"vyska":253,"pozn":"JPG: 95 × 68, 614 od uliční fasády"},{"id":"stoup-park","typ":"stoupacka","nazev":"stoupačky topení – park","x":0,"y":333,"w":17,"h":13,"vyska":253},{"id":"stoup-ulice","typ":"stoupacka","nazev":"stoupačky topení – ulice","x":1227,"y":307.4,"w":23,"h":13,"vyska":253,"odhad":["y"],"pozn":"JPG: 266 od spodní stěny"},{"id":"rad-park1","typ":"radiator","nazev":"radiátor obývák 120","x":8,"y":178,"w":14,"h":120,"vyska":60,"odhad":["vyska","w"]},{"id":"rad-park2","typ":"radiator","nazev":"radiátor jídelna 39","x":8,"y":432,"w":14,"h":39,"vyska":60,"odhad":["vyska","w"]},{"id":"rad-ul1","typ":"radiator","nazev":"radiátor ložnice 1 – 133","x":1231,"y":110,"w":14,"h":133,"vyska":60,"odhad":["vyska","w"]},{"id":"rad-ul2","typ":"radiator","nazev":"radiátor ložnice 2 – 88","x":1231,"y":382.4,"w":14,"h":88,"vyska":60,"odhad":["vyska","w"]},{"id":"lodzie","typ":"lodzie","nazev":"lodžie 567 × 126 (103 k zábradlí)","x":-151,"y":15,"w":126,"h":567,"vyska":0}],"nabytek":[{"id":"N1","typ":"skrin","nazev":"TV stolek (lowboard) 180 × 40","x":5,"y":5,"w":300,"h":40,"vyska":45,"pozn":"místo původní TV stěny z V9; rozměr 180 × 40 × 45 = zadání Milana (~), poloha převzata z V9"},{"id":"N38","typ":"tv","nazev":"TV 55″ na stěně","x":89,"y":0,"w":122,"h":6,"vyska":69,"odVysky":100,"odhad":true,"pozn":"55″ 16:9 = 121,8 × 68,5 cm (dopočet z úhlopříčky), spodní hrana 100 cm, vystředěno nad stolkem – návrh"},{"id":"N2","typ":"stul","nazev":"konferenční stolek","x":92,"y":114,"w":100,"h":55,"vyska":45,"odhad":["vyska"]},{"id":"N3","typ":"pohovka","nazev":"pohovka 220","x":55,"y":203,"w":240,"h":95,"vyska":85,"barva":"#8f9aa8","odhad":["vyska","barva"]},{"id":"N4","typ":"stul","nazev":"jídelní stůl 160 × 90","x":95,"y":340,"w":160,"h":90,"vyska":75,"odhad":["vyska"],"pozn":"V11 návrh 3. 12. 2026: posunutý k pohovce a o 50 cm ke středu (osa = osa pohovky); k opěradlu pohovky 42 cm, k lince 92 cm – kompromis, viz kontroly"},{"id":"N5","typ":"zidle","nazev":"židle","x":107,"y":302,"w":36,"h":35,"vyska":90,"odhad":["vyska"]},{"id":"N6","typ":"zidle","nazev":"židle","x":107,"y":433,"w":36,"h":35,"vyska":90,"odhad":["vyska"]},{"id":"N7","typ":"zidle","nazev":"židle","x":157,"y":302,"w":36,"h":35,"vyska":90,"odhad":["vyska"]},{"id":"N8","typ":"zidle","nazev":"židle","x":157,"y":433,"w":36,"h":35,"vyska":90,"odhad":["vyska"]},{"id":"N9","typ":"zidle","nazev":"židle","x":207,"y":302,"w":36,"h":35,"vyska":90,"odhad":["vyska"]},{"id":"N10","typ":"zidle","nazev":"židle","x":207,"y":433,"w":36,"h":35,"vyska":90,"odhad":["vyska"]},{"id":"N11","typ":"skrin","nazev":"komoda 150","x":491,"y":270,"w":40,"h":150,"vyska":85,"odhad":["vyska","x","y"],"predni":"x-","pozn":"V11 návrh 3. 12. 2026: z protější stěny (tam je teď kuchyň) přesunutá na uvolněnou příčku P1 pod dveře do obýváku – poloha návrh"},{"id":"N12","typ":"kreslo","nazev":"křeslo","x":217,"y":118,"w":80,"h":80,"vyska":80,"barva":"#8f9aa8","odhad":["vyska","barva"]},{"id":"N13","typ":"linka","nazev":"kuchyňská linka 450 × 60","x":81,"y":522.3,"w":450,"h":60,"vyska":90,"odhad":["vyska","kuchyn","horni","moduly"],"predni":"y-","pozn":"V11 návrh 3. 12. 2026: linka přesunutá z příčky P1 na protější stěnu obýváku (místo komody 150), pravý konec v rohu u P1 → lednice a spíž v rohu u šachty, dřez ~1,5 m od šachty. Pořadí modulů zleva doprava beze změny proti V10. půdorys 450 × 60 z V9 (tam ještě IKEA); pořadí podle Moniky 23. 11. 2026 – od obvodové stěny u stoupačky: lednice, spíž, dřez, myčka (za myčkou nejdou trubky), zbytek návrh; rozdělení na moduly, horní řada a výšky korpusů jsou návrh – finál Nobilia Easy Slim / LISA ze SIKO (leden 2027)","moduly":[{"sirka":60,"typ":"dvirka","nazev":"příprava"},{"sirka":60,"typ":"trouba","naDesce":"varna-deska","nazev":"varná deska + trouba"},{"sirka":60,"typ":"zasuvky","nazev":"příprava"},{"sirka":60,"typ":"mycka","nazev":"myčka"},{"sirka":60,"typ":"drez","nazev":"dřez"},{"sirka":30,"typ":"zasuvky","nazev":"zásuvky"},{"sirka":60,"typ":"vysoka-skrin","nazev":"spíž"},{"sirka":60,"typ":"vysoka-lednice","nazev":"lednice"}],"horni":[{"sirka":60,"typ":"skrinka"},{"sirka":60,"typ":"digestor","nazev":"digestoř"},{"sirka":60,"typ":"skrinka"},{"sirka":60,"typ":"otevrena-police","nazev":"police"},{"sirka":60,"typ":"skrinka"},{"sirka":30,"typ":"skrinka"}],"kuchyn":{"sokl":10,"deska":3.8,"horniOd":145,"horniVyska":70,"horniHloubka":35,"vysoka":215,"zastena":true,"led":true}},{"id":"N14","typ":"skrin","nazev":"botník za vstupními dveřmi (zavěšený) 24 × 120","x":796,"y":5,"w":24,"h":120,"vyska":90,"odhad":true,"odVysky":30,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): za otevřeným křídlem zbývá 30 cm k P2 → hloubka 24; pod ním 30 cm na vysavač – ověřit, že se vejde"},{"id":"N15","typ":"stul","nazev":"lavice / taburet","x":790,"y":130,"w":30,"h":30,"vyska":45,"odhad":["vyska"]},{"id":"N17","typ":"skrin","nazev":"skříňka zádveří hl. 35","x":466,"y":5,"w":60,"h":35,"vyska":240,"odhad":true,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): hloubka 35 (modul), mezi ní a dveřmi do obýváku 10 cm odsazení"},{"id":"N26","typ":"skrin","nazev":"šatní skříň ložnice 1","x":835,"y":5,"w":60,"h":140,"vyska":240,"odhad":["vyska"]},{"id":"N27","typ":"postel","nazev":"postel 160 × 200","x":1000,"y":5,"w":160,"h":200,"vyska":50,"odhad":["vyska"]},{"id":"N28","typ":"nocni-stolek","nazev":"noční stolek","x":958,"y":5,"w":37,"h":40,"vyska":50,"odhad":["vyska"]},{"id":"N29","typ":"nocni-stolek","nazev":"noční stolek","x":1165,"y":5,"w":37,"h":40,"vyska":50,"odhad":["vyska"]},{"id":"N39","typ":"skrin","nazev":"věšák na kabáty nad botníkem","x":812,"y":30,"w":8,"h":95,"vyska":10,"odVysky":165,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): začíná až u y 30, aby nebránil rozvaděči; kabáty přečnívají 30–40 cm → mohou bránit otevření křídla na 90°, ověřit","odhad":true},{"id":"N18","typ":"predstena","nazev":"předstěna WC (Geberit) na líci šachty","x":541,"y":497.9,"w":95,"h":18,"vyska":120,"pozn":"V11 návrh 3. 12. 2026: jako V9 – na horním líci šachty, odpad mísy rovnou do šachty","odhad":true,"predni":"y-"},{"id":"N19","typ":"wc","nazev":"WC mísa závěsná","x":570.5,"y":444.9,"w":36,"h":53,"vyska":42,"predni":"y-","odhad":["vyska","w","h"],"pozn":"V11 návrh 3. 12. 2026: jako V9, vyložení 53 cm (reálná mísa dle revize Astra) → před mísou jen 65 cm, kontrola chce 80"},{"id":"N21","typ":"sprcha","nazev":"sprcha 90 × 90, plochá vanička zvednutá ~12 cm","x":730,"y":494.6,"w":90,"h":90,"vyska":200,"odVysky":12,"pozn":"V11 návrh 3. 12. 2026: beze změny proti V10 (roh P2 × stěna k sousedovi). V10 návrh 29. 11. 2026 (konzultace Monika): na místě pračky z V9; pevný díl na straně umyvadla + otvíravé dveře na pantech do koupelny (model kreslí čtvrtkruh); spád k šachtě","odhad":true,"predni":"x-"},{"id":"N41","typ":"sedatko","nazev":"sklápěcí sedátko ve sprše","x":752,"y":539.6,"w":35,"h":45,"vyska":5,"odVysky":45,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): na P2 – betonová stěna u sprchy NENÍ (P2 i P4 jsou nové příčky) → výztuha / Porfix 150, k ověření u Fryče","odhad":true},{"id":"N23","typ":"pracka","nazev":"pračka + sušička (věž)","x":646,"y":524.3,"w":60,"h":60,"vyska":170,"predni":"y-","odhad":["x","y"],"pozn":"V11 návrh 3. 12. 2026: v levém dolním rohu koupelny u P5, odpad krátce přes P5 do šachty"},{"id":"N24","typ":"umyvadlo","nazev":"umyvadlo 50 × 40 na P2","x":780,"y":416,"w":40,"h":50,"vyska":85,"predni":"x-","pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): kde byl žebřík; šířka 50 je maximum, aby nezasáhlo před mísu","odhad":true},{"id":"N25","typ":"zebrik","nazev":"topný žebřík (elektrický?)","x":738,"y":380,"w":80,"h":8,"vyska":150,"odVysky":60,"pozn":"V11 návrh 3. 12. 2026: na P4 uvnitř koupelny vpravo od dveří","predni":"y+"},{"id":"N32","typ":"skrin","nazev":"šatní skříň ložnice 2 150 (3 × 50), hned za dveřmi","x":835,"y":379.9,"w":60,"h":200,"vyska":240,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): symetricky s ložnicí 1"},{"id":"N43","typ":"skrin","nazev":"nízká komoda 120 × 40","x":975,"y":276,"w":120,"h":40,"vyska":90,"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): místo skříně 240 × 60, na ose postelí (TV nad ní)","odhad":true},{"id":"N33","typ":"postel","nazev":"postel 90 × 200","x":977,"y":379,"w":90,"h":200,"vyska":50,"odhad":["x"]},{"id":"N35","typ":"nocni-stolek","nazev":"noční stolek","x":1073,"y":539,"w":35,"h":40,"vyska":50,"odhad":true},{"id":"N44","typ":"nocni-stolek","nazev":"noční stolek","x":1208,"y":540,"w":35,"h":40,"vyska":50,"odhad":true},{"id":"N34","typ":"postel","nazev":"postel 90 × 200","x":1112,"y":379,"w":90,"h":200,"vyska":50,"odhad":["x"],"pozn":"V10 návrh 29. 11. 2026 (konzultace Monika): k oknu zbývá 50 cm, k radiátoru 31"},{"id":"N36","typ":"stul","nazev":"pracovní stůl 110 × 50 v rohu","x":1112,"y":276,"w":110,"h":50,"vyska":75,"odhad":true},{"id":"N37","typ":"zidle","nazev":"židle","x":1149,"y":317,"w":35,"h":40,"vyska":90,"odhad":true},{"id":"N45","typ":"skrin","nazev":"velká šatní skříň zádveří 140 × 60","x":541,"y":0,"w":140,"h":60,"vyska":240,"predni":"y+","odhad":["vyska"],"pozn":"V11 návrh 3. 12. 2026: na místě zavěšeného botníku vlevo od vstupních dveří; 140 = od P1 k vypínači u zárubně (13 cm na vypínač E19) – doporučeny posuvné dveře, křídlové by bránily průchodu do obýváku"},{"id":"N20","typ":"umyvadlo","nazev":"umývátko WC","x":541,"y":392,"w":22,"h":40,"vyska":85,"predni":"x+","odhad":["vyska"],"pozn":"V11 návrh 3. 12. 2026: jako V9"}],"elektro":[{"id":"E0","typ":"rozvadec","x":815,"y":0,"vyska":150,"pozn":"jističe vedle vstupu (JPG) – výška odhad","odhad":["vyska"]},{"id":"E1","typ":"vypinac","x":531,"y":267,"vyska":105,"pozn":"u dveří z chodby – V11 posunuto s dveřmi"},{"id":"E2","typ":"dvojzasuvka","x":105,"y":0,"vyska":30,"pozn":"TV","odhad":true},{"id":"E3","typ":"dvojzasuvka","x":195,"y":0,"vyska":30,"pozn":"TV","odhad":true},{"id":"E4","typ":"datova","x":150,"y":0,"vyska":30,"pozn":"TV / router","odhad":true},{"id":"E5","typ":"dvojzasuvka","x":330,"y":0,"vyska":30,"pozn":"u křesla","odhad":true},{"id":"E6","typ":"zasuvka","x":0,"y":349,"vyska":30,"pozn":"pilíř mezi okny","odhad":true},{"id":"E7","typ":"dvojzasuvka","x":531,"y":345,"vyska":30,"pozn":"komoda (na P1) – V11","odhad":true},{"id":"E8","typ":"zasuvka","x":40,"y":582.1,"vyska":30,"pozn":"jídelna – pod oknem vlevo od linky – V11","odhad":true},{"id":"E9","typ":"dvojzasuvka","x":230,"y":582.8,"vyska":110,"pozn":"linka – nad deskou – V11"},{"id":"E10","typ":"dvojzasuvka","x":110,"y":582.4,"vyska":110,"pozn":"linka – příprava – V11"},{"id":"E11","typ":"zasuvka","x":396,"y":583.4,"vyska":110,"pozn":"linka – příprava u dřezu – V11","odhad":true},{"id":"E12","typ":"zasuvka","x":500,"y":583.8,"vyska":30,"pozn":"lednice – V11","odhad":true},{"id":"E13","typ":"zasuvka","x":171,"y":582.6,"vyska":30,"pozn":"varná deska + trouba (samostatný okruh?) – V11","odhad":true},{"id":"E14","typ":"zasuvka","x":171,"y":582.6,"vyska":200,"pozn":"digestoř – V11","odhad":true},{"id":"E15","typ":"zasuvka","x":351,"y":583.2,"vyska":30,"pozn":"myčka (ve skříňce pod dřezem) – V11","odhad":true},{"id":"E16","typ":"svetlo","x":150,"y":140,"vyska":253,"pozn":"sezení","odhad":true},{"id":"E17","typ":"svetlo","x":175,"y":385,"vyska":253,"pozn":"nad jídelním stolem – V11","odhad":true},{"id":"E18","typ":"svetlo","x":306,"y":482,"vyska":253,"pozn":"před linkou – V11","odhad":true},{"id":"E19","typ":"vypinac","x":687.5,"y":0,"vyska":105,"pozn":"u vstupu (mezi velkou skříní a zárubní) – V11","odhad":true},{"id":"E20","typ":"svetlo","x":680,"y":65,"vyska":253,"pozn":"zádveří","odhad":true},{"id":"E21","typ":"svetlo","x":700,"y":250,"vyska":253,"pozn":"chodba","odhad":true},{"id":"E22","typ":"zasuvka","x":820,"y":263.3,"vyska":30,"pozn":"chodba (vysavač) – V11, úložná skříň zrušená"},{"id":"E23","typ":"vypinac","x":638,"y":370,"vyska":105,"pozn":"WC – z chodby – V11"},{"id":"E24","typ":"vypinac","x":740,"y":370,"vyska":105,"pozn":"koupelna – z chodby, vedle dveří – V11"},{"id":"E25","typ":"svetlo","x":588.5,"y":430,"vyska":253,"pozn":"WC – V11"},{"id":"E26","typ":"svetlo","x":733,"y":470,"vyska":253,"pozn":"koupelna – V11"},{"id":"E27","typ":"zasuvka","x":820,"y":402,"vyska":120,"pozn":"u umyvadla – zóny ověřit u elektrikáře – V11"},{"id":"E28","typ":"dvojzasuvka","x":646,"y":508,"vyska":120,"pozn":"pračka + sušička (na P5) – V11"},{"id":"E29","typ":"zasuvka","x":812,"y":380,"vyska":30,"pozn":"topný žebřík – V11"},{"id":"E30","typ":"vypinac","x":830,"y":156.7,"vyska":105,"pozn":"u dveří"},{"id":"E31","typ":"dvojzasuvka","x":949.3,"y":0,"vyska":30,"pozn":"u postele"},{"id":"E33","typ":"dvojzasuvka","x":1209.1,"y":0,"vyska":30,"pozn":"stůl"},{"id":"E35","typ":"svetlo","x":1040,"y":130,"vyska":253,"pozn":"ložnice 1","odhad":true},{"id":"E36","typ":"vypinac","x":830,"y":370.8,"vyska":105,"pozn":"ložnice 2 – u dveří – V10"},{"id":"E37","typ":"dvojzasuvka","x":1073.1,"y":585.8,"vyska":30,"pozn":"ložnice 2 – u postele 1 – V10"},{"id":"E38","typ":"dvojzasuvka","x":1189.5,"y":271,"vyska":30,"pozn":"ložnice 2 – PC u stolu – V10"},{"id":"E40","typ":"zasuvka","x":931.3,"y":271,"vyska":30,"pozn":"ložnice 2 – u podlahy (mimo křídlo dveří) – V10"},{"id":"E41","typ":"svetlo","x":1040,"y":430,"vyska":253,"pozn":"ložnice 2","odhad":true},{"id":"E42","typ":"dvojzasuvka","x":138,"y":0,"vyska":110,"pozn":"za TV (skrytá)","odhad":true},{"id":"E43","typ":"datova","x":162,"y":0,"vyska":110,"pozn":"za TV (skrytá)","odhad":true},{"id":"E44","typ":"zasuvka","x":830,"y":156.1,"vyska":30,"pozn":"ložnice 1 – pod vypínačem – V10"},{"id":"E45","typ":"zasuvka","x":1085.4,"y":261,"vyska":100,"pozn":"ložnice 1 – TV na ose postele – V10"},{"id":"E46","typ":"zasuvka","x":830,"y":373.3,"vyska":30,"pozn":"ložnice 2 – pod vypínačem – V10"},{"id":"E47","typ":"zasuvka","x":687.5,"y":0,"vyska":30,"pozn":"pod vypínačem u vstupu – V11"},{"id":"E48","typ":"zasuvka","x":1070.6,"y":271,"vyska":100,"pozn":"ložnice 2 – TV na ose postelí, nad komodou – V10"},{"id":"E49","typ":"datova","x":1205,"y":261,"vyska":30,"pozn":""},{"id":"E50","typ":"datova","x":1205.9,"y":271,"vyska":30,"pozn":""},{"id":"E51","typ":"dvojzasuvka","x":1189.5,"y":261,"vyska":30,"pozn":""}],"vedeni":[{"id":"V1","typ":"voda","nazev":"voda → dřez + myčka","body":[[590,555.1],[521,555.1],[521,574],[356,574]],"odhad":true},{"id":"V2","typ":"odpad","nazev":"odpad dřez + myčka (~2,2 m, ověřit spád ~2 %)","body":[[570,563.1],[516,563.1],[516,568],[346,568]],"odhad":true},{"id":"V3","typ":"odpad","nazev":"odpad WC (rovnou do šachty)","body":[[588.5,497.9],[588.5,540]],"odhad":true},{"id":"V4","typ":"voda","nazev":"voda → WC + umývátko","body":[[590,554.1],[590,506.9],[545,506.9],[545,412]],"odhad":true},{"id":"V5","typ":"voda","nazev":"voda → pračka","body":[[590,554.1],[676,554.1]],"odhad":true},{"id":"V6","typ":"voda","nazev":"voda → umyvadlo + sprcha","body":[[620,579],[816,579],[816,425]],"odhad":true},{"id":"V7","typ":"odpad","nazev":"odpad sprcha + umyvadlo (pod zvednutou vaničkou, ověřit spád ~2 %)","body":[[795,437],[812,437],[812,576],[636,576]]},{"id":"V8","typ":"odpad","nazev":"odpad pračka (krátce přes P5 do šachty)","body":[[676,546],[636,546]],"odhad":true},{"id":"V9","typ":"odpad","nazev":"odpad umývátko WC","body":[[552,425],[552,515.9]],"odhad":true}],"predvolby":{"pozn":"Výchozí výšky jsou editovatelné předvolby, NE norma – finální slovo má elektrikář.","vysky":{"zasuvka":30,"dvojzasuvka":30,"datova":30,"vypinac":105,"linka":110,"svetlo":253,"rozvadec":150},"odhad":true},"kontroly":{"wcPredMisou":80,"pruchodPostel":60,"predLinkou":100,"predSkrini":50},"materialy":{"odhad":true,"pozn":"barvy jsou jen orientační vzorky, ne konkrétní dekory","podlaha":{"aktivni":"dub-sedy-svetly","volby":{"dub-svetly":{"nazev":"vinyl dub světlý","barva":"#c9a97c"},"dub-sedy":{"nazev":"vinyl dub šedý","barva":"#a39c90"},"dub-medovy":{"nazev":"vinyl dub medový","barva":"#b58a4f"},"dub-sedy-svetly":{"nazev":"vinyl dub světle šedý (reference)","barva":"#b3aba0"}}},"obklad":{"aktivni":"kremovy","vyska":253,"format":[60,25],"spara":0.2,"barvaSpary":"#e9e4d8","pozn":"formát š × v na ležato; 60 × 25 je ODHAD z poměru stran na fotce podklady/koupelna/obklad-showroom-3-vzory.png (horní vzor) – ověřit u Fryče. Výška se ořízne stropem.","volby":{"kremovy":{"nazev":"obklad krémový (showroom, horní vzor)","barva":"#e8e1d2"},"bily":{"nazev":"obklad bílý","barva":"#f2f2ee"},"bezovy":{"nazev":"obklad béžový","barva":"#ddd0bb"},"sedy":{"nazev":"obklad šedý","barva":"#b9bcbd"}}},"dlazba":{"aktivni":"seda","volby":{"seda":{"nazev":"dlažba šedá (RAKO)","barva":"#9a9c9c"},"bezova":{"nazev":"dlažba béžová","barva":"#c8bba4"}}},"kuchyn":{"aktivni":"lisa-svetla","pozn":"barvy odečtené okem z fotek v podklady/kuchyn/ – ne vzorník","volby":{"lisa-svetla":{"nazev":"LISA světlá lesk + beton (cíl)","barva":"#eceae4","lesk":true,"deska":"#c6c5c1","deskaVzor":"beton","zastena":"#c6c5c1","drez":"#2b2c2e","uchytka":"madlo","uchytky":"#8d8b86","otevrenePolice":false},"lisa-siko":{"nazev":"LISA SIKO – kašmír mat + bronz","barva":"#d6cbbb","lesk":false,"deska":"#5a4136","deskaVzor":"bronz","zastena":null,"drez":"#b0703f","drezKov":true,"baterie":"#b0703f","uchytka":"lista","uchytky":"#cfc6b8","sokl":"#d6cbbb","otevrenePolice":true}}}},"varianty":{"aktivni":"v11","volby":{"v11":"V11 – WC zvlášť, sprcha 90 × 90 v rohu koupelny"}}};const lf={nazev:"S2258 – byt 3+kk, 2. NP",verze:1,jednotky:"cm",pocatek:"vnitřní roh bytu: fasáda park × vstupní stěna; osa x → ulice (délka 1250), osa y → protější stěna (šířka 582–586)",zdroje:["podklady/ (v repu)"],odhadVyznam:"odhad: true = celý prvek je odhad/návrh; odhad: [pole…] = odhadem jsou jen vyjmenovaná pole",dvere:"pant: a|b = u začátku/konce otvoru (ve směru a→b stěny); strana: 1|-1 = kam se křídlo otevírá (kolmice (-uy,ux) × strana). Převzato z V9."},cf={delka:1250,sirkaPark:582,sirkaUlice:586.4,sirkaUliceMerena:585,strop:253,spalety:240,podhledMax:13.5,pozn:"šikmá stěna: B(x) = 582 + 3·x/845 (dle V9; 585 naměřeno ~405 cm od ulice), u ulice dopočteno 586,4"},hf=[{id:"S-vstup",nazev:"obvodová – vstupní (chodba domu)",typ:"obvod",stav:"stavajici",a:[-25,-12.5],b:[1275,-12.5],tl:25,odhad:["tl"],otvory:[{id:"O-vstup",typ:"vstup",nazev:"vstupní dveře",od:719,sirka:96,parapet:0,vyska:197,odhad:["vyska"],pant:"a",strana:1}]},{id:"S-soused",nazev:"obvodová – protější (šikmá)",typ:"obvod",stav:"stavajici",a:[-25,594.4],b:[1275,599],tl:25,odhad:["tl"],otvory:[]},{id:"S-park",nazev:"fasáda – park",typ:"obvod",stav:"stavajici",a:[-12.5,0],b:[-12.5,582],tl:25,odhad:["tl"],otvory:[{id:"O-fr",typ:"fr-okno",nazev:"francouzské okno / dveře na lodžii",od:51,sirka:85,parapet:6,vyska:233,pant:"a",strana:-1},{id:"O-park1",typ:"okno",nazev:"okno obývák (u fr. okna)",od:136,sirka:182,parapet:85,vyska:170,odhad:["sirka"],pozn:"JPG: kóta 188 (vnější) × poloha pilíře 318 → světlost 182 dle V9"},{id:"O-park2",typ:"okno",nazev:"okno obývák (jídelna)",od:380,sirka:140,parapet:85,vyska:170}]},{id:"S-ulice",nazev:"fasáda – ulice",typ:"obvod",stav:"stavajici",a:[1262.5,0],b:[1262.5,586.4],tl:25,odhad:["tl"],otvory:[{id:"O-ul1",typ:"okno",nazev:"okno ložnice 1",od:54,sirka:207,parapet:85,vyska:170,odhad:["parapet","vyska"]},{id:"O-ul2",typ:"okno",nazev:"okno ložnice 2",od:331.4,sirka:202,parapet:85,vyska:170,odhad:["od","parapet","vyska"],pozn:"poloha dopočtena z pilíře (D − 54 − 207 − 202 − 53)"}]},{id:"P1",nazev:"příčka obývák | chodba + WC",typ:"pricka",stav:"nova",a:[536,0],b:[536,583.9],tl:10,otvory:[{id:"D-obyvak",typ:"dvere",nazev:"dveře obývák 80",od:40,sirka:80,parapet:0,vyska:197,odhad:["vyska"],pant:"a",strana:1}]},{id:"P2",nazev:"příčka chodba + koupelna | ložnice",typ:"pricka",stav:"nova",a:[825,0],b:[825,584.9],tl:10,otvory:[{id:"D-loz1",typ:"dvere",nazev:"dveře ložnice 1",od:155,sirka:80,parapet:0,vyska:197,odhad:["vyska"],pant:"b",strana:-1},{id:"D-loz2",typ:"dvere",nazev:"dveře ložnice 2",od:280,sirka:80,parapet:0,vyska:197,odhad:["vyska"],pant:"a",strana:-1}]},{id:"P3",nazev:"příčka ložnice 1 | ložnice 2",typ:"pricka",stav:"nova",a:[830,266],b:[1250,266],tl:10,otvory:[]},{id:"P4",nazev:"příčka chodba | WC + koupelna",typ:"pricka",stav:"nova",a:[541,375],b:[820,375],tl:10,otvory:[{id:"D-wc",typ:"dvere",nazev:"dveře WC 70",od:15,sirka:70,parapet:0,vyska:197,odhad:["vyska"],pant:"a",strana:-1},{id:"D-koup",typ:"dvere",nazev:"dveře koupelna 80",od:129,sirka:80,parapet:0,vyska:197,odhad:["vyska"],pant:"a",strana:-1}]},{id:"P5",nazev:"příčka WC | koupelna",typ:"pricka",stav:"nova",a:[641,380],b:[641,584.3],tl:10,otvory:[],pozn:"Fryč 7. 11.: stěna u sprchy Porfix 150 mm – zde zatím 100 dle V9"}],df=[{id:"1.01",nazev:"Obývací pokoj + KK",poly:[[0,0],[531,0],[531,583.9],[0,582]]},{id:"1.02",nazev:"Zádveří",poly:[[541,0],[820,0],[820,130],[541,130]],pozn:"hranice zádveří/chodba je jen myšlená čára (V9)"},{id:"1.03",nazev:"Chodba",poly:[[541,130],[820,130],[820,370],[541,370]]},{id:"1.04",nazev:"Ložnice",poly:[[830,0],[1250,0],[1250,261],[830,261]]},{id:"1.05",nazev:"Ložnice 2 / pracovna",poly:[[830,271],[1250,271],[1250,586.4],[830,584.9]]},{id:"1.06",nazev:"Koupelna",poly:[[646,380],[820,380],[820,584.9],[646,584.3]],mokra:!0},{id:"1.07",nazev:"WC",poly:[[541,380],[636,380],[636,516.3],[541,515.9]],mokra:!0}],uf=[{id:"sachta",typ:"sachta",nazev:"instalační šachta (odpady, voda, digestoř, plyn)",x:541,y:515.9,w:95,h:68,vyska:253,pozn:"JPG: 95 × 68, 614 od uliční fasády"},{id:"stoup-park",typ:"stoupacka",nazev:"stoupačky topení – park",x:0,y:333,w:17,h:13,vyska:253},{id:"stoup-ulice",typ:"stoupacka",nazev:"stoupačky topení – ulice",x:1227,y:307.4,w:23,h:13,vyska:253,odhad:["y"],pozn:"JPG: 266 od spodní stěny"},{id:"rad-park1",typ:"radiator",nazev:"radiátor obývák 120",x:8,y:178,w:14,h:120,vyska:60,odhad:["vyska","w"]},{id:"rad-park2",typ:"radiator",nazev:"radiátor jídelna 39",x:8,y:432,w:14,h:39,vyska:60,odhad:["vyska","w"]},{id:"rad-ul1",typ:"radiator",nazev:"radiátor ložnice 1 – 133",x:1231,y:110,w:14,h:133,vyska:60,odhad:["vyska","w"]},{id:"rad-ul2",typ:"radiator",nazev:"radiátor ložnice 2 – 88",x:1231,y:382.4,w:14,h:88,vyska:60,odhad:["vyska","w"]},{id:"lodzie",typ:"lodzie",nazev:"lodžie 567 × 126 (103 k zábradlí)",x:-151,y:15,w:126,h:567,vyska:0}],ff=[{id:"N1",typ:"skrin",nazev:"TV stolek (lowboard) 180 × 40",x:60,y:0,w:180,h:40,vyska:45,odhad:!0,pozn:"místo původní TV stěny z V9; rozměr 180 × 40 × 45 = zadání Milana (~), poloha převzata z V9"},{id:"N38",typ:"tv",nazev:"TV 55″ na stěně",x:89,y:0,w:122,h:6,vyska:69,odVysky:100,odhad:!0,pozn:"55″ 16:9 = 121,8 × 68,5 cm (dopočet z úhlopříčky), spodní hrana 100 cm, vystředěno nad stolkem – návrh"},{id:"N2",typ:"stul",nazev:"konferenční stolek",x:100,y:105,w:100,h:55,vyska:45,odhad:["vyska"]},{id:"N3",typ:"pohovka",nazev:"pohovka 220",x:45,y:190,w:220,h:95,vyska:85,barva:"#8f9aa8",odhad:["vyska","barva"]},{id:"N4",typ:"stul",nazev:"jídelní stůl 160 × 90",x:45,y:420,w:160,h:90,vyska:75,odhad:["vyska"]},{id:"N5",typ:"zidle",nazev:"židle",x:57,y:380,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N6",typ:"zidle",nazev:"židle",x:57,y:515,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N7",typ:"zidle",nazev:"židle",x:107,y:380,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N8",typ:"zidle",nazev:"židle",x:107,y:515,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N9",typ:"zidle",nazev:"židle",x:157,y:380,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N10",typ:"zidle",nazev:"židle",x:157,y:515,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N11",typ:"skrin",nazev:"komoda 150",x:230,y:543.3,w:150,h:40,vyska:85,odhad:["vyska"]},{id:"N12",typ:"kreslo",nazev:"křeslo",x:300,y:120,w:80,h:80,vyska:80,barva:"#8f9aa8",odhad:["vyska","barva"]},{id:"N13",typ:"linka",nazev:"kuchyňská linka 450 × 60",x:471,y:125,w:60,h:450,vyska:90,odhad:["vyska","kuchyn","horni","moduly"],predni:"x-",pozn:"půdorys 450 × 60 z V9 (tam ještě IKEA); pořadí podle Moniky 23. 11. 2026 – od obvodové stěny u stoupačky: lednice, spíž, dřez, myčka (za myčkou nejdou trubky), zbytek návrh; rozdělení na moduly, horní řada a výšky korpusů jsou návrh – finál Nobilia Easy Slim / LISA ze SIKO (leden 2027)",moduly:[{sirka:30,typ:"zasuvky",nazev:"zásuvky"},{sirka:60,typ:"dvirka",nazev:"příprava"},{sirka:60,typ:"trouba",naDesce:"varna-deska",nazev:"varná deska + trouba"},{sirka:60,typ:"zasuvky",nazev:"příprava"},{sirka:60,typ:"mycka",nazev:"myčka"},{sirka:60,typ:"drez",nazev:"dřez"},{sirka:60,typ:"vysoka-skrin",nazev:"spíž"},{sirka:60,typ:"vysoka-lednice",nazev:"lednice"}],horni:[{sirka:30,typ:"skrinka"},{sirka:60,typ:"skrinka"},{sirka:60,typ:"digestor",nazev:"digestoř"},{sirka:60,typ:"skrinka"},{sirka:60,typ:"otevrena-police",nazev:"police"},{sirka:60,typ:"skrinka"}],kuchyn:{sokl:10,deska:3.8,horniOd:145,horniVyska:70,horniHloubka:35,vysoka:215,zastena:!0,led:!0}},{id:"N14",typ:"skrin",nazev:"botník 30",x:790,y:5,w:30,h:120,vyska:100,odhad:["vyska"]},{id:"N15",typ:"stul",nazev:"lavice / taburet",x:760,y:95,w:30,h:30,vyska:45,odhad:["vyska"]},{id:"N16",typ:"skrin",nazev:"šatní skříň + úložná",x:541,y:130,w:60,h:140,vyska:240,odhad:["vyska"]},{id:"N17",typ:"skrin",nazev:"skříňka zádveří",x:541,y:0,w:60,h:40,vyska:240,odhad:["vyska"]},{id:"N18",typ:"predstena",nazev:"předstěna WC (Geberit)",x:541,y:497.9,w:95,h:18,vyska:120,odhad:["vyska"]},{id:"N19",typ:"wc",nazev:"WC mísa závěsná",x:570.5,y:444.9,w:36,h:53,vyska:42,odhad:["vyska","w","h"],predni:"y-",pozn:"vyložení 53 cm = reálná mísa dle revize Astra (V9 kreslí 38)"},{id:"N20",typ:"umyvadlo",nazev:"umývátko WC",x:541,y:392,w:22,h:40,vyska:85,odhad:["vyska"]},{id:"N21",typ:"sprcha",nazev:"sprcha čtvrtkruh 90",x:646,y:494.3,w:90,h:90,vyska:200,odhad:["vyska"],varianta:"v9"},{id:"N22",typ:"vana",nazev:"vana 170 × 70",x:646,y:514.3,w:170,h:70,vyska:58,odhad:!0,varianta:"vana",pozn:"varianta „s vanou“ – rozměr i poloha odhad"},{id:"N23",typ:"pracka",nazev:"pračka + sušička (věž)",x:760,y:380,w:60,h:60,vyska:170,odhad:["vyska"]},{id:"N24",typ:"umyvadlo",nazev:"umyvadlo koupelna",x:646,y:418,w:45,h:60,vyska:85,odhad:["vyska"]},{id:"N25",typ:"zebrik",nazev:"topný žebřík (elektrický?)",x:812,y:460,w:8,h:90,vyska:150,odhad:["vyska"],odVysky:60},{id:"N26",typ:"skrin",nazev:"šatní skříň ložnice 1",x:830,y:5,w:60,h:140,vyska:240,odhad:["vyska"]},{id:"N27",typ:"postel",nazev:"postel 160 × 200",x:935,y:0,w:160,h:200,vyska:50,odhad:["vyska"]},{id:"N28",typ:"nocni-stolek",nazev:"noční stolek",x:893,y:0,w:37,h:40,vyska:50,odhad:["vyska"]},{id:"N29",typ:"nocni-stolek",nazev:"noční stolek",x:1100,y:0,w:37,h:40,vyska:50,odhad:["vyska"]},{id:"N30",typ:"stul",nazev:"stůl 120 × 55 (volitelně)",x:1170,y:68,w:55,h:120,vyska:75,odhad:["vyska"],volitelne:!0},{id:"N31",typ:"zidle",nazev:"židle (volitelně)",x:1128,y:108,w:32,h:40,vyska:90,odhad:["vyska"],volitelne:!0},{id:"N32",typ:"skrin",nazev:"šatní skříň 240 × 60",x:930,y:271,w:240,h:60,vyska:240,odhad:["vyska"]},{id:"N33",typ:"postel",nazev:"postel 90 × 200",x:832,y:385.3,w:90,h:200,vyska:50,odhad:["vyska"]},{id:"N34",typ:"postel",nazev:"postel 90 × 200",x:972,y:496.2,w:200,h:90,vyska:50,odhad:["vyska"]},{id:"N35",typ:"nocni-stolek",nazev:"noční stolek",x:927,y:545.4,w:40,h:40,vyska:50,odhad:["vyska"]},{id:"N36",typ:"stul",nazev:"PC stůl 140 × 70",x:1155,y:345,w:70,h:140,vyska:75,odhad:["vyska"]},{id:"N37",typ:"zidle",nazev:"židle",x:1112,y:395,w:35,h:40,vyska:90,odhad:["vyska"]}],pf=[{id:"E0",typ:"rozvadec",x:815,y:0,vyska:150,pozn:"jističe vedle vstupu (JPG) – výška odhad",odhad:["vyska"]},{id:"E1",typ:"vypinac",x:531,y:20,vyska:105,pozn:"u dveří z chodby",odhad:!0},{id:"E2",typ:"dvojzasuvka",x:105,y:0,vyska:30,pozn:"TV",odhad:!0},{id:"E3",typ:"dvojzasuvka",x:195,y:0,vyska:30,pozn:"TV",odhad:!0},{id:"E4",typ:"datova",x:150,y:0,vyska:30,pozn:"TV / router",odhad:!0},{id:"E5",typ:"dvojzasuvka",x:330,y:0,vyska:30,pozn:"u křesla",odhad:!0},{id:"E6",typ:"zasuvka",x:0,y:349,vyska:30,pozn:"pilíř mezi okny",odhad:!0},{id:"E7",typ:"dvojzasuvka",x:305,y:583.1,vyska:30,pozn:"komoda",odhad:!0},{id:"E8",typ:"zasuvka",x:110,y:582.4,vyska:30,pozn:"jídelna",odhad:!0},{id:"E9",typ:"dvojzasuvka",x:531,y:262,vyska:110,pozn:"linka – nad deskou",odhad:!0},{id:"E10",typ:"dvojzasuvka",x:531,y:395,vyska:110,pozn:"linka – příprava",odhad:!0},{id:"E11",typ:"zasuvka",x:531,y:440,vyska:110,pozn:"linka – příprava",odhad:!0},{id:"E12",typ:"zasuvka",x:531,y:215,vyska:30,pozn:"lednice",odhad:!0},{id:"E13",typ:"zasuvka",x:531,y:305,vyska:30,pozn:"varná deska + trouba (samostatný okruh?)",odhad:!0},{id:"E14",typ:"zasuvka",x:531,y:305,vyska:200,pozn:"digestoř",odhad:!0},{id:"E15",typ:"zasuvka",x:531,y:545,vyska:30,pozn:"myčka",odhad:!0},{id:"E16",typ:"svetlo",x:150,y:140,vyska:253,pozn:"sezení",odhad:!0},{id:"E17",typ:"svetlo",x:125,y:465,vyska:253,pozn:"nad jídelním stolem",odhad:!0},{id:"E18",typ:"svetlo",x:400,y:330,vyska:253,pozn:"před linkou",odhad:!0},{id:"E19",typ:"vypinac",x:682,y:0,vyska:105,pozn:"u vstupu",odhad:!0},{id:"E20",typ:"svetlo",x:680,y:65,vyska:253,pozn:"zádveří",odhad:!0},{id:"E21",typ:"svetlo",x:700,y:250,vyska:253,pozn:"chodba",odhad:!0},{id:"E22",typ:"zasuvka",x:648,y:370,vyska:30,pozn:"chodba (vysavač)",odhad:!0},{id:"E23",typ:"vypinac",x:634,y:370,vyska:105,pozn:"WC – z chodby",odhad:!0},{id:"E24",typ:"vypinac",x:758,y:370,vyska:105,pozn:"koupelna – z chodby",odhad:!0},{id:"E25",typ:"svetlo",x:588,y:435,vyska:253,pozn:"WC",odhad:!0},{id:"E26",typ:"svetlo",x:733,y:480,vyska:253,pozn:"koupelna",odhad:!0},{id:"E27",typ:"zasuvka",x:646,y:400,vyska:120,pozn:"u umyvadla",odhad:!0},{id:"E28",typ:"dvojzasuvka",x:820,y:410,vyska:120,pozn:"pračka + sušička",odhad:!0},{id:"E29",typ:"zasuvka",x:820,y:448,vyska:30,pozn:"topný žebřík",odhad:!0},{id:"E30",typ:"vypinac",x:830,y:245,vyska:105,pozn:"u dveří",odhad:!0},{id:"E31",typ:"dvojzasuvka",x:912,y:0,vyska:30,pozn:"u postele",odhad:!0},{id:"E32",typ:"dvojzasuvka",x:1118,y:0,vyska:30,pozn:"u postele",odhad:!0},{id:"E33",typ:"dvojzasuvka",x:1200,y:0,vyska:30,pozn:"stůl",odhad:!0},{id:"E34",typ:"datova",x:1220,y:0,vyska:30,pozn:"",odhad:!0},{id:"E35",typ:"svetlo",x:1040,y:130,vyska:253,pozn:"ložnice 1",odhad:!0},{id:"E36",typ:"vypinac",x:830,y:370,vyska:105,pozn:"u dveří",odhad:!0},{id:"E37",typ:"dvojzasuvka",x:947,y:585.4,vyska:30,pozn:"mezi postelemi",odhad:!0},{id:"E38",typ:"dvojzasuvka",x:1195,y:271,vyska:30,pozn:"PC stůl",odhad:!0},{id:"E39",typ:"datova",x:1215,y:271,vyska:30,pozn:"PC stůl",odhad:!0},{id:"E40",typ:"zasuvka",x:850,y:271,vyska:30,pozn:"",odhad:!0},{id:"E41",typ:"svetlo",x:1040,y:430,vyska:253,pozn:"ložnice 2",odhad:!0},{id:"E42",typ:"dvojzasuvka",x:138,y:0,vyska:110,pozn:"za TV (skrytá)",odhad:!0},{id:"E43",typ:"datova",x:162,y:0,vyska:110,pozn:"za TV (skrytá)",odhad:!0}],mf=[{id:"V1",typ:"voda",nazev:"voda → dřez + myčka",body:[[590,554.1],[536,554.1],[501,545],[501,485]],odhad:!0},{id:"V2",typ:"odpad",nazev:"odpad dřez + myčka",body:[[570,564.1],[520,564.1],[520,485]],odhad:!0},{id:"V3",typ:"odpad",nazev:"odpad WC",body:[[588.5,497.9],[588.5,554.1]],odhad:!0},{id:"V4",typ:"voda",nazev:"voda → WC + umývátko",body:[[590,554.1],[590,506.9],[545,506.9],[545,412]],odhad:!0},{id:"V5",typ:"voda",nazev:"voda → umyvadlo, sprcha, pračka",body:[[590,554.1],[650,554.1],[650,448],[650,384],[790,384]],odhad:!0},{id:"V6",typ:"odpad",nazev:"odpad umyvadlo + sprcha",body:[[668,448],[668,559.3],[636,559.3]],odhad:!0},{id:"V7",typ:"odpad",nazev:"odpad pračka (dlouhá trasa – ověřit spád)",body:[[790,392],[790,576.8],[636,576.3]],odhad:!0}],vf={pozn:"Výchozí výšky jsou editovatelné předvolby, NE norma – finální slovo má elektrikář.",vysky:{zasuvka:30,dvojzasuvka:30,datova:30,vypinac:105,linka:110,svetlo:253,rozvadec:150},odhad:!0},yf={wcPredMisou:80,pruchodPostel:60,predLinkou:100},gf={odhad:!0,pozn:"barvy jsou jen orientační vzorky, ne konkrétní dekory",podlaha:{aktivni:"dub-sedy-svetly",volby:{"dub-svetly":{nazev:"vinyl dub světlý",barva:"#c9a97c"},"dub-sedy":{nazev:"vinyl dub šedý",barva:"#a39c90"},"dub-medovy":{nazev:"vinyl dub medový",barva:"#b58a4f"},"dub-sedy-svetly":{nazev:"vinyl dub světle šedý (reference)",barva:"#b3aba0"}}},obklad:{aktivni:"kremovy",vyska:253,format:[60,25],spara:.2,barvaSpary:"#e9e4d8",pozn:"formát š × v na ležato; 60 × 25 je ODHAD z poměru stran na fotce podklady/koupelna/obklad-showroom-3-vzory.png (horní vzor) – ověřit u Fryče. Výška se ořízne stropem.",volby:{kremovy:{nazev:"obklad krémový (showroom, horní vzor)",barva:"#e8e1d2"},bily:{nazev:"obklad bílý",barva:"#f2f2ee"},bezovy:{nazev:"obklad béžový",barva:"#ddd0bb"},sedy:{nazev:"obklad šedý",barva:"#b9bcbd"}}},dlazba:{aktivni:"seda",volby:{seda:{nazev:"dlažba šedá (RAKO)",barva:"#9a9c9c"},bezova:{nazev:"dlažba béžová",barva:"#c8bba4"}}},kuchyn:{aktivni:"lisa-svetla",pozn:"barvy odečtené okem z fotek v podklady/kuchyn/ – ne vzorník",volby:{"lisa-svetla":{nazev:"LISA světlá lesk + beton (cíl)",barva:"#eceae4",lesk:!0,deska:"#c6c5c1",deskaVzor:"beton",zastena:"#c6c5c1",drez:"#2b2c2e",uchytka:"madlo",uchytky:"#8d8b86",otevrenePolice:!1},"lisa-siko":{nazev:"LISA SIKO – kašmír mat + bronz",barva:"#d6cbbb",lesk:!1,deska:"#5a4136",deskaVzor:"bronz",zastena:null,drez:"#b0703f",drezKov:!0,baterie:"#b0703f",uchytka:"lista",uchytky:"#cfc6b8",sokl:"#d6cbbb",otevrenePolice:!0}}}},_f={aktivni:"v9",volby:{v9:"V9 – sprcha (čtvrtkruh 90)",vana:"s vanou 170 × 70"}},xf={meta:lf,obrys:cf,steny:hf,mistnosti:df,pevne:uf,nabytek:ff,elektro:pf,vedeni:mf,predvolby:vf,kontroly:yf,materialy:gf,varianty:_f},Mf={nazev:"S2258 – byt 3+kk, 2. NP – V10 spojené WC + koupelna (návrh)",verze:1,jednotky:"cm",pocatek:"vnitřní roh bytu: fasáda park × vstupní stěna; osa x → ulice (délka 1250), osa y → protější stěna (šířka 582–586)",zdroje:["podklady/ (v repu)"],odhadVyznam:"odhad: true = celý prvek je odhad/návrh; odhad: [pole…] = odhadem jsou jen vyjmenovaná pole",dvere:"pant: a|b = u začátku/konce otvoru (ve směru a→b stěny); strana: 1|-1 = kam se křídlo otevírá (kolmice (-uy,ux) × strana). Převzato z V9.",dispozice:"v10",pozn:"V10 = studie vedle V9 (src/data/byt.json). Zdroj: pais/s2258-rekonstrukce/_wiki/konzultace-monika-2026-11-29.md. Co je odhad: KOTY.md, sekce V10."},bf={delka:1250,sirkaPark:582,sirkaUlice:586.4,sirkaUliceMerena:585,strop:253,spalety:240,podhledMax:13.5,pozn:"šikmá stěna: B(x) = 582 + 3·x/845 (dle V9; 585 naměřeno ~405 cm od ulice), u ulice dopočteno 586,4"},Sf=[{id:"S-vstup",nazev:"obvodová – vstupní (chodba domu)",typ:"obvod",stav:"stavajici",a:[-25,-12.5],b:[1275,-12.5],tl:25,odhad:["tl"],otvory:[{id:"O-vstup",typ:"vstup",nazev:"vstupní dveře (nové i se zárubní, otvírání otočené)",od:719,sirka:96,parapet:0,vyska:197,odhad:["vyska"],pant:"b",strana:1,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): pant u P2, křídlo se otvírá ke stěně s rozvaděčem; botník a kabáty za otevřeným křídlem"}]},{id:"S-soused",nazev:"obvodová – protější (šikmá)",typ:"obvod",stav:"stavajici",a:[-25,594.4],b:[1275,599],tl:25,odhad:["tl"],otvory:[]},{id:"S-park",nazev:"fasáda – park",typ:"obvod",stav:"stavajici",a:[-12.5,0],b:[-12.5,582],tl:25,odhad:["tl"],otvory:[{id:"O-fr",typ:"fr-okno",nazev:"francouzské okno / dveře na lodžii",od:51,sirka:85,parapet:6,vyska:233,pant:"a",strana:-1},{id:"O-park1",typ:"okno",nazev:"okno obývák (u fr. okna)",od:136,sirka:182,parapet:85,vyska:170,odhad:["sirka"],pozn:"JPG: kóta 188 (vnější) × poloha pilíře 318 → světlost 182 dle V9"},{id:"O-park2",typ:"okno",nazev:"okno obývák (jídelna)",od:380,sirka:140,parapet:85,vyska:170}]},{id:"S-ulice",nazev:"fasáda – ulice",typ:"obvod",stav:"stavajici",a:[1262.5,0],b:[1262.5,586.4],tl:25,odhad:["tl"],otvory:[{id:"O-ul1",typ:"okno",nazev:"okno ložnice 1",od:54,sirka:207,parapet:85,vyska:170,odhad:["parapet","vyska"]},{id:"O-ul2",typ:"okno",nazev:"okno ložnice 2",od:331.4,sirka:202,parapet:85,vyska:170,odhad:["od","parapet","vyska"],pozn:"poloha dopočtena z pilíře (D − 54 − 207 − 202 − 53)"}]},{id:"P1",nazev:"příčka obývák | chodba + WC",typ:"pricka",stav:"nova",a:[536,0],b:[536,583.9],tl:10,otvory:[{id:"D-obyvak",typ:"dvere",nazev:"dveře obývák 80",od:45,sirka:80,parapet:0,vyska:197,odhad:["od","vyska"],pant:"a",strana:1,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): posun o 5 cm od rohu kvůli skříňce hl. 35 + odsazení 10; konec otvoru = začátek linky N13 (y 125) – ověřit zárubeň"}]},{id:"P2",nazev:"příčka chodba + koupelna | ložnice",typ:"pricka",stav:"nova",a:[825,0],b:[825,584.9],tl:10,otvory:[{id:"D-loz1",typ:"dvere",nazev:"dveře ložnice 1",od:167,sirka:80,parapet:0,vyska:197,odhad:["vyska"],pant:"b",strana:-1},{id:"D-loz2",typ:"dvere",nazev:"dveře ložnice 2",od:280,sirka:80,parapet:0,vyska:197,odhad:["vyska"],pant:"a",strana:-1}]},{id:"P3",nazev:"příčka ložnice 1 | ložnice 2",typ:"pricka",stav:"nova",a:[830,266],b:[1250,266],tl:10,otvory:[]},{id:"P4",nazev:"nova příčka chodba | koupelna + WC",typ:"pricka",stav:"nova",a:[541,375],b:[820,375],tl:10,otvory:[{id:"D-koup",typ:"dvere",nazev:"dveře koupelna + WC 80",od:99,sirka:80,parapet:0,vyska:197,odhad:["od","vyska"],pant:"a",strana:-1,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): jediné dveře, otvírání ven do chodby (jako V9), pant u sprchy; 5 cm od sprchy"}]}],Ef=[{id:"1.01",nazev:"Obývací pokoj + KK",poly:[[0,0],[531,0],[531,583.9],[0,582]]},{id:"1.02",nazev:"Zádveří",poly:[[541,0],[820,0],[820,130],[541,130]],pozn:"hranice zádveří/chodba je jen myšlená čára (V9)"},{id:"1.03",nazev:"Chodba",poly:[[541,130],[820,130],[820,370],[541,370]]},{id:"1.04",nazev:"Ložnice",poly:[[830,0],[1250,0],[1250,261],[830,261]]},{id:"1.05",nazev:"Ložnice 2 / pracovna",poly:[[830,271],[1250,271],[1250,586.4],[830,584.9]]},{id:"1.06",nazev:"Koupelna + WC",poly:[[541,380],[820,380],[820,584.9],[636,584.3],[636,515.9],[541,515.9]],mokra:!0,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): WC a koupelna spojené, příčka P5 a dveře WC zrušené"}],Tf=[{id:"sachta",typ:"sachta",nazev:"instalační šachta (odpady, voda, digestoř, plyn)",x:541,y:515.9,w:95,h:68,vyska:253,pozn:"JPG: 95 × 68, 614 od uliční fasády"},{id:"stoup-park",typ:"stoupacka",nazev:"stoupačky topení – park",x:0,y:333,w:17,h:13,vyska:253},{id:"stoup-ulice",typ:"stoupacka",nazev:"stoupačky topení – ulice",x:1227,y:307.4,w:23,h:13,vyska:253,odhad:["y"],pozn:"JPG: 266 od spodní stěny"},{id:"rad-park1",typ:"radiator",nazev:"radiátor obývák 120",x:8,y:178,w:14,h:120,vyska:60,odhad:["vyska","w"]},{id:"rad-park2",typ:"radiator",nazev:"radiátor jídelna 39",x:8,y:432,w:14,h:39,vyska:60,odhad:["vyska","w"]},{id:"rad-ul1",typ:"radiator",nazev:"radiátor ložnice 1 – 133",x:1231,y:110,w:14,h:133,vyska:60,odhad:["vyska","w"]},{id:"rad-ul2",typ:"radiator",nazev:"radiátor ložnice 2 – 88",x:1231,y:382.4,w:14,h:88,vyska:60,odhad:["vyska","w"]},{id:"lodzie",typ:"lodzie",nazev:"lodžie 567 × 126 (103 k zábradlí)",x:-151,y:15,w:126,h:567,vyska:0}],wf=[{id:"N1",typ:"skrin",nazev:"TV stolek (lowboard) 180 × 40",x:5,y:5,w:300,h:40,vyska:45,pozn:"místo původní TV stěny z V9; rozměr 180 × 40 × 45 = zadání Milana (~), poloha převzata z V9"},{id:"N38",typ:"tv",nazev:"TV 55″ na stěně",x:89,y:0,w:122,h:6,vyska:69,odVysky:100,odhad:!0,pozn:"55″ 16:9 = 121,8 × 68,5 cm (dopočet z úhlopříčky), spodní hrana 100 cm, vystředěno nad stolkem – návrh"},{id:"N2",typ:"stul",nazev:"konferenční stolek",x:92,y:114,w:100,h:55,vyska:45,odhad:["vyska"]},{id:"N3",typ:"pohovka",nazev:"pohovka 220",x:55,y:203,w:240,h:95,vyska:85,barva:"#8f9aa8",odhad:["vyska","barva"]},{id:"N4",typ:"stul",nazev:"jídelní stůl 160 × 90",x:45,y:420,w:160,h:90,vyska:75,odhad:["vyska"]},{id:"N5",typ:"zidle",nazev:"židle",x:57,y:380,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N6",typ:"zidle",nazev:"židle",x:57,y:515,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N7",typ:"zidle",nazev:"židle",x:107,y:380,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N8",typ:"zidle",nazev:"židle",x:107,y:515,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N9",typ:"zidle",nazev:"židle",x:157,y:380,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N10",typ:"zidle",nazev:"židle",x:157,y:515,w:36,h:35,vyska:90,odhad:["vyska"]},{id:"N11",typ:"skrin",nazev:"komoda 150",x:229,y:537.8,w:150,h:40,vyska:85,odhad:["vyska"]},{id:"N12",typ:"kreslo",nazev:"křeslo",x:217,y:118,w:80,h:80,vyska:80,barva:"#8f9aa8",odhad:["vyska","barva"]},{id:"N13",typ:"linka",nazev:"kuchyňská linka 450 × 60",x:471,y:133.7,w:60,h:450,vyska:90,odhad:["vyska","kuchyn","horni","moduly"],predni:"x-",pozn:"půdorys 450 × 60 z V9 (tam ještě IKEA); pořadí podle Moniky 23. 11. 2026 – od obvodové stěny u stoupačky: lednice, spíž, dřez, myčka (za myčkou nejdou trubky), zbytek návrh; rozdělení na moduly, horní řada a výšky korpusů jsou návrh – finál Nobilia Easy Slim / LISA ze SIKO (leden 2027)",moduly:[{sirka:60,typ:"dvirka",nazev:"příprava"},{sirka:60,typ:"trouba",naDesce:"varna-deska",nazev:"varná deska + trouba"},{sirka:60,typ:"zasuvky",nazev:"příprava"},{sirka:60,typ:"mycka",nazev:"myčka"},{sirka:60,typ:"drez",nazev:"dřez"},{sirka:30,typ:"zasuvky",nazev:"zásuvky"},{sirka:60,typ:"vysoka-skrin",nazev:"spíž"},{sirka:60,typ:"vysoka-lednice",nazev:"lednice"}],horni:[{sirka:60,typ:"skrinka"},{sirka:60,typ:"digestor",nazev:"digestoř"},{sirka:60,typ:"skrinka"},{sirka:60,typ:"otevrena-police",nazev:"police"},{sirka:60,typ:"skrinka"},{sirka:30,typ:"skrinka"}],kuchyn:{sokl:10,deska:3.8,horniOd:145,horniVyska:70,horniHloubka:35,vysoka:215,zastena:!0,led:!0}},{id:"N14",typ:"skrin",nazev:"botník za vstupními dveřmi (zavěšený) 24 × 120",x:796,y:5,w:24,h:120,vyska:90,odhad:!0,odVysky:30,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): za otevřeným křídlem zbývá 30 cm k P2 → hloubka 24; pod ním 30 cm na vysavač – ověřit, že se vejde"},{id:"N15",typ:"stul",nazev:"lavice / taburet",x:790,y:130,w:30,h:30,vyska:45,odhad:["vyska"]},{id:"N17",typ:"skrin",nazev:"skříňka zádveří hl. 35",x:466,y:5,w:60,h:35,vyska:240,odhad:!0,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): hloubka 35 (modul), mezi ní a dveřmi do obýváku 10 cm odsazení"},{id:"N26",typ:"skrin",nazev:"šatní skříň ložnice 1",x:835,y:5,w:60,h:140,vyska:240,odhad:["vyska"]},{id:"N27",typ:"postel",nazev:"postel 160 × 200",x:1e3,y:5,w:160,h:200,vyska:50,odhad:["vyska"]},{id:"N28",typ:"nocni-stolek",nazev:"noční stolek",x:958,y:5,w:37,h:40,vyska:50,odhad:["vyska"]},{id:"N29",typ:"nocni-stolek",nazev:"noční stolek",x:1165,y:5,w:37,h:40,vyska:50,odhad:["vyska"]},{id:"N39",typ:"skrin",nazev:"věšák na kabáty nad botníkem",x:812,y:30,w:8,h:95,vyska:10,odVysky:165,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): začíná až u y 30, aby nebránil rozvaděči; kabáty přečnívají 30–40 cm → mohou bránit otevření křídla na 90°, ověřit",odhad:!0},{id:"N40",typ:"skrin",nazev:"úložná skříň 90 × 90 (vysavač, kýbl, smeták, žehlicí prkno)",x:541,y:135,w:90,h:230,vyska:240,predni:"x+",pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): na místě, kudy se chodilo do WC; korpus ~70 + dvířka s úložnou hloubkou ~20"},{id:"N18",typ:"predstena",nazev:"předstěna WC (Geberit) na boku šachty",x:541,y:416,w:18,h:68.4,vyska:120,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): na východním líci šachty, odpad mísy rovnou do šachty",odhad:!0,predni:"x-"},{id:"N19",typ:"wc",nazev:"WC mísa závěsná (otočená o 90°)",x:559,y:430,w:53,h:36,vyska:42,predni:"x+",odhad:["y"],pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): osa mísy 44 cm od stěny k sousedovi; vedle mísy (k P4) volno pro pomocníka"},{id:"N21",typ:"sprcha",nazev:"sprcha 90 × 90, plochá vanička zvednutá ~12 cm",x:730,y:494.6,w:90,h:90,vyska:200,odVysky:12,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): na místě pračky z V9; pevný díl na straně umyvadla + otvíravé dveře na pantech do koupelny (model kreslí čtvrtkruh); spád k šachtě",odhad:!0,predni:"x-"},{id:"N41",typ:"sedatko",nazev:"sklápěcí sedátko ve sprše",x:752,y:539.6,w:35,h:45,vyska:5,odVysky:45,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): na P2 – betonová stěna u sprchy NENÍ (P2 i P4 jsou nové příčky) → výztuha / Porfix 150, k ověření u Fryče",odhad:!0},{id:"N23",typ:"pracka",nazev:"pračka + sušička (věž)",x:645,y:524.3,w:60,h:60,vyska:170,predni:"y-",odhad:["x","y"],pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): zrcadlově ke sprše na druhé straně dveří; odpad krátce do šachty"},{id:"N24",typ:"umyvadlo",nazev:"umyvadlo 50 × 40 na P2",x:780,y:416,w:40,h:50,vyska:85,predni:"x-",pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): kde byl žebřík; šířka 50 je maximum, aby nezasáhlo před mísu",odhad:!0},{id:"N25",typ:"zebrik",nazev:"topný žebřík (elektrický?)",x:732,y:381,w:80,h:8,vyska:150,odVysky:60,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): přesunutý na stěnu k sousedovi, bokem od mísy i sprchy",predni:"y+"},{id:"N32",typ:"skrin",nazev:"šatní skříň ložnice 2 150 (3 × 50), hned za dveřmi",x:835,y:379.9,w:60,h:200,vyska:240,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): symetricky s ložnicí 1"},{id:"N43",typ:"skrin",nazev:"nízká komoda 120 × 40",x:975,y:276,w:120,h:40,vyska:90,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): místo skříně 240 × 60, na ose postelí (TV nad ní)",odhad:!0},{id:"N33",typ:"postel",nazev:"postel 90 × 200",x:977,y:379,w:90,h:200,vyska:50,odhad:["x"]},{id:"N35",typ:"nocni-stolek",nazev:"noční stolek",x:1073,y:539,w:35,h:40,vyska:50,odhad:!0},{id:"N44",typ:"nocni-stolek",nazev:"noční stolek",x:1208,y:540,w:35,h:40,vyska:50,odhad:!0},{id:"N34",typ:"postel",nazev:"postel 90 × 200",x:1112,y:379,w:90,h:200,vyska:50,odhad:["x"],pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): k oknu zbývá 50 cm, k radiátoru 31"},{id:"N36",typ:"stul",nazev:"pracovní stůl 110 × 50 v rohu",x:1112,y:276,w:110,h:50,vyska:75,odhad:!0},{id:"N37",typ:"zidle",nazev:"židle",x:1149,y:317,w:35,h:40,vyska:90,odhad:!0},{id:"N42",typ:"skrin",nazev:"botník za vstupními dveřmi (zavěšený) 24 × 120",x:546,y:5,w:120,h:24,vyska:90,odhad:!0,odVysky:30,pozn:"V10 návrh 29. 11. 2026 (konzultace Monika): za otevřeným křídlem zbývá 30 cm k P2 → hloubka 24; pod ním 30 cm na vysavač – ověřit, že se vejde",predni:"y+"}],Af=[{id:"E0",typ:"rozvadec",x:815,y:0,vyska:150,pozn:"jističe vedle vstupu (JPG) – výška odhad",odhad:["vyska"]},{id:"E1",typ:"vypinac",x:531,y:145,vyska:105,pozn:"u dveří z chodby"},{id:"E2",typ:"dvojzasuvka",x:105,y:0,vyska:30,pozn:"TV",odhad:!0},{id:"E3",typ:"dvojzasuvka",x:195,y:0,vyska:30,pozn:"TV",odhad:!0},{id:"E4",typ:"datova",x:150,y:0,vyska:30,pozn:"TV / router",odhad:!0},{id:"E5",typ:"dvojzasuvka",x:330,y:0,vyska:30,pozn:"u křesla",odhad:!0},{id:"E6",typ:"zasuvka",x:0,y:349,vyska:30,pozn:"pilíř mezi okny",odhad:!0},{id:"E7",typ:"dvojzasuvka",x:305,y:583.1,vyska:30,pozn:"komoda",odhad:!0},{id:"E8",typ:"zasuvka",x:110,y:582.4,vyska:30,pozn:"jídelna",odhad:!0},{id:"E9",typ:"dvojzasuvka",x:531,y:269.9,vyska:110,pozn:"linka – nad deskou"},{id:"E10",typ:"dvojzasuvka",x:531,y:174.2,vyska:110,pozn:"linka – příprava"},{id:"E11",typ:"zasuvka",x:531,y:440,vyska:110,pozn:"linka – příprava",odhad:!0},{id:"E12",typ:"zasuvka",x:531,y:215,vyska:30,pozn:"lednice",odhad:!0},{id:"E13",typ:"zasuvka",x:531,y:305,vyska:30,pozn:"varná deska + trouba (samostatný okruh?)",odhad:!0},{id:"E14",typ:"zasuvka",x:531,y:305,vyska:200,pozn:"digestoř",odhad:!0},{id:"E15",typ:"zasuvka",x:531,y:545,vyska:30,pozn:"myčka",odhad:!0},{id:"E16",typ:"svetlo",x:150,y:140,vyska:253,pozn:"sezení",odhad:!0},{id:"E17",typ:"svetlo",x:125,y:465,vyska:253,pozn:"nad jídelním stolem",odhad:!0},{id:"E18",typ:"svetlo",x:400,y:330,vyska:253,pozn:"před linkou",odhad:!0},{id:"E19",typ:"vypinac",x:682,y:0,vyska:105,pozn:"u vstupu",odhad:!0},{id:"E20",typ:"svetlo",x:680,y:65,vyska:253,pozn:"zádveří",odhad:!0},{id:"E21",typ:"svetlo",x:700,y:250,vyska:253,pozn:"chodba",odhad:!0},{id:"E22",typ:"zasuvka",x:820,y:263.3,vyska:30,pozn:"v úložné skříni (nabíjení vysavače) – V10"},{id:"E24",typ:"vypinac",x:734.8,y:370,vyska:105,pozn:"koupelna + WC – z chodby, mezi úložnou skříní a zárubní (14 cm) – V10"},{id:"E26",typ:"svetlo",x:678,y:470,vyska:253,pozn:"koupelna + WC – V10"},{id:"E27",typ:"zasuvka",x:620,y:380,vyska:120,pozn:"u umyvadla – zóny ověřit u elektrikáře – V10"},{id:"E28",typ:"dvojzasuvka",x:820,y:402.9,vyska:120,pozn:"pračka + sušička – V10"},{id:"E29",typ:"zasuvka",x:660.6,y:584.3,vyska:30,pozn:"topný žebřík – V10"},{id:"E30",typ:"vypinac",x:830,y:156.7,vyska:105,pozn:"u dveří"},{id:"E31",typ:"dvojzasuvka",x:949.3,y:0,vyska:30,pozn:"u postele"},{id:"E33",typ:"dvojzasuvka",x:1209.1,y:0,vyska:30,pozn:"stůl"},{id:"E35",typ:"svetlo",x:1040,y:130,vyska:253,pozn:"ložnice 1",odhad:!0},{id:"E36",typ:"vypinac",x:830,y:370.8,vyska:105,pozn:"ložnice 2 – u dveří – V10"},{id:"E37",typ:"dvojzasuvka",x:1073.1,y:585.8,vyska:30,pozn:"ložnice 2 – u postele 1 – V10"},{id:"E38",typ:"dvojzasuvka",x:1189.5,y:271,vyska:30,pozn:"ložnice 2 – PC u stolu – V10"},{id:"E40",typ:"zasuvka",x:931.3,y:271,vyska:30,pozn:"ložnice 2 – u podlahy (mimo křídlo dveří) – V10"},{id:"E41",typ:"svetlo",x:1040,y:430,vyska:253,pozn:"ložnice 2",odhad:!0},{id:"E42",typ:"dvojzasuvka",x:138,y:0,vyska:110,pozn:"za TV (skrytá)",odhad:!0},{id:"E43",typ:"datova",x:162,y:0,vyska:110,pozn:"za TV (skrytá)",odhad:!0},{id:"E44",typ:"zasuvka",x:830,y:156.1,vyska:30,pozn:"ložnice 1 – pod vypínačem – V10"},{id:"E45",typ:"zasuvka",x:1085.4,y:261,vyska:100,pozn:"ložnice 1 – TV na ose postele – V10"},{id:"E46",typ:"zasuvka",x:830,y:373.3,vyska:30,pozn:"ložnice 2 – pod vypínačem – V10"},{id:"E48",typ:"zasuvka",x:1070.6,y:271,vyska:100,pozn:"ložnice 2 – TV na ose postelí, nad komodou – V10"},{id:"E49",typ:"datova",x:1205,y:261,vyska:30,pozn:""},{id:"E50",typ:"datova",x:1205.9,y:271,vyska:30,pozn:""},{id:"E51",typ:"dvojzasuvka",x:1189.5,y:261,vyska:30,pozn:""},{id:"E47",typ:"zasuvka",x:677.7,y:0,vyska:30,pozn:""}],Cf=[{id:"V1",typ:"voda",nazev:"voda → dřez + myčka",body:[[590,555.1],[541,555.1],[521,555.1],[521,360]]},{id:"V2",typ:"odpad",nazev:"odpad dřez + myčka",body:[[570,563.1],[520,563.1],[520,361]]},{id:"V3",typ:"odpad",nazev:"odpad WC (rovnou do šachty)",body:[[645,540],[615,540]],odhad:!0},{id:"V4",typ:"voda",nazev:"voda → WC",body:[[590,554.1],[645,554.1]],odhad:!0},{id:"V5",typ:"voda",nazev:"voda → pračka",body:[[590,554.1],[590,440]],odhad:!0},{id:"V6",typ:"voda",nazev:"voda → umyvadlo + sprcha",body:[[620,579],[816,579],[816,425]],odhad:!0},{id:"V7",typ:"odpad",nazev:"odpad sprcha + umyvadlo (pod zvednutou vaničkou, ověřit spád ~2 %)",body:[[795,437],[812,437],[812,576],[636,576]]},{id:"V8",typ:"odpad",nazev:"odpad pračka (krátce do šachty)",body:[[571,440],[571,516]],odhad:!0}],Rf={pozn:"Výchozí výšky jsou editovatelné předvolby, NE norma – finální slovo má elektrikář.",vysky:{zasuvka:30,dvojzasuvka:30,datova:30,vypinac:105,linka:110,svetlo:253,rozvadec:150},odhad:!0},kf={wcPredMisou:80,pruchodPostel:60,predLinkou:100,predSkrini:50},Pf={odhad:!0,pozn:"barvy jsou jen orientační vzorky, ne konkrétní dekory",podlaha:{aktivni:"dub-sedy-svetly",volby:{"dub-svetly":{nazev:"vinyl dub světlý",barva:"#c9a97c"},"dub-sedy":{nazev:"vinyl dub šedý",barva:"#a39c90"},"dub-medovy":{nazev:"vinyl dub medový",barva:"#b58a4f"},"dub-sedy-svetly":{nazev:"vinyl dub světle šedý (reference)",barva:"#b3aba0"}}},obklad:{aktivni:"kremovy",vyska:253,format:[60,25],spara:.2,barvaSpary:"#e9e4d8",pozn:"formát š × v na ležato; 60 × 25 je ODHAD z poměru stran na fotce podklady/koupelna/obklad-showroom-3-vzory.png (horní vzor) – ověřit u Fryče. Výška se ořízne stropem.",volby:{kremovy:{nazev:"obklad krémový (showroom, horní vzor)",barva:"#e8e1d2"},bily:{nazev:"obklad bílý",barva:"#f2f2ee"},bezovy:{nazev:"obklad béžový",barva:"#ddd0bb"},sedy:{nazev:"obklad šedý",barva:"#b9bcbd"}}},dlazba:{aktivni:"seda",volby:{seda:{nazev:"dlažba šedá (RAKO)",barva:"#9a9c9c"},bezova:{nazev:"dlažba béžová",barva:"#c8bba4"}}},kuchyn:{aktivni:"lisa-svetla",pozn:"barvy odečtené okem z fotek v podklady/kuchyn/ – ne vzorník",volby:{"lisa-svetla":{nazev:"LISA světlá lesk + beton (cíl)",barva:"#eceae4",lesk:!0,deska:"#c6c5c1",deskaVzor:"beton",zastena:"#c6c5c1",drez:"#2b2c2e",uchytka:"madlo",uchytky:"#8d8b86",otevrenePolice:!1},"lisa-siko":{nazev:"LISA SIKO – kašmír mat + bronz",barva:"#d6cbbb",lesk:!1,deska:"#5a4136",deskaVzor:"bronz",zastena:null,drez:"#b0703f",drezKov:!0,baterie:"#b0703f",uchytka:"lista",uchytky:"#cfc6b8",sokl:"#d6cbbb",otevrenePolice:!0}}}},Df={aktivni:"v10",volby:{v10:"V10 – sprcha 90 × 90 u dveří"}},Lf={meta:Mf,obrys:bf,steny:Sf,mistnosti:Ef,pevne:Tf,nabytek:wf,elektro:Af,vedeni:Cf,predvolby:Rf,kontroly:kf,materialy:Pf,varianty:Df},Ei={v9:{nazev:"V9 – WC a koupelna zvlášť",soubor:"byt.json",seed:xf,key:"s2258-byt-v1"},v10:{nazev:"V10 – spojené WC + koupelna (návrh)",soubor:"byt-v10.json",seed:Lf,key:"s2258-byt-v10"},v11:{nazev:"V11 – kuchyň u protější stěny, WC a koupelna zvlášť (návrh)",soubor:"byt-v11.json",seed:V11S,key:"s2258-byt-v11"}},Ed="s2258-dispozice";function zf(){const i=location.hash.match(/[#&](v9|v10|v11)(?=&|@|$)/);if(i)return i[1];try{const t=localStorage.getItem(Ed);if(t&&Ei[t])return t}catch{}return"v11"}let Ji=zf();function If(i){if(Ei[i]){Ji=i;try{localStorage.setItem(Ed,i)}catch{}}}const jl=()=>Ei[Ji].key,Hs=()=>JSON.parse(JSON.stringify(Ei[Ji].seed));function Td(){const i=jl();try{const t=localStorage.getItem(i);if(t){const e=JSON.parse(t);if(e.steny&&e.nabytek&&e.elektro)return Nf(e)}}catch{}return Hs()}function Nf(i){var a;const t=Hs(),e=t.nabytek.find(r=>r.typ==="linka"),n=i.materialy,s=t.materialy;for(const r of i.nabytek)r.typ==="linka"&&e&&(!((a=r.moduly)!=null&&a.length)||r.moduly.some(o=>typeof o.sirka!="number"))&&(r.moduly=e.moduly,r.horni=e.horni,r.kuchyn=e.kuchyn);for(const r of Object.keys(s)){const o=n[r],l=s[r];l!=null&&l.volby&&(!(o!=null&&o.volby)||Object.keys(l.volby).some(c=>!o.volby[c]))&&(n[r]={...l,aktivni:o!=null&&o.volby&&o.volby[l.aktivni]&&l.volby[o.aktivni]?o.aktivni:l.aktivni})}return i}function wd(i){try{localStorage.setItem(jl(),JSON.stringify(i))}catch{}}function Uf(){try{localStorage.removeItem(jl())}catch{}}const Qn={zasuvka:{nazev:"zásuvka",zn:"Z",barva:"#d9480f"},dvojzasuvka:{nazev:"dvojzásuvka",zn:"2Z",barva:"#c92a2a"},vypinac:{nazev:"vypínač",zn:"V",barva:"#2b8a3e"},datova:{nazev:"datová zásuvka",zn:"D",barva:"#1864ab"},svetlo:{nazev:"světlo",zn:"✕",barva:"#e67700"},rozvadec:{nazev:"rozvaděč / jističe",zn:"R",barva:"#5f3dc4"}};function Se(i){const t=i.b[0]-i.a[0],e=i.b[1]-i.a[1],n=Math.hypot(t,e),s=t/n,a=e/n;return{ux:s,uy:a,nx:-a,ny:s,len:n}}function ga(i){const t=Se(i),e=[];let n=0;for(const s of[...i.otvory].sort((a,r)=>a.od-r.od))s.od>n&&e.push([n,s.od]),n=s.od+s.sirka;return n<t.len&&e.push([n,t.len]),e}function $o(i,t,e){const n=Se(i),s=i.tl/2,a=(r,o)=>[i.a[0]+n.ux*r+n.nx*o,i.a[1]+n.uy*r+n.ny*o];return[a(t,-s),a(e,-s),a(e,s),a(t,s)]}function xi(i){if(!i.natoceni)return{x:i.x,y:i.y,w:i.w,h:i.h};const t=i.natoceni*Math.PI/180,e=Math.abs(Math.cos(t)),n=Math.abs(Math.sin(t)),s=i.w*e+i.h*n,a=i.w*n+i.h*e;return{x:i.x+i.w/2-s/2,y:i.y+i.h/2-a/2,w:s,h:a}}const Of=i=>[i.obrys.delka/2,i.obrys.sirkaPark/2];function Qi(i,t,e){let n=null,s=1/0;const a=Of(i);for(const r of i.steny){if(r.stav==="bourana")continue;const o=Se(r),l=t-r.a[0],c=e-r.a[1],h=Math.max(0,Math.min(o.len,l*o.ux+c*o.uy));let u=l*o.nx+c*o.ny>=0?1:-1;r.typ==="obvod"&&(u=(a[0]-r.a[0])*o.nx+(a[1]-r.a[1])*o.ny>=0?1:-1);const d=r.a[0]+o.ux*h+o.nx*u*r.tl/2,f=r.a[1]+o.uy*h+o.ny*u*r.tl/2,v=Math.hypot(t-d,e-f);v<s&&(s=v,n={x:Math.round(d*10)/10,y:Math.round(f*10)/10,stena:r,nx:o.nx*u,ny:o.ny*u})}return n}function Ff(i,t,e){let n=!1;for(let s=0,a=i.length-1;s<i.length;a=s++){const[r,o]=i[s],[l,c]=i[a];o>e!=c>e&&t<(l-r)*(e-o)/(c-o)+r&&(n=!n)}return n}function Bf(i){let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=i[n][0]*i[e][1]-i[e][0]*i[n][1];return Math.abs(t)/2}const to=(i,t,e)=>i.mistnosti.find(n=>Ff(n.poly,t,e));function Ad(i,t){if(t.typ==="svetlo")return{mistnost:to(i,t.x,t.y),snap:null};const e=Qi(i,t.x,t.y);return{mistnost:e?to(i,e.x+e.nx*6,e.y+e.ny*6):to(i,t.x,t.y),snap:e}}const ss=(i,t)=>t.filter(e=>!e.varianta||e.varianta===i.varianty.aktivni),_a=(i,t)=>i.obrys.sirkaPark+(i.obrys.sirkaUlice-i.obrys.sirkaPark)*t/i.obrys.delka,et=i=>Math.round(i*10)/10;function Qs(i,t){let e=t.length+1;for(;t.some(n=>n.id===i+e);)e++;return i+e}const Vf="modulepreload",Hf=function(i){return"/"+i},kc={},Gf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),o=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));s=Promise.allSettled(e.map(l=>{if(l=Hf(l),l in kc)return;kc[l]=!0;const c=l.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":Vf,c||(u.as="script"),u.crossOrigin="",u.href=l,o&&u.setAttribute("nonce",o),document.head.appendChild(u),c)return new Promise((d,f)=>{u.addEventListener("load",d),u.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return s.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yl="170",Ps={ROTATE:0,DOLLY:1,PAN:2},Cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wf=0,Pc=1,$f=2,Cd=1,Rd=2,Yn=3,Ti=0,We=1,nn=2,De=0,Ds=1,Dc=2,Lc=3,zc=4,kd=5,vn=100,Xf=101,jf=102,Yf=103,qf=104,ha=200,Kf=201,Zf=202,Jf=203,Xo=204,jo=205,Yo=206,Qf=207,qo=208,tp=209,ep=210,np=211,ip=212,sp=213,ap=214,Ko=0,Zo=1,Jo=2,Is=3,Qo=4,tl=5,el=6,nl=7,Pd=0,rp=1,op=2,Mi=0,Dd=1,Ld=2,zd=3,ql=4,lp=5,Id=6,Nd=7,Ic="attached",cp="detached",Ud=300,Ns=301,Us=302,il=303,sl=304,Fr=306,ti=1e3,Wi=1001,al=1002,$e=1003,hp=1004,Da=1005,Dn=1006,eo=1007,$i=1008,In=1009,Od=1010,Fd=1011,xa=1012,Kl=1013,ts=1014,xn=1015,ei=1016,Zl=1017,Jl=1018,es=1020,Bd=35902,Vd=1021,Hd=1022,an=1023,Gd=1024,Wd=1025,Ls=1026,ns=1027,Ql=1028,tc=1029,$d=1030,ec=1031,nc=1033,mr=33776,vr=33777,yr=33778,gr=33779,rl=35840,ol=35841,ll=35842,cl=35843,hl=36196,dl=37492,ul=37496,fl=37808,pl=37809,ml=37810,vl=37811,yl=37812,gl=37813,_l=37814,xl=37815,Ml=37816,bl=37817,Sl=37818,El=37819,Tl=37820,wl=37821,_r=36492,Al=36494,Cl=36495,Xd=36283,Rl=36284,kl=36285,Pl=36286,Ar=2300,Dl=2301,no=2302,Nc=2400,Uc=2401,Oc=2402,dp=2500,tM=0,eM=1,nM=2,up=3200,fp=3201,ic=0,pp=1,fi="",He="srgb",Gs="srgb-linear",Br="linear",ae="srgb",cs=7680,Fc=519,mp=512,vp=513,yp=514,jd=515,gp=516,_p=517,xp=518,Mp=519,Ll=35044,Bc="300 es",qn=2e3,Cr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vc=1234567;const fa=Math.PI/180,Os=180/Math.PI;function cn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function sc(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sp(i,t,e){return i!==t?(e-i)/(t-i):0}function pa(i,t,e){return(1-e)*i+e*t}function Ep(i,t,e,n){return pa(i,t,1-Math.exp(-e*n))}function Tp(i,t=1){return t-Math.abs(sc(i,t*2)-t)}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rp(i,t){return i+Math.random()*(t-i)}function kp(i){return i*(.5-Math.random())}function Pp(i){i!==void 0&&(Vc=i);let t=Vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(i){return i*fa}function Lp(i){return i*Os}function zp(i){return(i&i-1)===0&&i!==0}function Ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Up(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),d=r((t-n)/2),f=a((n-t)/2),v=r((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Op={DEG2RAD:fa,RAD2DEG:Os,generateUUID:cn,clamp:Ae,euclideanModulo:sc,mapLinear:bp,inverseLerp:Sp,lerp:pa,damp:Ep,pingpong:Tp,smoothstep:wp,smootherstep:Ap,randInt:Cp,randFloat:Rp,randFloatSpread:kp,seededRandom:Pp,degToRad:Dp,radToDeg:Lp,isPowerOfTwo:zp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Np,setQuaternionFromProperEuler:Up,normalize:re,denormalize:yn};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,a,r,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],g=s[0],m=s[3],p=s[6],S=s[1],M=s[4],x=s[7],z=s[2],C=s[5],k=s[8];return a[0]=r*g+o*S+l*z,a[3]=r*m+o*M+l*C,a[6]=r*p+o*x+l*k,a[1]=c*g+h*S+u*z,a[4]=c*m+h*M+u*C,a[7]=c*p+h*x+u*k,a[2]=d*g+f*S+v*z,a[5]=d*m+f*M+v*C,a[8]=d*p+f*x+v*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,v=e*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*r)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*a-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(r*e-n*a)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const io=new Yt;function Yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fp(){const i=Ma("canvas");return i.style.display="block",i}const Hc={};function da(i){i in Hc||(Hc[i]=!0,console.warn(i))}function Bp(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Vp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?Br:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Gc=[.64,.33,.3,.6,.15,.06],Wc=[.2126,.7152,.0722],$c=[.3127,.329],Xc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Gs]:{primaries:Gc,whitePoint:$c,transfer:Br,toXYZ:Xc,fromXYZ:jc,luminanceCoefficients:Wc,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:Gc,whitePoint:$c,transfer:ae,toXYZ:Xc,fromXYZ:jc,luminanceCoefficients:Wc,outputColorSpaceConfig:{drawingBufferColorSpace:He}}});let hs;class Gp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=Ma("canvas")),hs.width=t.width,hs.height=t.height;const n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ma("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Jn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wp=0;class qd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=cn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(so(s[r].image)):a.push(so(s[r]))}else a=so(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $p=0;class Le extends as{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Wi,s=Wi,a=Dn,r=$i,o=an,l=In,c=Le.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=cn(),this.name="",this.source=new qd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Ud;Le.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,s=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,z=(p+1)/2,C=(h+d)/4,k=(u+g)/4,D=(v+m)/4;return M>x&&M>z?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=C/n,a=k/n):x>z?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=C/s,a=D/s):z<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(z),n=k/a,s=D/a),this.set(n,s,a,e),this}let S=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(u-g)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xp extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Le(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new qd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kd extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jp extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=a[r+0],f=a[r+1],v=a[r+2],g=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-o;const p=l*d+c*f+h*v+u*g,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const z=Math.sqrt(M),C=Math.atan2(z,p*S);m=Math.sin(m*C)/z,o=Math.sin(o*C)/z}const x=o*S;if(l=l*m+d*x,c=c*m+f*x,h=h*m+v*x,u=u*m+g*x,m===1-o){const z=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=z,c*=z,h*=z,u*=z}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],v=a[r+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),d=l(n/2),f=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new L,Yc=new wi;class ni{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(a,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),za.subVectors(this.max,ta),ds.subVectors(t.a,ta),us.subVectors(t.b,ta),fs.subVectors(t.c,ta),ri.subVectors(us,ds),oi.subVectors(fs,us),ki.subVectors(ds,fs);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-ki.z,ki.y,ri.z,0,-ri.x,oi.z,0,-oi.x,ki.z,0,-ki.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-ki.y,ki.x,0];return!ro(e,ds,us,fs,za)||(e=[1,0,0,0,1,0,0,0,1],!ro(e,ds,us,fs,za))?!1:(Ia.crossVectors(ri,oi),e=[Ia.x,Ia.y,Ia.z],ro(e,ds,us,fs,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vn=[new L,new L,new L,new L,new L,new L,new L,new L],fn=new L,La=new ni,ds=new L,us=new L,fs=new L,ri=new L,oi=new L,ki=new L,ta=new L,za=new L,Ia=new L,Pi=new L;function ro(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Pi.fromArray(i,a);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yp=new ni,ea=new L,oo=new L;class ii{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);const e=ea.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(oo)),this.expandByPoint(ea.copy(t.center).sub(oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new L,lo=new L,Na=new L,li=new L,co=new L,Ua=new L,ho=new L;class wa{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),li.copy(this.origin).sub(lo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Na),o=li.dot(this.direction),l=-li.dot(Na),c=li.lengthSq(),h=Math.abs(1-r*r);let u,d,f,v;if(h>0)if(u=r*l-o,d=r*o-l,v=a*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lo).addScaledVector(Na,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,a){co.subVectors(e,t),Ua.subVectors(n,t),ho.crossVectors(co,Ua);let r=this.direction.dot(ho),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;li.subVectors(this.origin,t);const l=o*this.direction.dot(Ua.crossVectors(li,Ua));if(l<0)return null;const c=o*this.direction.dot(co.cross(li));if(c<0||l+c>r)return null;const h=-o*li.dot(ho);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,s,a,r,o,l,c,h,u,d,f,v,g,m){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,u,d,f,v,g,m)}set(t,e,n,s,a,r,o,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),a=1/ps.setFromMatrixColumn(t,1).length(),r=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,v=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*o,e[4]=v*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-v,e[6]=g+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*o,e[4]=-r*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=r*h,e[9]=g-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,v=o*h,g=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=r*l,f=r*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=r*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Kp)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ci.crossVectors(n,tn),ci.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ci.crossVectors(n,tn)),ci.normalize(),Oa.crossVectors(tn,ci),s[0]=ci.x,s[4]=Oa.x,s[8]=tn.x,s[1]=ci.y,s[5]=Oa.y,s[9]=tn.y,s[2]=ci.z,s[6]=Oa.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],g=n[6],m=n[10],p=n[14],S=n[3],M=n[7],x=n[11],z=n[15],C=s[0],k=s[4],D=s[8],_=s[12],y=s[1],E=s[5],w=s[9],R=s[13],I=s[2],G=s[6],U=s[10],Z=s[14],B=s[3],tt=s[7],ct=s[11],ft=s[15];return a[0]=r*C+o*y+l*I+c*B,a[4]=r*k+o*E+l*G+c*tt,a[8]=r*D+o*w+l*U+c*ct,a[12]=r*_+o*R+l*Z+c*ft,a[1]=h*C+u*y+d*I+f*B,a[5]=h*k+u*E+d*G+f*tt,a[9]=h*D+u*w+d*U+f*ct,a[13]=h*_+u*R+d*Z+f*ft,a[2]=v*C+g*y+m*I+p*B,a[6]=v*k+g*E+m*G+p*tt,a[10]=v*D+g*w+m*U+p*ct,a[14]=v*_+g*R+m*Z+p*ft,a[3]=S*C+M*y+x*I+z*B,a[7]=S*k+M*E+x*G+z*tt,a[11]=S*D+M*w+x*U+z*ct,a[15]=S*_+M*R+x*Z+z*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+a*l*u-s*c*u-a*o*d+n*c*d+s*o*f-n*l*f)+g*(+e*l*f-e*c*d+a*r*d-s*r*f+s*c*h-a*l*h)+m*(+e*c*u-e*o*f-a*r*u+n*r*f+a*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],S=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,M=v*d*c-h*m*c-v*l*f+r*m*f+h*l*p-r*d*p,x=h*g*c-v*u*c+v*o*f-r*g*f-h*o*p+r*u*p,z=v*u*l-h*g*l-v*o*d+r*g*d+h*o*m-r*u*m,C=e*S+n*M+s*x+a*z;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/C;return t[0]=S*k,t[1]=(g*d*a-u*m*a-g*s*f+n*m*f+u*s*p-n*d*p)*k,t[2]=(o*m*a-g*l*a+g*s*c-n*m*c-o*s*p+n*l*p)*k,t[3]=(u*l*a-o*d*a-u*s*c+n*d*c+o*s*f-n*l*f)*k,t[4]=M*k,t[5]=(h*m*a-v*d*a+v*s*f-e*m*f-h*s*p+e*d*p)*k,t[6]=(v*l*a-r*m*a-v*s*c+e*m*c+r*s*p-e*l*p)*k,t[7]=(r*d*a-h*l*a+h*s*c-e*d*c-r*s*f+e*l*f)*k,t[8]=x*k,t[9]=(v*u*a-h*g*a-v*n*f+e*g*f+h*n*p-e*u*p)*k,t[10]=(r*g*a-v*o*a+v*n*c-e*g*c-r*n*p+e*o*p)*k,t[11]=(h*o*a-r*u*a-h*n*c+e*u*c+r*n*f-e*o*f)*k,t[12]=z*k,t[13]=(h*g*s-v*u*s+v*n*d-e*g*d-h*n*m+e*u*m)*k,t[14]=(v*o*s-r*g*s-v*n*l+e*g*l+r*n*m-e*o*m)*k,t[15]=(r*u*s-h*o*s+h*n*l-e*u*l-r*n*d+e*o*d)*k,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,v=a*u,g=r*h,m=r*u,p=o*u,S=l*c,M=l*h,x=l*u,z=n.x,C=n.y,k=n.z;return s[0]=(1-(g+p))*z,s[1]=(f+x)*z,s[2]=(v-M)*z,s[3]=0,s[4]=(f-x)*C,s[5]=(1-(d+p))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(v+M)*k,s[9]=(m-S)*k,s[10]=(1-(d+g))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=ps.set(s[0],s[1],s[2]).length();const r=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const c=1/a,h=1/r,u=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=qn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,v;if(o===qn)f=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Cr)f=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=qn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-a),d=(e+t)*c,f=(n+s)*h;let v,g;if(o===qn)v=(r+a)*u,g=-2*u;else if(o===Cr)v=a*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new L,pn=new Gt,qp=new L(0,0,0),Kp=new L(1,1,1),ci=new L,Oa=new L,tn=new L,qc=new Gt,Kc=new wi;class Sn{constructor(t=0,e=0,n=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class Zd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zp=0;const Zc=new L,ms=new wi,Gn=new Gt,Fa=new L,na=new L,Jp=new L,Qp=new wi,Jc=new L(1,0,0),Qc=new L(0,1,0),th=new L(0,0,1),eh={type:"added"},tm={type:"removed"},vs={type:"childadded",child:null},uo={type:"childremoved",child:null};class me extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new L,e=new Sn,n=new wi,s=new L(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(na,Fa,this.up):Gn.lookAt(Fa,na,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Gn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),uo.child=t,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new L(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new L,Wn=new L,fo=new L,$n=new L,ys=new L,gs=new L,nh=new L,po=new L,mo=new L,vo=new L,yo=new ee,go=new ee,_o=new ee;class gn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){mn.subVectors(s,e),Wn.subVectors(n,e),fo.subVectors(t,e);const r=mn.dot(mn),o=mn.dot(Wn),l=mn.dot(fo),c=Wn.dot(Wn),h=Wn.dot(fo),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,v=(r*h-o*l)*d;return a.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,$n.x),l.addScaledVector(r,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return yo.setScalar(0),go.setScalar(0),_o.setScalar(0),yo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(yo,a.x),r.addScaledVector(go,a.y),r.addScaledVector(_o,a.z),r}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Wn.subVectors(t,e),mn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),mn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;ys.subVectors(s,n),gs.subVectors(a,n),po.subVectors(t,n);const l=ys.dot(po),c=gs.dot(po);if(l<=0&&c<=0)return e.copy(n);mo.subVectors(t,s);const h=ys.dot(mo),u=gs.dot(mo);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ys,r);vo.subVectors(t,a);const f=ys.dot(vo),v=gs.dot(vo);if(v>=0&&f<=v)return e.copy(a);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(gs,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return nh.subVectors(a,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(nh,o);const p=1/(m+g+d);return r=g*p,o=d*p,e.copy(n).addScaledVector(ys,r).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=sc(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=xo(r,a,t+1/3),this.g=xo(r,a,t),this.b=xo(r,a,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Zt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ae(Ne.r*255,0,255))*65536+Math.round(Ae(Ne.g*255,0,255))*256+Math.round(Ae(Ne.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,a=Ne.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=He){Zt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ba);const n=pa(hi.h,Ba.h,e),s=pa(hi.s,Ba.s,e),a=pa(hi.l,Ba.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Vt;Vt.NAMES=Jd;let em=0;class Ci extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=cn(),this.name="",this.blending=Ds,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=jo,this.blendEquation=vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Aa extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new L,Va=new lt;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),a=re(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class Qd extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tu extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nm=0;const on=new Gt,Mo=new me,_s=new L,en=new ni,ia=new ni,ke=new L;class Xe extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?tu:Qd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Yt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Mo.lookAt(t),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];en.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(en.min,ia.min),en.expandByPoint(ke),ke.addVectors(en.max,ia.max),en.expandByPoint(ke)):(en.expandByPoint(ia.min),en.expandByPoint(ia.max))}en.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ke.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),ke.add(_s)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;const c=new L,h=new L,u=new L,d=new lt,f=new lt,v=new lt,g=new L,m=new L;function p(D,_,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),d.fromBufferAttribute(a,D),f.fromBufferAttribute(a,_),v.fromBufferAttribute(a,y),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const E=1/(f.x*v.y-v.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(E),o[D].add(g),o[_].add(g),o[y].add(g),l[D].add(m),l[_].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,_=S.length;D<_;++D){const y=S[D],E=y.start,w=y.count;for(let R=E,I=E+w;R<I;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const M=new L,x=new L,z=new L,C=new L;function k(D){z.fromBufferAttribute(s,D),C.copy(z);const _=o[D];M.copy(_),M.sub(z.multiplyScalar(z.dot(_))).normalize(),x.crossVectors(C,_);const E=x.dot(l[D])<0?-1:1;r.setXYZW(D,M.x,M.y,M.z,E)}for(let D=0,_=S.length;D<_;++D){const y=S[D],E=y.start,w=y.count;for(let R=E,I=E+w;R<I;R+=3)k(t.getX(R+0)),k(t.getX(R+1)),k(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,a=new L,r=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ih=new Gt,Di=new wa,Ha=new ii,sh=new L,Ga=new L,Wa=new L,$a=new L,bo=new L,Xa=new L,ah=new L,ja=new L;class $t extends me{constructor(t=new Xe,e=new Aa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Xa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(bo.fromBufferAttribute(u,t),r?Xa.addScaledVector(bo,h):Xa.addScaledVector(bo.sub(e),h))}e.add(Xa)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(a),Di.copy(t.ray).recast(t.near),!(Ha.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Ha,sh)===null||Di.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(a).invert(),Di.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,z=M;x<z;x+=3){const C=o.getX(x),k=o.getX(x+1),D=o.getX(x+2);s=Ya(this,p,t,n,c,h,u,C,k,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const S=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Ya(this,r,t,n,c,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,z=M;x<z;x+=3){const C=x,k=x+1,D=x+2;s=Ya(this,p,t,n,c,h,u,C,k,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const S=m,M=m+1,x=m+2;s=Ya(this,r,t,n,c,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function im(i,t,e,n,s,a,r,o){let l;if(t.side===We?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Ti,o),l===null)return null;ja.copy(o),ja.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Ya(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Ga),i.getVertexPosition(l,Wa),i.getVertexPosition(c,$a);const h=im(i,t,e,n,Ga,Wa,$a,ah);if(h){const u=new L;gn.getBarycoord(ah,Ga,Wa,$a,u),s&&(h.uv=gn.getInterpolatedAttribute(s,o,l,c,u,new lt)),a&&(h.uv1=gn.getInterpolatedAttribute(a,o,l,c,u,new lt)),r&&(h.normal=gn.getInterpolatedAttribute(r,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};gn.getNormal(Ga,Wa,$a,d.normal),h.face=d,h.barycoord=u}return h}class Ue extends Xe{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function v(g,m,p,S,M,x,z,C,k,D,_){const y=x/k,E=z/D,w=x/2,R=z/2,I=C/2,G=k+1,U=D+1;let Z=0,B=0;const tt=new L;for(let ct=0;ct<U;ct++){const ft=ct*E-R;for(let vt=0;vt<G;vt++){const Nt=vt*y-w;tt[g]=Nt*S,tt[m]=ft*M,tt[p]=I,c.push(tt.x,tt.y,tt.z),tt[g]=0,tt[m]=0,tt[p]=C>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(vt/k),u.push(1-ct/D),Z+=1}}for(let ct=0;ct<D;ct++)for(let ft=0;ft<k;ft++){const vt=d+ft+G*ct,Nt=d+ft+G*(ct+1),j=d+(ft+1)+G*(ct+1),W=d+(ft+1)+G*ct;l.push(vt,Nt,W),l.push(Nt,j,W),B+=6}o.addGroup(f,B,_),f+=B,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Fs(i[e]);for(const s in n)t[s]=n[s]}return t}function sm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const pi={clone:Fs,merge:Be};var am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nu extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new L,rh=new lt,oh=new lt;class Ke extends nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,rh,oh),e.subVectors(oh,rh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,Ms=1;class om extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ke(xs,Ms,t,e);s.layers=this.layers,this.add(s);const a=new Ke(xs,Ms,t,e);a.layers=this.layers,this.add(a);const r=new Ke(xs,Ms,t,e);r.layers=this.layers,this.add(r);const o=new Ke(xs,Ms,t,e);o.layers=this.layers,this.add(o);const l=new Ke(xs,Ms,t,e);l.layers=this.layers,this.add(l);const c=new Ke(xs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class iu extends Le{constructor(t,e,n,s,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lm extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new iu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ue(5,5,5),a=new Oe({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:De});a.uniforms.tEquirect.value=e;const r=new $t(s,a),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=Dn),new om(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const So=new L,cm=new L,hm=new Yt;class ui{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=So.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hm.getNormalMatrix(t),s=this.coplanarPoint(So).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new ii,qa=new L;class ac{constructor(t=new ui,e=new ui,n=new ui,s=new ui,a=new ui,r=new ui){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],g=s[10],m=s[11],p=s[12],S=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-a,d-c,m-f,x-p).normalize(),n[1].setComponents(l+a,d+c,m+f,x+p).normalize(),n[2].setComponents(l+r,d+h,m+v,x+S).normalize(),n[3].setComponents(l-r,d-h,m-v,x-S).normalize(),n[4].setComponents(l-o,d-u,m-g,x-M).normalize(),e===qn)n[5].setComponents(l+o,d+u,m+g,x+M).normalize();else if(e===Cr)n[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function dm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class Vr extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const S=p*d-r;for(let M=0;M<c;M++){const x=M*u-a;v.push(x,-S,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const M=S+c*p,x=S+c*(p+1),z=S+1+c*(p+1),C=S+1+c*p;f.push(M,x,C),f.push(x,z,C)}this.setIndex(f),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.widthSegments,t.heightSegments)}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Im=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Um=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,M0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,K0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_v=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:vm,alphatest_pars_fragment:ym,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:km,color_fragment:Pm,color_pars_fragment:Dm,color_pars_vertex:Lm,color_vertex:zm,common:Im,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Om,displacementmap_vertex:Fm,emissivemap_fragment:Bm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Xm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:s0,envmap_vertex:Ym,fog_vertex:qm,fog_pars_vertex:Km,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:a0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:u0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:y0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:M0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:S0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:w0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:R0,normal_fragment_maps:k0,normal_pars_fragment:P0,normal_pars_vertex:D0,normal_vertex:L0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:O0,opaque_fragment:F0,packing:B0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:W0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Y0,shadowmap_vertex:q0,shadowmask_pars_fragment:K0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:Q0,skinnormal_vertex:tv,specularmap_fragment:ev,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:av,transmission_pars_fragment:rv,uv_pars_fragment:ov,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:hv,background_vert:dv,background_frag:uv,backgroundCube_vert:fv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:vv,depth_vert:yv,depth_frag:gv,distanceRGBA_vert:_v,distanceRGBA_frag:xv,equirect_vert:Mv,equirect_frag:bv,linedashed_vert:Sv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:wv,meshlambert_vert:Av,meshlambert_frag:Cv,meshmatcap_vert:Rv,meshmatcap_frag:kv,meshnormal_vert:Pv,meshnormal_frag:Dv,meshphong_vert:Lv,meshphong_frag:zv,meshphysical_vert:Iv,meshphysical_frag:Nv,meshtoon_vert:Uv,meshtoon_frag:Ov,points_vert:Fv,points_frag:Bv,shadow_vert:Vv,shadow_frag:Hv,sprite_vert:Gv,sprite_frag:Wv},_t={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rn={basic:{uniforms:Be([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Be([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Be([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Be([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Be([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Be([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Be([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Be([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Be([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Be([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Be([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Be([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Be([_t.lights,_t.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Rn.physical={uniforms:Be([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ka={r:0,b:0,g:0},zi=new Sn,$v=new Gt;function Xv(i,t,e,n,s,a,r){const o=new Vt(0);let l=a===!0?0:1,c,h,u=null,d=0,f=null;function v(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function g(S){let M=!1;const x=v(S);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){const x=v(M);x&&(x.isCubeTexture||x.mapping===Fr)?(h===void 0&&(h=new $t(new Ue(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Fs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,C,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(M.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(zi)),h.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ae,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $t(new Vr(2,2),new Oe({name:"BackgroundMaterial",uniforms:Fs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(Ka,eu(i)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:g,addToRenderList:m}}function jv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(y,E,w,R,I){let G=!1;const U=u(R,w,E);a!==U&&(a=U,c(a.object)),G=f(y,R,w,I),G&&v(y,R,w,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,x(y,E,w,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,E,w){const R=w.wireframe===!0;let I=n[y.id];I===void 0&&(I={},n[y.id]=I);let G=I[E.id];G===void 0&&(G={},I[E.id]=G);let U=G[R];return U===void 0&&(U=d(l()),G[R]=U),U}function d(y){const E=[],w=[],R=[];for(let I=0;I<e;I++)E[I]=0,w[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:w,attributeDivisors:R,object:y,attributes:{},index:null}}function f(y,E,w,R){const I=a.attributes,G=E.attributes;let U=0;const Z=w.getAttributes();for(const B in Z)if(Z[B].location>=0){const ct=I[B];let ft=G[B];if(ft===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),ct===void 0||ct.attribute!==ft||ft&&ct.data!==ft.data)return!0;U++}return a.attributesNum!==U||a.index!==R}function v(y,E,w,R){const I={},G=E.attributes;let U=0;const Z=w.getAttributes();for(const B in Z)if(Z[B].location>=0){let ct=G[B];ct===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));const ft={};ft.attribute=ct,ct&&ct.data&&(ft.data=ct.data),I[B]=ft,U++}a.attributes=I,a.attributesNum=U,a.index=R}function g(){const y=a.newAttributes;for(let E=0,w=y.length;E<w;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){const w=a.newAttributes,R=a.enabledAttributes,I=a.attributeDivisors;w[y]=1,R[y]===0&&(i.enableVertexAttribArray(y),R[y]=1),I[y]!==E&&(i.vertexAttribDivisor(y,E),I[y]=E)}function S(){const y=a.newAttributes,E=a.enabledAttributes;for(let w=0,R=E.length;w<R;w++)E[w]!==y[w]&&(i.disableVertexAttribArray(w),E[w]=0)}function M(y,E,w,R,I,G,U){U===!0?i.vertexAttribIPointer(y,E,w,I,G):i.vertexAttribPointer(y,E,w,R,I,G)}function x(y,E,w,R){g();const I=R.attributes,G=w.getAttributes(),U=E.defaultAttributeValues;for(const Z in G){const B=G[Z];if(B.location>=0){let tt=I[Z];if(tt===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const ct=tt.normalized,ft=tt.itemSize,vt=t.get(tt);if(vt===void 0)continue;const Nt=vt.buffer,j=vt.type,W=vt.bytesPerElement,Y=j===i.INT||j===i.UNSIGNED_INT||tt.gpuType===Kl;if(tt.isInterleavedBufferAttribute){const V=tt.data,at=V.stride,pt=tt.offset;if(V.isInstancedInterleavedBuffer){for(let mt=0;mt<B.locationSize;mt++)p(B.location+mt,V.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let mt=0;mt<B.locationSize;mt++)m(B.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let mt=0;mt<B.locationSize;mt++)M(B.location+mt,ft/B.locationSize,j,ct,at*W,(pt+ft/B.locationSize*mt)*W,Y)}else{if(tt.isInstancedBufferAttribute){for(let V=0;V<B.locationSize;V++)p(B.location+V,tt.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let V=0;V<B.locationSize;V++)m(B.location+V);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let V=0;V<B.locationSize;V++)M(B.location+V,ft/B.locationSize,j,ct,ft*W,ft/B.locationSize*V*W,Y)}}else if(U!==void 0){const ct=U[Z];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(B.location,ct);break;case 3:i.vertexAttrib3fv(B.location,ct);break;case 4:i.vertexAttrib4fv(B.location,ct);break;default:i.vertexAttrib1fv(B.location,ct)}}}}S()}function z(){D();for(const y in n){const E=n[y];for(const w in E){const R=E[w];for(const I in R)h(R[I].object),delete R[I];delete E[w]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const E=n[y.id];for(const w in E){const R=E[w];for(const I in R)h(R[I].object),delete R[I];delete E[w]}delete n[y.id]}function k(y){for(const E in n){const w=n[E];if(w[y.id]===void 0)continue;const R=w[y.id];for(const I in R)h(R[I].object),delete R[I];delete w[y.id]}}function D(){_(),r=!0,a!==s&&(a=s,c(a.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:_,dispose:z,releaseStatesOfGeometry:C,releaseStatesOfProgram:k,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Yv(i,t,e){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)r(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qv(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(k){return!(k!==an&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){const D=k===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==In&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==xn&&!D)}function l(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=v>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:z,maxSamples:C}}function Kv(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new ui,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||v===null||v.length===0||a&&!m)a?h(null):c();else{const S=a?0:n,M=S*4;let x=p.clippingState||null;l.value=x,x=h(v,d,M,f);for(let z=0;z!==M;++z)x[z]=e[z];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==g;++M,x+=4)r.copy(u[M]).applyMatrix4(S,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Zv(i){let t=new WeakMap;function e(r,o){return o===il?r.mapping=Ns:o===sl&&(r.mapping=Us),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===il||o===sl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new lm(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class rc extends nu{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Rs=4,lh=[.125,.215,.35,.446,.526,.582],Bi=20,Eo=new rc,ch=new Vt;let To=null,wo=0,Ao=0,Co=!1;const Oi=(1+Math.sqrt(5))/2,bs=1/Oi,hh=[new L(-Oi,bs,0),new L(Oi,bs,0),new L(-bs,0,Oi),new L(bs,0,Oi),new L(0,Oi,-bs),new L(0,Oi,bs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(To,wo,Ao),this._renderer.xr.enabled=Co,t.scissorTest=!1,Za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:ei,format:an,colorSpace:Gs,depthBuffer:!1},s=dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jv(a)),this._blurMaterial=Qv(a,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Eo)}_sceneToCubeUV(t,e,n,s){const o=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ch),h.toneMapping=Mi,h.autoClear=!1;const f=new Aa({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),v=new $t(new Ue,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(ch),g=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Za(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ns||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new $t(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Za(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Eo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=hh[(s-a-1)%hh.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $t(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),g=a/v,m=isFinite(a)?1+Math.floor(h*g):Bi;m>Bi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const p=[];let S=0;for(let k=0;k<Bi;++k){const D=k/g,_=Math.exp(-D*D/2);p.push(_),k===0?S+=_:k<m&&(S+=2*_)}for(let k=0;k<p.length;k++)p[k]=p[k]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;const x=this._sizeLods[s],z=3*x*(s>M-Rs?s-M+Rs:0),C=4*(this._cubeSize-x);Za(e,z,C,3*x,2*x),l.setRenderTarget(e),l.render(u,Eo)}}function Jv(i){const t=[],e=[],n=[];let s=i;const a=i-Rs+1+lh.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>i-Rs?l=lh[r-i+Rs-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,S=new Float32Array(g*v*f),M=new Float32Array(m*v*f),x=new Float32Array(p*v*f);for(let C=0;C<f;C++){const k=C%3*2/3-1,D=C>2?0:-1,_=[k,D,0,k+2/3,D,0,k+2/3,D+1,0,k,D,0,k+2/3,D+1,0,k,D+1,0];S.set(_,g*v*C),M.set(d,m*v*C);const y=[C,C,C,C,C,C];x.set(y,p*v*C)}const z=new Xe;z.setAttribute("position",new hn(S,g)),z.setAttribute("uv",new hn(M,m)),z.setAttribute("faceIndex",new hn(x,p)),t.push(z),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dh(i,t,e){const n=new bn(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qv(i,t,e){const n=new Float32Array(Bi),s=new L(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function uh(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function fh(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function oc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ty(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===il||l===sl,h=l===Ns||l===Us;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new zl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new zl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function ey(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&da("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ny(i,t,e,n){const s={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",r),delete s[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const g=f[v];for(let m=0,p=g.length;m<p;m++)t.update(g[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const S=f.array;g=f.version;for(let M=0,x=S.length;M<x;M+=3){const z=S[M+0],C=S[M+1],k=S[M+2];d.push(z,C,C,k,k,z)}}else if(v!==void 0){const S=v.array;g=v.version;for(let M=0,x=S.length/3-1;M<x;M+=3){const z=M+0,C=M+1,k=M+2;d.push(z,C,C,k,k,z)}}else return;const m=new(Yd(d)?tu:Qd)(d,1);m.version=g;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function iy(i,t,e){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,a,d*r),e.update(f,n,1)}function c(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,a,d*r,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,d,0,g,0,v);let p=0;for(let S=0;S<v;S++)p+=f[S]*g[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sy(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,t,e){const n=new WeakMap,s=new ee;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let _=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let x=o.attributes.position.count*M,z=1;x>t.maxTextureSize&&(z=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const C=new Float32Array(x*z*4*u),k=new Kd(C,x,z,u);k.type=xn,k.needsUpdate=!0;const D=M*4;for(let y=0;y<u;y++){const E=m[y],w=p[y],R=S[y],I=x*z*4*y;for(let G=0;G<E.count;G++){const U=G*D;f===!0&&(s.fromBufferAttribute(E,G),C[I+U+0]=s.x,C[I+U+1]=s.y,C[I+U+2]=s.z,C[I+U+3]=0),v===!0&&(s.fromBufferAttribute(w,G),C[I+U+4]=s.x,C[I+U+5]=s.y,C[I+U+6]=s.z,C[I+U+7]=0),g===!0&&(s.fromBufferAttribute(R,G),C[I+U+8]=s.x,C[I+U+9]=s.y,C[I+U+10]=s.z,C[I+U+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:k,size:new lt(x,z)},n.set(o,d),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function ry(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class lc extends Le{constructor(t,e,n,s,a,r,o,l,c,h=Ls){if(h!==Ls&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=ts),n===void 0&&h===ns&&(n=es),super(null,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const au=new Le,ph=new lc(1,1),ru=new Kd,ou=new jp,lu=new iu,mh=[],vh=[],yh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function Ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=mh[s];if(a===void 0&&(a=new Float32Array(s),mh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hr(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function oy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ly(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function cy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function hy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function dy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),Re(e,n)}}function uy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),Re(e,n)}}function fy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),Re(e,n)}}function py(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function my(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function vy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function yy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function gy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function xy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function My(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function by(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=jd,a=ph):a=au,e.setTexture2D(t||a,s)}function Sy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ou,s)}function Ey(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lu,s)}function Ty(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ru,s)}function wy(i){switch(i){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return dy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return vy;case 35669:case 35673:return yy;case 5125:return gy;case 36294:return _y;case 36295:return xy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(i,t){i.uniform1fv(this.addr,t)}function Cy(i,t){const e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){const e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function ky(i,t){const e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){const e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dy(i,t){const e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ly(i,t){const e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zy(i,t){i.uniform1iv(this.addr,t)}function Iy(i,t){i.uniform2iv(this.addr,t)}function Ny(i,t){i.uniform3iv(this.addr,t)}function Uy(i,t){i.uniform4iv(this.addr,t)}function Oy(i,t){i.uniform1uiv(this.addr,t)}function Fy(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function Vy(i,t){i.uniform4uiv(this.addr,t)}function Hy(i,t,e){const n=this.cache,s=t.length,a=Hr(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||au,a[r])}function Gy(i,t,e){const n=this.cache,s=t.length,a=Hr(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ou,a[r])}function Wy(i,t,e){const n=this.cache,s=t.length,a=Hr(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||lu,a[r])}function $y(i,t,e){const n=this.cache,s=t.length,a=Hr(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ru,a[r])}function Xy(i){switch(i){case 5126:return Ay;case 35664:return Cy;case 35665:return Ry;case 35666:return ky;case 35674:return Py;case 35675:return Dy;case 35676:return Ly;case 5124:case 35670:return zy;case 35667:case 35671:return Iy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return Fy;case 36295:return By;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return $y}}class jy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}}class Yy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}}class qy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function xh(i,t){i.seq.push(t),i.map[t.id]=t}function Ky(i,t,e){const n=i.name,s=n.length;for(Ro.lastIndex=0;;){const a=Ro.exec(n),r=Ro.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){xh(e,c===void 0?new jy(o,i,t):new Yy(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qy(o),xh(e,u)),e=u}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);Ky(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Zy=37297;let Jy=0;function Qy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const bh=new Yt;function tg(i){Zt._getMatrix(bh,Zt.workingColorSpace,i);const t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Qy(i.getShaderSource(t),r)}else return s}function eg(i,t){const e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(i,t){let e;switch(t){case Dd:e="Linear";break;case Ld:e="Reinhard";break;case zd:e="Cineon";break;case ql:e="ACESFilmic";break;case Id:e="AgX";break;case Nd:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ja=new L;function ig(){Zt.getLuminanceCoefficients(Ja);const i=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function ag(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ua(i){return i!==""}function Eh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(og,cg)}const lg=new Map;function cg(i,t){let e=qt[t];if(e===void 0){const n=lg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}const hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(hg,dg)}function dg(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ah(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ug(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Us:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:t="ENVMAP_BLENDING_MULTIPLY";break;case rp:t="ENVMAP_BLENDING_MIX";break;case op:t="ENVMAP_BLENDING_ADD";break}return t}function vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function yg(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=ug(e),c=fg(e),h=pg(e),u=mg(e),d=vg(e),f=sg(e),v=ag(a),g=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),r=Il(r),r=Eh(r,e),r=Th(r,e),o=Il(o),o=Eh(o,e),o=Th(o,e),r=wh(r),o=wh(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+r,x=S+p+o,z=Mh(s,s.VERTEX_SHADER,M),C=Mh(s,s.FRAGMENT_SHADER,x);s.attachShader(g,z),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(E){if(i.debug.checkShaderErrors){const w=s.getProgramInfoLog(g).trim(),R=s.getShaderInfoLog(z).trim(),I=s.getShaderInfoLog(C).trim();let G=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,z,C);else{const Z=Sh(s,z,"vertex"),B=Sh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+w+`
`+Z+`
`+B)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(R===""||I==="")&&(U=!1);U&&(E.diagnostics={runnable:G,programLog:w,vertexShader:{log:R,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(z),s.deleteShader(C),D=new xr(s,g),_=rg(s,g)}let D;this.getUniforms=function(){return D===void 0&&k(this),D};let _;this.getAttributes=function(){return _===void 0&&k(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,Zy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=z,this.fragmentShader=C,this}let gg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xg(t),e.set(t,n)),n}}class xg{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}}function Mg(i,t,e,n,s,a,r){const o=new Zd,l=new _g,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,E,w,R){const I=w.fog,G=R.geometry,U=_.isMeshStandardMaterial?w.environment:null,Z=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),B=Z&&Z.mapping===Fr?Z.image.height:null,tt=v[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=ct!==void 0?ct.length:0;let vt=0;G.morphAttributes.position!==void 0&&(vt=1),G.morphAttributes.normal!==void 0&&(vt=2),G.morphAttributes.color!==void 0&&(vt=3);let Nt,j,W,Y;if(tt){const se=Rn[tt];Nt=se.vertexShader,j=se.fragmentShader}else Nt=_.vertexShader,j=_.fragmentShader,l.update(_),W=l.getVertexShaderID(_),Y=l.getFragmentShaderID(_);const V=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),pt=R.isInstancedMesh===!0,mt=R.isBatchedMesh===!0,Ut=!!_.map,K=!!_.matcap,nt=!!Z,P=!!_.aoMap,Rt=!!_.lightMap,rt=!!_.bumpMap,xt=!!_.normalMap,ht=!!_.displacementMap,It=!!_.emissiveMap,bt=!!_.metalnessMap,A=!!_.roughnessMap,b=_.anisotropy>0,H=_.clearcoat>0,J=_.dispersion>0,st=_.iridescence>0,Q=_.sheen>0,kt=_.transmission>0,yt=b&&!!_.anisotropyMap,Mt=H&&!!_.clearcoatMap,Wt=H&&!!_.clearcoatNormalMap,ot=H&&!!_.clearcoatRoughnessMap,At=st&&!!_.iridescenceMap,Ot=st&&!!_.iridescenceThicknessMap,Ft=Q&&!!_.sheenColorMap,Ct=Q&&!!_.sheenRoughnessMap,Kt=!!_.specularMap,Bt=!!_.specularColorMap,Jt=!!_.specularIntensityMap,N=kt&&!!_.transmissionMap,gt=kt&&!!_.thicknessMap,q=!!_.gradientMap,it=!!_.alphaMap,Tt=_.alphaTest>0,St=!!_.alphaHash,Xt=!!_.extensions;let _e=Mi;_.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_e=i.toneMapping);const ze={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:j,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:mt,batchingColor:mt&&R._colorsTexture!==null,instancing:pt,instancingColor:pt&&R.instanceColor!==null,instancingMorph:pt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Gs,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:K,envMap:nt,envMapMode:nt&&Z.mapping,envMapCubeUVHeight:B,aoMap:P,lightMap:Rt,bumpMap:rt,normalMap:xt,displacementMap:d&&ht,emissiveMap:It,normalMapObjectSpace:xt&&_.normalMapType===pp,normalMapTangentSpace:xt&&_.normalMapType===ic,metalnessMap:bt,roughnessMap:A,anisotropy:b,anisotropyMap:yt,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:ot,dispersion:J,iridescence:st,iridescenceMap:At,iridescenceThicknessMap:Ot,sheen:Q,sheenColorMap:Ft,sheenRoughnessMap:Ct,specularMap:Kt,specularColorMap:Bt,specularIntensityMap:Jt,transmission:kt,transmissionMap:N,thicknessMap:gt,gradientMap:q,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:Tt,alphaHash:St,combine:_.combine,mapUv:Ut&&g(_.map.channel),aoMapUv:P&&g(_.aoMap.channel),lightMapUv:Rt&&g(_.lightMap.channel),bumpMapUv:rt&&g(_.bumpMap.channel),normalMapUv:xt&&g(_.normalMap.channel),displacementMapUv:ht&&g(_.displacementMap.channel),emissiveMapUv:It&&g(_.emissiveMap.channel),metalnessMapUv:bt&&g(_.metalnessMap.channel),roughnessMapUv:A&&g(_.roughnessMap.channel),anisotropyMapUv:yt&&g(_.anisotropyMap.channel),clearcoatMapUv:Mt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&g(_.sheenRoughnessMap.channel),specularMapUv:Kt&&g(_.specularMap.channel),specularColorMapUv:Bt&&g(_.specularColorMap.channel),specularIntensityMapUv:Jt&&g(_.specularIntensityMap.channel),transmissionMapUv:N&&g(_.transmissionMap.channel),thicknessMapUv:gt&&g(_.thicknessMap.channel),alphaMapUv:it&&g(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(xt||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!G.attributes.uv&&(Ut||it),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:R.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&Zt.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function p(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(S(y,_),M(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function S(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const y=v[_.type];let E;if(y){const w=Rn[y];E=pi.clone(w.uniforms)}else E=_.uniforms;return E}function z(_,y){let E;for(let w=0,R=h.length;w<R;w++){const I=h[w];if(I.cacheKey===y){E=I,++E.usedTimes;break}}return E===void 0&&(E=new yg(i,y,_,a),h.push(E)),E}function C(_){if(--_.usedTimes===0){const y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function k(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:z,releaseProgram:C,releaseShaderCache:k,programs:h,dispose:D}}function bg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,v,g,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,d,f,v,g,m){const p=r(u,d,f,v,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=r(u,d,f,v,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Sg),n.length>1&&n.sort(d||Ch),s.length>1&&s.sort(d||Ch)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function Eg(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Rh,i.set(n,[r])):s>=a.length?(r=new Rh,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Vt};break;case"SpotLight":e={position:new L,direction:new L,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ag=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rg(i){const t=new Tg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,a=new Gt,r=new Gt;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,S=0,M=0,x=0,z=0,C=0,k=0;c.sort(Cg);for(let _=0,y=c.length;_<y;_++){const E=c[_],w=E.color,R=E.intensity,I=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=w.r*R,u+=w.g*R,d+=w.b*R;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],R);k++}else if(E.isDirectionalLight){const U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Z=E.shadow,B=e.get(E);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=E.shadow.matrix,S++}n.directional[f]=U,f++}else if(E.isSpotLight){const U=t.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(w).multiplyScalar(R),U.distance=I,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[g]=U;const Z=E.shadow;if(E.map&&(n.spotLightMap[z]=E.map,z++,Z.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[g]=Z.matrix,E.castShadow){const B=e.get(E);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=G,x++}g++}else if(E.isRectAreaLight){const U=t.get(E);U.color.copy(w).multiplyScalar(R),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=U,m++}else if(E.isPointLight){const U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){const Z=E.shadow,B=e.get(E);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,n.pointShadow[v]=B,n.pointShadowMap[v]=G,n.pointShadowMatrix[v]=E.shadow.matrix,M++}n.point[v]=U,v++}else if(E.isHemisphereLight){const U=t.get(E);U.skyColor.copy(E.color).multiplyScalar(R),U.groundColor.copy(E.groundColor).multiplyScalar(R),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==v||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==z||D.numLightProbes!==k)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+z-C,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=k,D.directionalLength=f,D.pointLength=v,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=z,D.numLightProbes=k,n.version=Ag++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function kh(i){const t=new Rg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function kg(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new kh(i),t.set(s,[o])):a>=r.length?(o=new kh(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Pg extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dg extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ig(i,t,e){let n=new ac;const s=new lt,a=new lt,r=new ee,o=new Pg({depthPacking:fp}),l=new Dg,c={},h=e.maxTextureSize,u={[Ti]:We,[We]:Ti,[nn]:nn},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Lg,fragmentShader:zg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Xe;v.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $t(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let p=this.type;this.render=function(C,k,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const _=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),w=i.state;w.setBlending(De),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const R=p!==Yn&&this.type===Yn,I=p===Yn&&this.type!==Yn;for(let G=0,U=C.length;G<U;G++){const Z=C[G],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const tt=B.getFrameExtents();if(s.multiply(tt),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/tt.x),s.x=a.x*tt.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/tt.y),s.y=a.y*tt.y,B.mapSize.y=a.y)),B.map===null||R===!0||I===!0){const ft=this.type!==Yn?{minFilter:$e,magFilter:$e}:{};B.map!==null&&B.map.dispose(),B.map=new bn(s.x,s.y,ft),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const ct=B.getViewportCount();for(let ft=0;ft<ct;ft++){const vt=B.getViewport(ft);r.set(a.x*vt.x,a.y*vt.y,a.x*vt.z,a.y*vt.w),w.viewport(r),B.updateMatrices(Z,ft),n=B.getFrustum(),x(k,D,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===Yn&&S(B,D),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,E)};function S(C,k){const D=t.update(g);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new bn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(k,null,D,d,g,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(k,null,D,f,g,null)}function M(C,k,D,_){let y=null;const E=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)y=E;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const w=y.uuid,R=k.uuid;let I=c[w];I===void 0&&(I={},c[w]=I);let G=I[R];G===void 0&&(G=y.clone(),I[R]=G,k.addEventListener("dispose",z)),y=G}if(y.visible=k.visible,y.wireframe=k.wireframe,_===Yn?y.side=k.shadowSide!==null?k.shadowSide:k.side:y.side=k.shadowSide!==null?k.shadowSide:u[k.side],y.alphaMap=k.alphaMap,y.alphaTest=k.alphaTest,y.map=k.map,y.clipShadows=k.clipShadows,y.clippingPlanes=k.clippingPlanes,y.clipIntersection=k.clipIntersection,y.displacementMap=k.displacementMap,y.displacementScale=k.displacementScale,y.displacementBias=k.displacementBias,y.wireframeLinewidth=k.wireframeLinewidth,y.linewidth=k.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const w=i.properties.get(y);w.light=D}return y}function x(C,k,D,_,y){if(C.visible===!1)return;if(C.layers.test(k.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Yn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const R=t.update(C),I=C.material;if(Array.isArray(I)){const G=R.groups;for(let U=0,Z=G.length;U<Z;U++){const B=G[U],tt=I[B.materialIndex];if(tt&&tt.visible){const ct=M(C,tt,_,y);C.onBeforeShadow(i,C,k,D,R,ct,B),i.renderBufferDirect(D,null,R,ct,C,B),C.onAfterShadow(i,C,k,D,R,ct,B)}}}else if(I.visible){const G=M(C,I,_,y);C.onBeforeShadow(i,C,k,D,R,G,null),i.renderBufferDirect(D,null,R,G,C,null),C.onAfterShadow(i,C,k,D,R,G,null)}}const w=C.children;for(let R=0,I=w.length;R<I;R++)x(w[R],k,D,_,y)}function z(C){C.target.removeEventListener("dispose",z);for(const D in c){const _=c[D],y=C.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const Ng={[Ko]:Zo,[Jo]:el,[Qo]:nl,[Is]:tl,[Zo]:Ko,[el]:Jo,[nl]:Qo,[tl]:Is};function Ug(i,t){function e(){let N=!1;const gt=new ee;let q=null;const it=new ee(0,0,0,0);return{setMask:function(Tt){q!==Tt&&!N&&(i.colorMask(Tt,Tt,Tt,Tt),q=Tt)},setLocked:function(Tt){N=Tt},setClear:function(Tt,St,Xt,_e,ze){ze===!0&&(Tt*=_e,St*=_e,Xt*=_e),gt.set(Tt,St,Xt,_e),it.equals(gt)===!1&&(i.clearColor(Tt,St,Xt,_e),it.copy(gt))},reset:function(){N=!1,q=null,it.set(-1,0,0,0)}}}function n(){let N=!1,gt=!1,q=null,it=null,Tt=null;return{setReversed:function(St){if(gt!==St){const Xt=t.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const _e=Tt;Tt=null,this.setClear(_e)}gt=St},getReversed:function(){return gt},setTest:function(St){St?V(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(St){q!==St&&!N&&(i.depthMask(St),q=St)},setFunc:function(St){if(gt&&(St=Ng[St]),it!==St){switch(St){case Ko:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=St}},setLocked:function(St){N=St},setClear:function(St){Tt!==St&&(gt&&(St=1-St),i.clearDepth(St),Tt=St)},reset:function(){N=!1,q=null,it=null,Tt=null,gt=!1}}}function s(){let N=!1,gt=null,q=null,it=null,Tt=null,St=null,Xt=null,_e=null,ze=null;return{setTest:function(se){N||(se?V(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(se){gt!==se&&!N&&(i.stencilMask(se),gt=se)},setFunc:function(se,dn,Fn){(q!==se||it!==dn||Tt!==Fn)&&(i.stencilFunc(se,dn,Fn),q=se,it=dn,Tt=Fn)},setOp:function(se,dn,Fn){(St!==se||Xt!==dn||_e!==Fn)&&(i.stencilOp(se,dn,Fn),St=se,Xt=dn,_e=Fn)},setLocked:function(se){N=se},setClear:function(se){ze!==se&&(i.clearStencil(se),ze=se)},reset:function(){N=!1,gt=null,q=null,it=null,Tt=null,St=null,Xt=null,_e=null,ze=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,S=null,M=null,x=null,z=null,C=null,k=new Vt(0,0,0),D=0,_=!1,y=null,E=null,w=null,R=null,I=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Z=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=Z>=2);let tt=null,ct={};const ft=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Nt=new ee().fromArray(ft),j=new ee().fromArray(vt);function W(N,gt,q,it){const Tt=new Uint8Array(4),St=i.createTexture();i.bindTexture(N,St),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<q;Xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(gt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return St}const Y={};Y[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),V(i.DEPTH_TEST),r.setFunc(Is),rt(!1),xt(Pc),V(i.CULL_FACE),P(De);function V(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function at(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function pt(N,gt){return u[N]!==gt?(i.bindFramebuffer(N,gt),u[N]=gt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function mt(N,gt){let q=f,it=!1;if(N){q=d.get(gt),q===void 0&&(q=[],d.set(gt,q));const Tt=N.textures;if(q.length!==Tt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Xt=Tt.length;St<Xt;St++)q[St]=i.COLOR_ATTACHMENT0+St;q.length=Tt.length,it=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,it=!0);it&&i.drawBuffers(q)}function Ut(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const K={[vn]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};K[Yf]=i.MIN,K[qf]=i.MAX;const nt={[ha]:i.ZERO,[Kf]:i.ONE,[Zf]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[qo]:i.DST_COLOR,[Yo]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[ap]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,gt,q,it,Tt,St,Xt,_e,ze,se){if(N===De){g===!0&&(at(i.BLEND),g=!1);return}if(g===!1&&(V(i.BLEND),g=!0),N!==kd){if(N!==m||se!==_){if((p!==vn||x!==vn)&&(i.blendEquation(i.FUNC_ADD),p=vn,x=vn),se)switch(N){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,M=null,z=null,C=null,k.set(0,0,0),D=0,m=N,_=se}return}Tt=Tt||gt,St=St||q,Xt=Xt||it,(gt!==p||Tt!==x)&&(i.blendEquationSeparate(K[gt],K[Tt]),p=gt,x=Tt),(q!==S||it!==M||St!==z||Xt!==C)&&(i.blendFuncSeparate(nt[q],nt[it],nt[St],nt[Xt]),S=q,M=it,z=St,C=Xt),(_e.equals(k)===!1||ze!==D)&&(i.blendColor(_e.r,_e.g,_e.b,ze),k.copy(_e),D=ze),m=N,_=!1}function Rt(N,gt){N.side===nn?at(i.CULL_FACE):V(i.CULL_FACE);let q=N.side===We;gt&&(q=!q),rt(q),N.blending===Ds&&N.transparent===!1?P(De):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const it=N.stencilWrite;o.setTest(it),it&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),It(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function xt(N){N!==Wf?(V(i.CULL_FACE),N!==E&&(N===Pc?i.cullFace(i.BACK):N===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),E=N}function ht(N){N!==w&&(U&&i.lineWidth(N),w=N)}function It(N,gt,q){N?(V(i.POLYGON_OFFSET_FILL),(R!==gt||I!==q)&&(i.polygonOffset(gt,q),R=gt,I=q)):at(i.POLYGON_OFFSET_FILL)}function bt(N){N?V(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+G-1),tt!==N&&(i.activeTexture(N),tt=N)}function b(N,gt,q){q===void 0&&(tt===null?q=i.TEXTURE0+G-1:q=tt);let it=ct[q];it===void 0&&(it={type:void 0,texture:void 0},ct[q]=it),(it.type!==N||it.texture!==gt)&&(tt!==q&&(i.activeTexture(q),tt=q),i.bindTexture(N,gt||Y[N]),it.type=N,it.texture=gt)}function H(){const N=ct[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(N){Nt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Nt.copy(N))}function Ct(N){j.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function Kt(N,gt){let q=c.get(gt);q===void 0&&(q=new WeakMap,c.set(gt,q));let it=q.get(N);it===void 0&&(it=i.getUniformBlockIndex(gt,N.name),q.set(N,it))}function Bt(N,gt){const it=c.get(gt).get(N);l.get(gt)!==it&&(i.uniformBlockBinding(gt,it,N.__bindingPointIndex),l.set(gt,it))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ct={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,S=null,M=null,x=null,z=null,C=null,k=new Vt(0,0,0),D=0,_=!1,y=null,E=null,w=null,R=null,I=null,Nt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:V,disable:at,bindFramebuffer:pt,drawBuffers:mt,useProgram:Ut,setBlending:P,setMaterial:Rt,setFlipSided:rt,setCullFace:xt,setLineWidth:ht,setPolygonOffset:It,setScissorTest:bt,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:st,texImage2D:At,texImage3D:Ot,updateUBOMapping:Kt,uniformBlockBinding:Bt,texStorage2D:Wt,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:kt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Mt,scissor:Ft,viewport:Ct,reset:Jt}}function Ph(i,t,e,n){const s=Og(n);switch(e){case Vd:return i*t;case Gd:return i*t;case Wd:return i*t*2;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case $d:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Hd:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case mr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case rl:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _r:case Al:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xd:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(i){switch(i){case In:case Od:return{byteLength:1,components:1};case xa:case Fd:case ei:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case ts:case Kl:case xn:return{byteLength:4,components:1};case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fg(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,b){return f?new OffscreenCanvas(A,b):Ma("canvas")}function g(A,b,H){let J=1;const st=bt(A);if((st.width>H||st.height>H)&&(J=H/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(J*st.width),kt=Math.floor(J*st.height);u===void 0&&(u=v(Q,kt));const yt=b?v(Q,kt):u;return yt.width=Q,yt.height=kt,yt.getContext("2d").drawImage(A,0,0,Q,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+kt+")."),yt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,b,H,J,st=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=b;if(b===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const kt=st?Br:Zt.getTransfer(J);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=kt===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(A,b){let H;return A?b===null||b===ts||b===es?H=i.DEPTH24_STENCIL8:b===xn?H=i.DEPTH32F_STENCIL8:b===xa&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===es?H=i.DEPTH_COMPONENT24:b===xn?H=i.DEPTH_COMPONENT32F:b===xa&&(H=i.DEPTH_COMPONENT16),H}function z(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){const b=A.target;b.removeEventListener("dispose",C),D(b),b.isVideoTexture&&h.delete(b)}function k(A){const b=A.target;b.removeEventListener("dispose",k),y(b)}function D(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,J=d.get(H);if(J){const st=J[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(A),Object.keys(J).length===0&&d.delete(H)}n.remove(A)}function _(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const H=A.source,J=d.get(H);delete J[b.__cacheKey],r.memory.textures--}function y(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let st=0;st<b.__webglFramebuffer[J].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[J][st]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let J=0,st=H.length;J<st;J++){const Q=n.get(H[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(H[J])}n.remove(A)}let E=0;function w(){E=0}function R(){const A=E;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),E+=1,A}function I(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function G(A,b){const H=n.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,A,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function U(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Z(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function B(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){W(H,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const tt={[ti]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},ct={[$e]:i.NEAREST,[hp]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ft={[mp]:i.NEVER,[Mp]:i.ALWAYS,[vp]:i.LESS,[jd]:i.LEQUAL,[yp]:i.EQUAL,[xp]:i.GEQUAL,[gp]:i.GREATER,[_p]:i.NOTEQUAL};function vt(A,b){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Dn||b.magFilter===eo||b.magFilter===Da||b.magFilter===$i||b.minFilter===Dn||b.minFilter===eo||b.minFilter===Da||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,tt[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,tt[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,tt[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ct[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==Da&&b.minFilter!==$i||b.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));const J=b.source;let st=d.get(J);st===void 0&&(st={},d.set(J,st));const Q=I(b);if(Q!==A.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),st[Q].usedTimes++;const kt=st[A.__cacheKey];kt!==void 0&&(st[A.__cacheKey].usedTimes--,kt.usedTimes===0&&_(b)),A.__cacheKey=Q,A.__webglTexture=st[Q].texture}return H}function j(A,b,H){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const st=Nt(A,b),Q=b.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+H);const kt=n.get(Q);if(Q.version!==kt.__version||st===!0){e.activeTexture(i.TEXTURE0+H);const yt=Zt.getPrimaries(Zt.workingColorSpace),Mt=b.colorSpace===fi?null:Zt.getPrimaries(b.colorSpace),Wt=b.colorSpace===fi||yt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let ot=g(b.image,!1,s.maxTextureSize);ot=It(b,ot);const At=a.convert(b.format,b.colorSpace),Ot=a.convert(b.type);let Ft=M(b.internalFormat,At,Ot,b.colorSpace,b.isVideoTexture);vt(J,b);let Ct;const Kt=b.mipmaps,Bt=b.isVideoTexture!==!0,Jt=kt.__version===void 0||st===!0,N=Q.dataReady,gt=z(b,ot);if(b.isDepthTexture)Ft=x(b.format===ns,b.type),Jt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ot.width,ot.height,0,At,Ot,null));else if(b.isDataTexture)if(Kt.length>0){Bt&&Jt&&e.texStorage2D(i.TEXTURE_2D,gt,Ft,Kt[0].width,Kt[0].height);for(let q=0,it=Kt.length;q<it;q++)Ct=Kt[q],Bt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,q,Ft,Ct.width,Ct.height,0,At,Ot,Ct.data);b.generateMipmaps=!1}else Bt?(Jt&&e.texStorage2D(i.TEXTURE_2D,gt,Ft,ot.width,ot.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,At,Ot,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,ot.width,ot.height,0,At,Ot,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ft,Kt[0].width,Kt[0].height,ot.depth);for(let q=0,it=Kt.length;q<it;q++)if(Ct=Kt[q],b.format!==an)if(At!==null)if(Bt){if(N)if(b.layerUpdates.size>0){const Tt=Ph(Ct.width,Ct.height,b.format,b.type);for(const St of b.layerUpdates){const Xt=Ct.data.subarray(St*Tt/Ct.data.BYTES_PER_ELEMENT,(St+1)*Tt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,St,Ct.width,Ct.height,1,At,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,ot.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ft,Ct.width,Ct.height,ot.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,ot.depth,At,Ot,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Ft,Ct.width,Ct.height,ot.depth,0,At,Ot,Ct.data)}else{Bt&&Jt&&e.texStorage2D(i.TEXTURE_2D,gt,Ft,Kt[0].width,Kt[0].height);for(let q=0,it=Kt.length;q<it;q++)Ct=Kt[q],b.format!==an?At!==null?Bt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Ft,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,q,Ft,Ct.width,Ct.height,0,At,Ot,Ct.data)}else if(b.isDataArrayTexture)if(Bt){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ft,ot.width,ot.height,ot.depth),N)if(b.layerUpdates.size>0){const q=Ph(ot.width,ot.height,b.format,b.type);for(const it of b.layerUpdates){const Tt=ot.data.subarray(it*q/ot.data.BYTES_PER_ELEMENT,(it+1)*q/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ot.width,ot.height,1,At,Ot,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,Ot,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,At,Ot,ot.data);else if(b.isData3DTexture)Bt?(Jt&&e.texStorage3D(i.TEXTURE_3D,gt,Ft,ot.width,ot.height,ot.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,Ot,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,At,Ot,ot.data);else if(b.isFramebufferTexture){if(Jt)if(Bt)e.texStorage2D(i.TEXTURE_2D,gt,Ft,ot.width,ot.height);else{let q=ot.width,it=ot.height;for(let Tt=0;Tt<gt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Ft,q,it,0,At,Ot,null),q>>=1,it>>=1}}else if(Kt.length>0){if(Bt&&Jt){const q=bt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Ft,q.width,q.height)}for(let q=0,it=Kt.length;q<it;q++)Ct=Kt[q],Bt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,At,Ot,Ct):e.texImage2D(i.TEXTURE_2D,q,Ft,At,Ot,Ct);b.generateMipmaps=!1}else if(Bt){if(Jt){const q=bt(ot);e.texStorage2D(i.TEXTURE_2D,gt,Ft,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ot,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ft,At,Ot,ot);m(b)&&p(J),kt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function W(A,b,H){if(b.image.length!==6)return;const J=Nt(A,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const Q=n.get(st);if(st.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const kt=Zt.getPrimaries(Zt.workingColorSpace),yt=b.colorSpace===fi?null:Zt.getPrimaries(b.colorSpace),Mt=b.colorSpace===fi||kt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Wt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,At=[];for(let it=0;it<6;it++)!Wt&&!ot?At[it]=g(b.image[it],!0,s.maxCubemapSize):At[it]=ot?b.image[it].image:b.image[it],At[it]=It(b,At[it]);const Ot=At[0],Ft=a.convert(b.format,b.colorSpace),Ct=a.convert(b.type),Kt=M(b.internalFormat,Ft,Ct,b.colorSpace),Bt=b.isVideoTexture!==!0,Jt=Q.__version===void 0||J===!0,N=st.dataReady;let gt=z(b,Ot);vt(i.TEXTURE_CUBE_MAP,b);let q;if(Wt){Bt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Kt,Ot.width,Ot.height);for(let it=0;it<6;it++){q=At[it].mipmaps;for(let Tt=0;Tt<q.length;Tt++){const St=q[Tt];b.format!==an?Ft!==null?Bt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,St.width,St.height,Ft,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Kt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,St.width,St.height,Ft,Ct,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Kt,St.width,St.height,0,Ft,Ct,St.data)}}}else{if(q=b.mipmaps,Bt&&Jt){q.length>0&&gt++;const it=bt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(ot){Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,At[it].width,At[it].height,Ft,Ct,At[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,At[it].width,At[it].height,0,Ft,Ct,At[it].data);for(let Tt=0;Tt<q.length;Tt++){const Xt=q[Tt].image[it].image;Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Xt.width,Xt.height,Ft,Ct,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Kt,Xt.width,Xt.height,0,Ft,Ct,Xt.data)}}else{Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ft,Ct,At[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,Ft,Ct,At[it]);for(let Tt=0;Tt<q.length;Tt++){const St=q[Tt];Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Ft,Ct,St.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Kt,Ft,Ct,St.image[it])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=st.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Y(A,b,H,J,st,Q){const kt=a.convert(H.format,H.colorSpace),yt=a.convert(H.type),Mt=M(H.internalFormat,kt,yt,H.colorSpace),Wt=n.get(b),ot=n.get(H);if(ot.__renderTarget=b,!Wt.__hasExternalTextures){const At=Math.max(1,b.width>>Q),Ot=Math.max(1,b.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Mt,At,Ot,b.depth,0,kt,yt,null):e.texImage2D(st,Q,Mt,At,Ot,0,kt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,st,ot.__webglTexture,0,rt(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,st,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(A,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const J=b.depthTexture,st=J&&J.isDepthTexture?J.type:null,Q=x(b.stencilBuffer,st),kt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=rt(b);xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Q,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,A)}else{const J=b.textures;for(let st=0;st<J.length;st++){const Q=J[st],kt=a.convert(Q.format,Q.colorSpace),yt=a.convert(Q.type),Mt=M(Q.internalFormat,kt,yt,Q.colorSpace),Wt=rt(b);H&&xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Mt,b.width,b.height):xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const st=J.__webglTexture,Q=rt(b);if(b.depthTexture.format===Ls)xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===ns)xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function pt(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");at(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),V(b.__webglDepthbuffer[J],A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),V(b.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(A,b,H){const J=n.get(A);b!==void 0&&Y(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&pt(A)}function Ut(A){const b=A.texture,H=n.get(A),J=n.get(b);A.addEventListener("dispose",k);const st=A.textures,Q=A.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,r.memory.textures++),Q){H.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[yt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)H.__webglFramebuffer[yt][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)H.__webglFramebuffer[yt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(kt)for(let yt=0,Mt=st.length;yt<Mt;yt++){const Wt=n.get(st[yt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&xt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let yt=0;yt<st.length;yt++){const Mt=st[yt];H.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[yt]);const Wt=a.convert(Mt.format,Mt.colorSpace),ot=a.convert(Mt.type),At=M(Mt.internalFormat,Wt,ot,Mt.colorSpace,A.isXRRenderTarget===!0),Ot=rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,At,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,H.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),V(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),vt(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Y(H.__webglFramebuffer[yt][Mt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Mt);else Y(H.__webglFramebuffer[yt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let yt=0,Mt=st.length;yt<Mt;yt++){const Wt=st[yt],ot=n.get(Wt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),vt(i.TEXTURE_2D,Wt),Y(H.__webglFramebuffer,A,Wt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Wt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(yt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,J.__webglTexture),vt(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Y(H.__webglFramebuffer[Mt],A,b,i.COLOR_ATTACHMENT0,yt,Mt);else Y(H.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,yt,0);m(b)&&p(yt),e.unbindTexture()}A.depthBuffer&&pt(A)}function K(A){const b=A.textures;for(let H=0,J=b.length;H<J;H++){const st=b[H];if(m(st)){const Q=S(A),kt=n.get(st).__webglTexture;e.bindTexture(Q,kt),p(Q),e.unbindTexture()}}}const nt=[],P=[];function Rt(A){if(A.samples>0){if(xt(A)===!1){const b=A.textures,H=A.width,J=A.height;let st=i.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(A),yt=b.length>1;if(yt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Mt]);const Wt=n.get(b[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,st,i.NEAREST),l===!0&&(nt.length=0,P.length=0,nt.push(i.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(nt.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Mt]);const Wt=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function xt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(A){const b=r.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function It(A,b){const H=A.colorSpace,J=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Gs&&H!==fi&&(Zt.getTransfer(H)===ae?(J!==an||st!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=w,this.setTexture2D=G,this.setTexture2DArray=U,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=mt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=xt}function Bg(i,t){function e(n,s=fi){let a;const r=Zt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Od)return i.BYTE;if(n===Fd)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Vd)return i.ALPHA;if(n===Hd)return i.RGB;if(n===an)return i.RGBA;if(n===Gd)return i.LUMINANCE;if(n===Wd)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===$d)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===mr||n===vr||n===yr||n===gr)if(r===ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===mr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===mr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===ll||n===cl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===rl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===dl||n===ul)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===hl||n===dl)return r===ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ul)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===pl||n===ml||n===vl||n===yl||n===gl||n===_l||n===xl||n===Ml||n===bl||n===Sl||n===El||n===Tl||n===wl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===fl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===Al||n===Cl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===_r)return r===ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xd||n===Rl||n===kl||n===Pl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===_r)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Vg extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xi extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hg={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Le,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Oe({vertexShader:Gg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends as{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=new $g,m=e.getContextAttributes();let p=null,S=null;const M=[],x=[],z=new lt;let C=null;const k=new Ke;k.viewport=new ee;const D=new Ke;D.viewport=new ee;const _=[k,D],y=new Vg;let E=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let W=M[j];return W===void 0&&(W=new ko,M[j]=W),W.getTargetRaySpace()},this.getControllerGrip=function(j){let W=M[j];return W===void 0&&(W=new ko,M[j]=W),W.getGripSpace()},this.getHand=function(j){let W=M[j];return W===void 0&&(W=new ko,M[j]=W),W.getHandSpace()};function R(j){const W=x.indexOf(j.inputSource);if(W===-1)return;const Y=M[W];Y!==void 0&&(Y.update(j.inputSource,j.frame,c||r),Y.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",G);for(let j=0;j<M.length;j++){const W=x[j];W!==null&&(x[j]=null,M[j].disconnect(W))}E=null,w=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",I),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){const W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bn(f.framebufferWidth,f.framebufferHeight,{format:an,type:In,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,Y=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?ns:Ls,Y=m.stencil?es:ts);const at={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:a};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new bn(d.textureWidth,d.textureHeight,{format:an,type:In,depthTexture:new lc(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(j){for(let W=0;W<j.removed.length;W++){const Y=j.removed[W],V=x.indexOf(Y);V>=0&&(x[V]=null,M[V].disconnect(Y))}for(let W=0;W<j.added.length;W++){const Y=j.added[W];let V=x.indexOf(Y);if(V===-1){for(let pt=0;pt<M.length;pt++)if(pt>=x.length){x.push(Y),V=pt;break}else if(x[pt]===null){x[pt]=Y,V=pt;break}if(V===-1)break}const at=M[V];at&&at.connect(Y)}}const U=new L,Z=new L;function B(j,W,Y){U.setFromMatrixPosition(W.matrixWorld),Z.setFromMatrixPosition(Y.matrixWorld);const V=U.distanceTo(Z),at=W.projectionMatrix.elements,pt=Y.projectionMatrix.elements,mt=at[14]/(at[10]-1),Ut=at[14]/(at[10]+1),K=(at[9]+1)/at[5],nt=(at[9]-1)/at[5],P=(at[8]-1)/at[0],Rt=(pt[8]+1)/pt[0],rt=mt*P,xt=mt*Rt,ht=V/(-P+Rt),It=ht*-P;if(W.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(It),j.translateZ(ht),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),at[10]===-1)j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const bt=mt+ht,A=Ut+ht,b=rt-It,H=xt+(V-It),J=K*Ut/A*bt,st=nt*Ut/A*bt;j.projectionMatrix.makePerspective(b,H,J,st,bt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,W){W===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(W.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let W=j.near,Y=j.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),y.near=D.near=k.near=W,y.far=D.far=k.far=Y,(E!==y.near||w!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,w=y.far),k.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,y.layers.mask=k.layers.mask|D.layers.mask;const V=j.parent,at=y.cameras;tt(y,V);for(let pt=0;pt<at.length;pt++)tt(at[pt],V);at.length===2?B(y,k,D):y.projectionMatrix.copy(k.projectionMatrix),ct(j,y,V)};function ct(j,W,Y){Y===null?j.matrix.copy(W.matrixWorld):(j.matrix.copy(Y.matrixWorld),j.matrix.invert(),j.matrix.multiply(W.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Os*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let ft=null;function vt(j,W){if(h=W.getViewerPose(c||r),v=W,h!==null){const Y=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let V=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,V=!0);for(let pt=0;pt<Y.length;pt++){const mt=Y[pt];let Ut=null;if(f!==null)Ut=f.getViewport(mt);else{const nt=u.getViewSubImage(d,mt);Ut=nt.viewport,pt===0&&(t.setRenderTargetTextures(S,nt.colorTexture,d.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(S))}let K=_[pt];K===void 0&&(K=new Ke,K.layers.enable(pt),K.viewport=new ee,_[pt]=K),K.matrix.fromArray(mt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(mt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),pt===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),V===!0&&y.cameras.push(K)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){const pt=u.getDepthInformation(Y[0]);pt&&pt.isValid&&pt.texture&&g.init(t,pt,s.renderState)}}for(let Y=0;Y<M.length;Y++){const V=x[Y],at=M[Y];V!==null&&at!==void 0&&at.update(V,W,c||r)}ft&&ft(j,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),v=null}const Nt=new su;Nt.setAnimationLoop(vt),this.setAnimationLoop=function(j){ft=j},this.dispose=function(){}}}const Ii=new Sn,jg=new Gt;function Yg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(a(m,p),v(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),g(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(Ii)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const x=M.program;n.uniformBlockBinding(S,x)}function c(S,M){let x=s[S.id];x===void 0&&(v(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));const z=M.program;n.updateUBOMapping(S,z);const C=t.render.frame;a[S.id]!==C&&(d(S),a[S.id]=C)}function h(S){const M=u();S.__bindingPointIndex=M;const x=i.createBuffer(),z=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,z,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=s[S.id],x=S.uniforms,z=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,k=x.length;C<k;C++){const D=Array.isArray(x[C])?x[C]:[x[C]];for(let _=0,y=D.length;_<y;_++){const E=D[_];if(f(E,C,_,z)===!0){const w=E.__offset,R=Array.isArray(E.value)?E.value:[E.value];let I=0;for(let G=0;G<R.length;G++){const U=R[G],Z=g(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,w+I,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,x,z){const C=S.value,k=M+"_"+x;if(z[k]===void 0)return typeof C=="number"||typeof C=="boolean"?z[k]=C:z[k]=C.clone(),!0;{const D=z[k];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return z[k]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function v(S){const M=S.uniforms;let x=0;const z=16;for(let k=0,D=M.length;k<D;k++){const _=Array.isArray(M[k])?M[k]:[M[k]];for(let y=0,E=_.length;y<E;y++){const w=_[y],R=Array.isArray(w.value)?w.value:[w.value];for(let I=0,G=R.length;I<G;I++){const U=R[I],Z=g(U),B=x%z,tt=B%Z.boundary,ct=B+tt;x+=tt,ct!==0&&z-ct<Z.storage&&(x+=z-ct),w.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=x,x+=Z.storage}}}const C=x%z;return C>0&&(x+=z-C),S.__size=x,S.__cache={},this}function g(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class Kg{constructor(t={}){const{canvas:e=Fp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this.toneMapping=Mi,this.toneMappingExposure=1;const x=this;let z=!1,C=0,k=0,D=null,_=-1,y=null;const E=new ee,w=new ee;let R=null;const I=new Vt(0);let G=0,U=e.width,Z=e.height,B=1,tt=null,ct=null;const ft=new ee(0,0,U,Z),vt=new ee(0,0,U,Z);let Nt=!1;const j=new ac;let W=!1,Y=!1;const V=new Gt,at=new Gt,pt=new L,mt=new ee,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function nt(){return D===null?B:1}let P=n;function Rt(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),P===null){const O="webgl2";if(P=Rt(O,T),P===null)throw Rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,xt,ht,It,bt,A,b,H,J,st,Q,kt,yt,Mt,Wt,ot,At,Ot,Ft,Ct,Kt,Bt,Jt,N;function gt(){rt=new ey(P),rt.init(),Bt=new Bg(P,rt),xt=new qv(P,rt,t,Bt),ht=new Ug(P,rt),xt.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),It=new sy(P),bt=new bg,A=new Fg(P,rt,ht,bt,xt,Bt,It),b=new Zv(x),H=new ty(x),J=new dm(P),Jt=new jv(P,J),st=new ny(P,J,It,Jt),Q=new ry(P,st,J,It),Ft=new ay(P,xt,A),ot=new Kv(bt),kt=new Mg(x,b,H,rt,xt,Jt,ot),yt=new Yg(x,bt),Mt=new Eg,Wt=new kg(rt),Ot=new Xv(x,b,H,ht,Q,f,l),At=new Ig(x,Q,xt),N=new qg(P,It,xt,ht),Ct=new Yv(P,rt,It),Kt=new iy(P,rt,It),It.programs=kt.programs,x.capabilities=xt,x.extensions=rt,x.properties=bt,x.renderLists=Mt,x.shadowMap=At,x.state=ht,x.info=It}gt();const q=new Xg(x,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(U,Z,!1))},this.getSize=function(T){return T.set(U,Z)},this.setSize=function(T,O,$=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,Z=O,e.width=Math.floor(T*B),e.height=Math.floor(O*B),$===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(U*B,Z*B).floor()},this.setDrawingBufferSize=function(T,O,$){U=T,Z=O,B=$,e.width=Math.floor(T*$),e.height=Math.floor(O*$),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,O,$,X){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,O,$,X),ht.viewport(E.copy(ft).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,O,$,X){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,O,$,X),ht.scissor(w.copy(vt).multiplyScalar(B).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){ht.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(T=!0,O=!0,$=!0){let X=0;if(T){let F=!1;if(D!==null){const dt=D.texture.format;F=dt===nc||dt===ec||dt===tc}if(F){const dt=D.texture.type,Et=dt===In||dt===ts||dt===xa||dt===es||dt===Zl||dt===Jl,Pt=Ot.getClearColor(),Dt=Ot.getClearAlpha(),Ht=Pt.r,jt=Pt.g,Lt=Pt.b;Et?(v[0]=Ht,v[1]=jt,v[2]=Lt,v[3]=Dt,P.clearBufferuiv(P.COLOR,0,v)):(g[0]=Ht,g[1]=jt,g[2]=Lt,g[3]=Dt,P.clearBufferiv(P.COLOR,0,g))}else X|=P.COLOR_BUFFER_BIT}O&&(X|=P.DEPTH_BUFFER_BIT),$&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Mt.dispose(),Wt.dispose(),bt.dispose(),b.dispose(),H.dispose(),Q.dispose(),Jt.dispose(),N.dispose(),kt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Mc),q.removeEventListener("sessionend",bc),Ri.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const T=It.autoReset,O=At.enabled,$=At.autoUpdate,X=At.needsUpdate,F=At.type;gt(),It.autoReset=T,At.enabled=O,At.autoUpdate=$,At.needsUpdate=X,At.type=F}function St(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){const O=T.target;O.removeEventListener("dispose",Xt),_e(O)}function _e(T){ze(T),bt.remove(T)}function ze(T){const O=bt.get(T).programs;O!==void 0&&(O.forEach(function($){kt.releaseProgram($)}),T.isShaderMaterial&&kt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,$,X,F,dt){O===null&&(O=Ut);const Et=F.isMesh&&F.matrixWorld.determinant()<0,Pt=nf(T,O,$,X,F);ht.setMaterial(X,Et);let Dt=$.index,Ht=1;if(X.wireframe===!0){if(Dt=st.getWireframeAttribute($),Dt===void 0)return;Ht=2}const jt=$.drawRange,Lt=$.attributes.position;let Qt=jt.start*Ht,ce=(jt.start+jt.count)*Ht;dt!==null&&(Qt=Math.max(Qt,dt.start*Ht),ce=Math.min(ce,(dt.start+dt.count)*Ht)),Dt!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,Dt.count)):Lt!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,Lt.count));const he=ce-Qt;if(he<0||he===1/0)return;Jt.setup(F,X,Pt,$,Dt);let je,ne=Ct;if(Dt!==null&&(je=J.get(Dt),ne=Kt,ne.setIndex(je)),F.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*nt()),ne.setMode(P.LINES)):ne.setMode(P.TRIANGLES);else if(F.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),ht.setLineWidth(zt*nt()),F.isLineSegments?ne.setMode(P.LINES):F.isLineLoop?ne.setMode(P.LINE_LOOP):ne.setMode(P.LINE_STRIP)}else F.isPoints?ne.setMode(P.POINTS):F.isSprite&&ne.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ne.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const zt=F._multiDrawStarts,Bn=F._multiDrawCounts,ie=F._multiDrawCount,un=Dt?J.get(Dt).bytesPerElement:1,ls=bt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ie;Qe++)ls.setValue(P,"_gl_DrawID",Qe),ne.render(zt[Qe]/un,Bn[Qe])}else if(F.isInstancedMesh)ne.renderInstances(Qt,he,F.count);else if($.isInstancedBufferGeometry){const zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Bn=Math.min($.instanceCount,zt);ne.renderInstances(Qt,he,Bn)}else ne.render(Qt,he)};function se(T,O,$){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Pa(T,O,$),T.side=Ti,T.needsUpdate=!0,Pa(T,O,$),T.side=nn):Pa(T,O,$)}this.compile=function(T,O,$=null){$===null&&($=T),p=Wt.get($),p.init(O),M.push(p),$.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==$&&T.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const dt=F.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){const Pt=dt[Et];se(Pt,$,F),X.add(Pt)}else se(dt,$,F),X.add(dt)}),M.pop(),p=null,X},this.compileAsync=function(T,O,$=null){const X=this.compile(T,O,$);return new Promise(F=>{function dt(){if(X.forEach(function(Et){bt.get(Et).currentProgram.isReady()&&X.delete(Et)}),X.size===0){F(T);return}setTimeout(dt,10)}rt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let dn=null;function Fn(T){dn&&dn(T)}function Mc(){Ri.stop()}function bc(){Ri.start()}const Ri=new su;Ri.setAnimationLoop(Fn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(T){dn=T,q.setAnimationLoop(T),T===null?Ri.stop():Ri.start()},q.addEventListener("sessionstart",Mc),q.addEventListener("sessionend",bc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,D),p=Wt.get(T,M.length),p.init(O),M.push(p),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(at),Y=this.localClippingEnabled,W=ot.init(this.clippingPlanes,Y),m=Mt.get(T,S.length),m.init(),S.push(m),q.enabled===!0&&q.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&Qr(dt,O,-1/0,x.sortObjects)}Qr(T,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(tt,ct),K=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,K&&Ot.addToRenderList(m,T),this.info.render.frame++,W===!0&&ot.beginShadows();const $=p.state.shadowsArray;At.render($,T,O),W===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(p.setupLights(),O.isArrayCamera){const dt=O.cameras;if(F.length>0)for(let Et=0,Pt=dt.length;Et<Pt;Et++){const Dt=dt[Et];Ec(X,F,T,Dt)}K&&Ot.render(T);for(let Et=0,Pt=dt.length;Et<Pt;Et++){const Dt=dt[Et];Sc(m,T,Dt,Dt.viewport)}}else F.length>0&&Ec(X,F,T,O),K&&Ot.render(T),Sc(m,T,O);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(x,T,O),Jt.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],W===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Qr(T,O,$,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){X&&mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);const Et=Q.update(T),Pt=T.material;Pt.visible&&m.push(T,Et,Pt,$,mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){const Et=Q.update(T),Pt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),mt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),mt.copy(Et.boundingSphere.center)),mt.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(Pt)){const Dt=Et.groups;for(let Ht=0,jt=Dt.length;Ht<jt;Ht++){const Lt=Dt[Ht],Qt=Pt[Lt.materialIndex];Qt&&Qt.visible&&m.push(T,Et,Qt,$,mt.z,Lt)}}else Pt.visible&&m.push(T,Et,Pt,$,mt.z,null)}}const dt=T.children;for(let Et=0,Pt=dt.length;Et<Pt;Et++)Qr(dt[Et],O,$,X)}function Sc(T,O,$,X){const F=T.opaque,dt=T.transmissive,Et=T.transparent;p.setupLightsView($),W===!0&&ot.setGlobalState(x.clippingPlanes,$),X&&ht.viewport(E.copy(X)),F.length>0&&ka(F,O,$),dt.length>0&&ka(dt,O,$),Et.length>0&&ka(Et,O,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ec(T,O,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?ei:In,minFilter:$i,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const dt=p.state.transmissionRenderTarget[X.id],Et=X.viewport||E;dt.setSize(Et.z,Et.w);const Pt=x.getRenderTarget();x.setRenderTarget(dt),x.getClearColor(I),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),K&&Ot.render($);const Dt=x.toneMapping;x.toneMapping=Mi;const Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),W===!0&&ot.setGlobalState(x.clippingPlanes,X),ka(T,$,X),A.updateMultisampleRenderTarget(dt),A.updateRenderTargetMipmap(dt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Lt=0,Qt=O.length;Lt<Qt;Lt++){const ce=O[Lt],he=ce.object,je=ce.geometry,ne=ce.material,zt=ce.group;if(ne.side===nn&&he.layers.test(X.layers)){const Bn=ne.side;ne.side=We,ne.needsUpdate=!0,Tc(he,$,X,je,ne,zt),ne.side=Bn,ne.needsUpdate=!0,jt=!0}}jt===!0&&(A.updateMultisampleRenderTarget(dt),A.updateRenderTargetMipmap(dt))}x.setRenderTarget(Pt),x.setClearColor(I,G),Ht!==void 0&&(X.viewport=Ht),x.toneMapping=Dt}function ka(T,O,$){const X=O.isScene===!0?O.overrideMaterial:null;for(let F=0,dt=T.length;F<dt;F++){const Et=T[F],Pt=Et.object,Dt=Et.geometry,Ht=X===null?Et.material:X,jt=Et.group;Pt.layers.test($.layers)&&Tc(Pt,O,$,Dt,Ht,jt)}}function Tc(T,O,$,X,F,dt){T.onBeforeRender(x,O,$,X,F,dt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(x,O,$,X,T,dt),F.transparent===!0&&F.side===nn&&F.forceSinglePass===!1?(F.side=We,F.needsUpdate=!0,x.renderBufferDirect($,O,X,F,T,dt),F.side=Ti,F.needsUpdate=!0,x.renderBufferDirect($,O,X,F,T,dt),F.side=nn):x.renderBufferDirect($,O,X,F,T,dt),T.onAfterRender(x,O,$,X,F,dt)}function Pa(T,O,$){O.isScene!==!0&&(O=Ut);const X=bt.get(T),F=p.state.lights,dt=p.state.shadowsArray,Et=F.state.version,Pt=kt.getParameters(T,F.state,dt,O,$),Dt=kt.getProgramCacheKey(Pt);let Ht=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?H:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",Xt),Ht=new Map,X.programs=Ht);let jt=Ht.get(Dt);if(jt!==void 0){if(X.currentProgram===jt&&X.lightsStateVersion===Et)return Ac(T,Pt),jt}else Pt.uniforms=kt.getUniforms(T),T.onBeforeCompile(Pt,x),jt=kt.acquireProgram(Pt,Dt),Ht.set(Dt,jt),X.uniforms=Pt.uniforms;const Lt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),Ac(T,Pt),X.needsLights=af(T),X.lightsStateVersion=Et,X.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=jt,X.uniformsList=null,jt}function wc(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=xr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ac(T,O){const $=bt.get(T);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function nf(T,O,$,X,F){O.isScene!==!0&&(O=Ut),A.resetTextureUnits();const dt=O.fog,Et=X.isMeshStandardMaterial?O.environment:null,Pt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Gs,Dt=(X.isMeshStandardMaterial?H:b).get(X.envMap||Et),Ht=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,jt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,ce=!!$.morphAttributes.color;let he=Mi;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(he=x.toneMapping);const je=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ne=je!==void 0?je.length:0,zt=bt.get(X),Bn=p.state.lights;if(W===!0&&(Y===!0||T!==y)){const rn=T===y&&X.id===_;ot.setState(X,T,rn)}let ie=!1;X.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Bn.state.version||zt.outputColorSpace!==Pt||F.isBatchedMesh&&zt.batching===!1||!F.isBatchedMesh&&zt.batching===!0||F.isBatchedMesh&&zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&zt.instancing===!1||!F.isInstancedMesh&&zt.instancing===!0||F.isSkinnedMesh&&zt.skinning===!1||!F.isSkinnedMesh&&zt.skinning===!0||F.isInstancedMesh&&zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&zt.instancingMorph===!1&&F.morphTexture!==null||zt.envMap!==Dt||X.fog===!0&&zt.fog!==dt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ot.numPlanes||zt.numIntersection!==ot.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==jt||zt.morphTargets!==Lt||zt.morphNormals!==Qt||zt.morphColors!==ce||zt.toneMapping!==he||zt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,zt.__version=X.version);let un=zt.currentProgram;ie===!0&&(un=Pa(X,O,F));let ls=!1,Qe=!1,Zs=!1;const de=un.getUniforms(),En=zt.uniforms;if(ht.useProgram(un.program)&&(ls=!0,Qe=!0,Zs=!0),X.id!==_&&(_=X.id,Qe=!0),ls||y!==T){ht.buffers.depth.getReversed()?(V.copy(T.projectionMatrix),Vp(V),Hp(V),de.setValue(P,"projectionMatrix",V)):de.setValue(P,"projectionMatrix",T.projectionMatrix),de.setValue(P,"viewMatrix",T.matrixWorldInverse);const si=de.map.cameraPosition;si!==void 0&&si.setValue(P,pt.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&de.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&de.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Qe=!0,Zs=!0)}if(F.isSkinnedMesh){de.setOptional(P,F,"bindMatrix"),de.setOptional(P,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),de.setValue(P,"boneTexture",rn.boneTexture,A))}F.isBatchedMesh&&(de.setOptional(P,F,"batchingTexture"),de.setValue(P,"batchingTexture",F._matricesTexture,A),de.setOptional(P,F,"batchingIdTexture"),de.setValue(P,"batchingIdTexture",F._indirectTexture,A),de.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&de.setValue(P,"batchingColorTexture",F._colorsTexture,A));const Js=$.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&Ft.update(F,$,un),(Qe||zt.receiveShadow!==F.receiveShadow)&&(zt.receiveShadow=F.receiveShadow,de.setValue(P,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(En.envMap.value=Dt,En.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(En.envMapIntensity.value=O.environmentIntensity),Qe&&(de.setValue(P,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&sf(En,Zs),dt&&X.fog===!0&&yt.refreshFogUniforms(En,dt),yt.refreshMaterialUniforms(En,X,B,Z,p.state.transmissionRenderTarget[T.id]),xr.upload(P,wc(zt),En,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(xr.upload(P,wc(zt),En,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&de.setValue(P,"center",F.center),de.setValue(P,"modelViewMatrix",F.modelViewMatrix),de.setValue(P,"normalMatrix",F.normalMatrix),de.setValue(P,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const rn=X.uniformsGroups;for(let si=0,ai=rn.length;si<ai;si++){const Cc=rn[si];N.update(Cc,un),N.bind(Cc,un)}}return un}function sf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function af(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,O,$){bt.get(T.texture).__webglTexture=O,bt.get(T.depthTexture).__webglTexture=$;const X=bt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const $=bt.get(T);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,$=0){D=T,C=O,k=$;let X=!0,F=null,dt=!1,Et=!1;if(T){const Dt=bt.get(T);if(Dt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Dt.__hasExternalTextures)A.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Lt=T.depthTexture;if(Dt.__boundDepthTexture!==Lt){if(Lt!==null&&bt.has(Lt)&&(T.width!==Lt.image.width||T.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}const Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Et=!0);const jt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[O])?F=jt[O][$]:F=jt[O],dt=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?F=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?F=jt[$]:F=jt,E.copy(T.viewport),w.copy(T.scissor),R=T.scissorTest}else E.copy(ft).multiplyScalar(B).floor(),w.copy(vt).multiplyScalar(B).floor(),R=Nt;if(ht.bindFramebuffer(P.FRAMEBUFFER,F)&&X&&ht.drawBuffers(T,F),ht.viewport(E),ht.scissor(w),ht.setScissorTest(R),dt){const Dt=bt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Dt.__webglTexture,$)}else if(Et){const Dt=bt.get(T.texture),Ht=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.__webglTexture,$||0,Ht)}_=-1},this.readRenderTargetPixels=function(T,O,$,X,F,dt,Et){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){ht.bindFramebuffer(P.FRAMEBUFFER,Pt);try{const Dt=T.texture,Ht=Dt.format,jt=Dt.type;if(!xt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&$>=0&&$<=T.height-F&&P.readPixels(O,$,X,F,Bt.convert(Ht),Bt.convert(jt),dt)}finally{const Dt=D!==null?bt.get(D).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,O,$,X,F,dt,Et){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){const Dt=T.texture,Ht=Dt.format,jt=Dt.type;if(!xt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-X&&$>=0&&$<=T.height-F){ht.bindFramebuffer(P.FRAMEBUFFER,Pt);const Lt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.bufferData(P.PIXEL_PACK_BUFFER,dt.byteLength,P.STREAM_READ),P.readPixels(O,$,X,F,Bt.convert(Ht),Bt.convert(jt),0);const Qt=D!==null?bt.get(D).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Qt);const ce=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bp(P,ce,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,dt),P.deleteBuffer(Lt),P.deleteSync(ce),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,$=0){T.isTexture!==!0&&(da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-$),F=Math.floor(T.image.width*X),dt=Math.floor(T.image.height*X),Et=O!==null?O.x:0,Pt=O!==null?O.y:0;A.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,Et,Pt,F,dt),ht.unbindTexture()},this.copyTextureToTexture=function(T,O,$=null,X=null,F=0){T.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],O=arguments[2],F=arguments[3]||0,$=null);let dt,Et,Pt,Dt,Ht,jt,Lt,Qt,ce;const he=T.isCompressedTexture?T.mipmaps[F]:T.image;$!==null?(dt=$.max.x-$.min.x,Et=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Ht=$.min.y,jt=$.isBox3?$.min.z:0):(dt=he.width,Et=he.height,Pt=he.depth||1,Dt=0,Ht=0,jt=0),X!==null?(Lt=X.x,Qt=X.y,ce=X.z):(Lt=0,Qt=0,ce=0);const je=Bt.convert(O.format),ne=Bt.convert(O.type);let zt;O.isData3DTexture?(A.setTexture3D(O,0),zt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(A.setTexture2DArray(O,0),zt=P.TEXTURE_2D_ARRAY):(A.setTexture2D(O,0),zt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const Bn=P.getParameter(P.UNPACK_ROW_LENGTH),ie=P.getParameter(P.UNPACK_IMAGE_HEIGHT),un=P.getParameter(P.UNPACK_SKIP_PIXELS),ls=P.getParameter(P.UNPACK_SKIP_ROWS),Qe=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,he.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),P.pixelStorei(P.UNPACK_SKIP_IMAGES,jt);const Zs=T.isDataArrayTexture||T.isData3DTexture,de=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const En=bt.get(T),Js=bt.get(O),rn=bt.get(En.__renderTarget),si=bt.get(Js.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,rn.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ai=0;ai<Pt;ai++)Zs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,F,jt+ai),T.isDepthTexture?(de&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(O).__webglTexture,F,ce+ai),P.blitFramebuffer(Dt,Ht,dt,Et,Lt,Qt,dt,Et,P.DEPTH_BUFFER_BIT,P.NEAREST)):de?P.copyTexSubImage3D(zt,F,Lt,Qt,ce+ai,Dt,Ht,dt,Et):P.copyTexSubImage2D(zt,F,Lt,Qt,ce+ai,Dt,Ht,dt,Et);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else de?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(zt,F,Lt,Qt,ce,dt,Et,Pt,je,ne,he.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(zt,F,Lt,Qt,ce,dt,Et,Pt,je,he.data):P.texSubImage3D(zt,F,Lt,Qt,ce,dt,Et,Pt,je,ne,he):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,F,Lt,Qt,dt,Et,je,ne,he.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,F,Lt,Qt,he.width,he.height,je,he.data):P.texSubImage2D(P.TEXTURE_2D,F,Lt,Qt,dt,Et,je,ne,he);P.pixelStorei(P.UNPACK_ROW_LENGTH,Bn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ie),P.pixelStorei(P.UNPACK_SKIP_PIXELS,un),P.pixelStorei(P.UNPACK_SKIP_ROWS,ls),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qe),F===0&&O.generateMipmaps&&P.generateMipmap(zt),ht.unbindTexture()},this.copyTextureToTexture3D=function(T,O,$=null,X=null,F=0){return T.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,T=arguments[2],O=arguments[3],F=arguments[4]||0),da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,$,X,F)},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){C=0,k=0,D=null,ht.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class cu extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class iM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fe=new L;class hu{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),a=re(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new hu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Dh=new L,Lh=new ee,zh=new ee,Zg=new L,Ih=new Gt,Qa=new L,Po=new ii,Nh=new Gt,Do=new wa;class sM extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ic,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(s),t.ray.intersectsSphere(Po)!==!1&&(Nh.copy(s).invert(),Do.copy(t.ray).applyMatrix4(Nh),!(this.boundingBox!==null&&Do.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Do)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Lh.fromBufferAttribute(s.attributes.skinIndex,t),zh.fromBufferAttribute(s.attributes.skinWeight,t),Dh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let a=0;a<4;a++){const r=zh.getComponent(a);if(r!==0){const o=Lh.getComponent(a);Ih.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Zg.copy(Dh).applyMatrix4(Ih),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Jg extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gr extends Le{constructor(t=null,e=1,n=1,s,a,r,o,l,c=$e,h=$e,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Uh=new Gt,Qg=new Gt;class du{constructor(t=[],e=[]){this.uuid=cn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:Qg;Uh.multiplyMatrices(o,e[a]),Uh.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new du(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Gr(e,t,t,an,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const a=t.bones[n];let r=e[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new Jg),this.bones.push(r),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,a=e.length;s<a;s++){const r=e[s];t.bones.push(r.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class Oh extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new Gt,Fh=new Gt,tr=[],Bh=new ni,t_=new Gt,sa=new $t,aa=new ii;class e_ extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Bh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Bh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),aa.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),t.ray.intersectsSphere(aa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ss),Fh.multiplyMatrices(n,Ss),sa.matrixWorld=Fh,sa.raycast(t,tr);for(let r=0,o=tr.length;r<o;r++){const l=tr[r];l.instanceId=a,l.object=this,e.push(l)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,Ql,xn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class n_ extends Ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Rr=new L,kr=new L,Vh=new Gt,ra=new wa,er=new ii,Lo=new L,Hh=new L;class uu extends me{constructor(t=new Xe,e=new n_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)Rr.fromBufferAttribute(e,s-1),kr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Rr.distanceTo(kr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),er.radius+=a,t.ray.intersectsSphere(er)===!1)return;Vh.copy(s).invert(),ra.copy(t.ray).applyMatrix4(Vh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=h.getX(g),S=h.getX(g+1),M=nr(this,t,ra,l,p,S);M&&e.push(M)}if(this.isLineLoop){const g=h.getX(v-1),m=h.getX(f),p=nr(this,t,ra,l,g,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=nr(this,t,ra,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=nr(this,t,ra,l,v-1,f);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function nr(i,t,e,n,s,a){const r=i.geometry.attributes.position;if(Rr.fromBufferAttribute(r,s),kr.fromBufferAttribute(r,a),e.distanceSqToSegment(Rr,kr,Lo,Hh)>n)return;Lo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Lo);if(!(l<t.near||l>t.far))return{distance:l,point:Hh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Gh=new L,Wh=new L;class aM extends uu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)Gh.fromBufferAttribute(e,s),Wh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gh.distanceTo(Wh);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rM extends uu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class i_ extends Ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $h=new Gt,Nl=new wa,ir=new ii,sr=new L;class oM extends me{constructor(t=new Xe,e=new i_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=a,t.ray.intersectsSphere(ir)===!1)return;$h.copy(s).invert(),Nl.copy(t.ray).applyMatrix4($h);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);sr.fromBufferAttribute(u,m),Xh(sr,m,l,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let v=d,g=f;v<g;v++)sr.fromBufferAttribute(u,v),Xh(sr,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Xh(i,t,e,n,s,a,r){const o=Nl.distanceSqToPoint(i);if(o<e){const l=new L;Nl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class fu extends Le{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new lt:new L);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],a=[],r=[],o=new L,l=new Gt;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new L)}a[0]=new L,r[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,v))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(Ae(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cc extends Un{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class s_ extends cc{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function hc(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const ar=new L,zo=new hc,Io=new hc,No=new hc;class a_ extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(ar.subVectors(s[0],s[1]).add(s[0]),c=ar);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(ar.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),zo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),Io.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),No.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Io.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),No.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zo.calc(l),Io.calc(l),No.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jh(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function r_(i,t){const e=1-i;return e*e*t}function o_(i,t){return 2*(1-i)*i*t}function l_(i,t){return i*i*t}function ma(i,t,e,n){return r_(i,t)+o_(i,e)+l_(i,n)}function c_(i,t){const e=1-i;return e*e*e*t}function h_(i,t){const e=1-i;return 3*e*e*i*t}function d_(i,t){return 3*(1-i)*i*i*t}function u_(i,t){return i*i*i*t}function va(i,t,e,n,s){return c_(i,t)+h_(i,e)+d_(i,n)+u_(i,s)}class pu extends Un{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(va(t,s.x,a.x,r.x,o.x),va(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class f_ extends Un{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(va(t,s.x,a.x,r.x,o.x),va(t,s.y,a.y,r.y,o.y),va(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mu extends Un{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class p_ extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends Un{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ma(t,s.x,a.x,r.x),ma(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class m_ extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ma(t,s.x,a.x,r.x),ma(t,s.y,a.y,r.y),ma(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(jh(o,l.x,c.x,h.x,u.x),jh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:s_,CatmullRomCurve3:a_,CubicBezierCurve:pu,CubicBezierCurve3:f_,EllipseCurve:cc,LineCurve:mu,LineCurve3:p_,QuadraticBezierCurve:vu,QuadraticBezierCurve3:m_,SplineCurve:yu});class v_ extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}}class Pr extends v_{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new mu(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new vu(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,r){const o=new pu(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new yu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,a,r),this}absarc(t,e,n,s,a,r){return this.absellipse(t,e,n,n,s,a,r),this}ellipse(t,e,n,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,a,r,o,l),this}absellipse(t,e,n,s,a,r,o,l){const c=new cc(t,e,n,s,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bs extends Xe{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=n/2;let p=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function S(){const x=new L,z=new L;let C=0;const k=(e-t)/n;for(let D=0;D<=a;D++){const _=[],y=D/a,E=y*(e-t)+t;for(let w=0;w<=s;w++){const R=w/s,I=R*l+o,G=Math.sin(I),U=Math.cos(I);z.x=E*G,z.y=-y*n+m,z.z=E*U,u.push(z.x,z.y,z.z),x.set(G,k,U).normalize(),d.push(x.x,x.y,x.z),f.push(R,1-y),_.push(v++)}g.push(_)}for(let D=0;D<s;D++)for(let _=0;_<a;_++){const y=g[_][D],E=g[_+1][D],w=g[_+1][D+1],R=g[_][D+1];(t>0||_!==0)&&(h.push(y,E,R),C+=3),(e>0||_!==a-1)&&(h.push(E,w,R),C+=3)}c.addGroup(p,C,0),p+=C}function M(x){const z=v,C=new lt,k=new L;let D=0;const _=x===!0?t:e,y=x===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),v++;const E=v;for(let w=0;w<=s;w++){const I=w/s*l+o,G=Math.cos(I),U=Math.sin(I);k.x=_*U,k.y=m*y,k.z=_*G,u.push(k.x,k.y,k.z),d.push(0,y,0),C.x=G*.5+.5,C.y=U*.5*y+.5,f.push(C.x,C.y),v++}for(let w=0;w<s;w++){const R=z+w,I=E+w;x===!0?h.push(I,I+1,R):h.push(I+1,I,R),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $s extends Pr{constructor(t){super(t),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Pr().fromJSON(s))}return this}}const y_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let a=gu(i,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c,h,u,d,f;if(n&&(a=b_(i,t,a,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let v=e;v<s;v+=e)u=i[v],d=i[v+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ba(a,r,e,o,l,f,0),r}};function gu(i,t,e,n,s){let a,r;if(s===L_(i,t,e,n)>0)for(a=t;a<e;a+=n)r=Yh(a,i[a],i[a+1],r);else for(a=e-n;a>=t;a-=n)r=Yh(a,i[a],i[a+1],r);return r&&Wr(r,r.next)&&(Ea(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||ge(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(i,t,e,n,s,a,r){if(!i)return;!r&&a&&A_(i,n,s,a);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,a?__(i,n,s,a):g_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=x_(is(i),t,e),ba(i,t,e,n,s,a,2)):r===2&&M_(i,t,e,n,s,a):ba(is(i),t,e,n,s,a,1);break}}}function g_(i){const t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;const s=t.x,a=e.x,r=n.x,o=t.y,l=e.y,c=n.y,h=s<a?s<r?s:r:a<r?a:r,u=o<l?o<c?o:c:l<c?l:c,d=s>a?s>r?s:r:a>r?a:r,f=o>l?o>c?o:c:l>c?l:c;let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&ks(s,o,a,l,r,c,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function __(i,t,e,n){const s=i.prev,a=i,r=i.next;if(ge(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,u=a.y,d=r.y,f=o<l?o<c?o:c:l<c?l:c,v=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Ol(f,v,t,e,n),S=Ol(g,m,t,e,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=S;){if(M.x>=f&&M.x<=g&&M.y>=v&&M.y<=m&&M!==s&&M!==r&&ks(o,h,l,u,c,d,M.x,M.y)&&ge(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=g&&x.y>=v&&x.y<=m&&x!==s&&x!==r&&ks(o,h,l,u,c,d,x.x,x.y)&&ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=g&&M.y>=v&&M.y<=m&&M!==s&&M!==r&&ks(o,h,l,u,c,d,M.x,M.y)&&ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=g&&x.y>=v&&x.y<=m&&x!==s&&x!==r&&ks(o,h,l,u,c,d,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function x_(i,t,e){let n=i;do{const s=n.prev,a=n.next.next;!Wr(s,a)&&_u(s,n,n.next,a)&&Sa(s,a)&&Sa(a,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),Ea(n),Ea(n.next),n=i=a),n=n.next}while(n!==i);return is(n)}function M_(i,t,e,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&k_(r,o)){let l=xu(r,o);r=is(r,r.next),l=is(l,l.next),ba(r,t,e,n,s,a,0),ba(l,t,e,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function b_(i,t,e,n){const s=[];let a,r,o,l,c;for(a=0,r=t.length;a<r;a++)o=t[a]*n,l=a<r-1?t[a+1]*n:i.length,c=gu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(R_(c));for(s.sort(S_),a=0;a<s.length;a++)e=E_(s[a],e);return e}function S_(i,t){return i.x-t.x}function E_(i,t){const e=T_(i,t);if(!e)return t;const n=xu(e,i);return is(n,n.next),is(e,e.next)}function T_(i,t){let e=t,n=-1/0,s;const a=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=a&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===a))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do a>=e.x&&e.x>=l&&a!==e.x&&ks(r<c?a:n,r,l,c,r<c?n:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),Sa(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&w_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function w_(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function A_(i,t,e,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C_(s)}function C_(i){let t,e,n,s,a,r,o,l,c=1;do{for(e=i,i=null,a=null,r=0;e;){for(r++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;e=n}a.nextZ=null,c*=2}while(r>1);return i}function Ol(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function R_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ks(i,t,e,n,s,a,r,o){return(s-r)*(t-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(n-o)}function k_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!P_(i,t)&&(Sa(i,t)&&Sa(t,i)&&D_(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Wr(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function _u(i,t,e,n){const s=or(ge(i,t,e)),a=or(ge(i,t,n)),r=or(ge(e,n,i)),o=or(ge(e,n,t));return!!(s!==a&&r!==o||s===0&&rr(i,e,t)||a===0&&rr(i,n,t)||r===0&&rr(e,i,n)||o===0&&rr(e,t,n))}function rr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function or(i){return i>0?1:i<0?-1:0}function P_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sa(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function D_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){const e=new Fl(i.i,i.x,i.y),n=new Fl(t.i,t.x,t.y),s=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Yh(i,t,e,n){const s=new Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L_(i,t,e,n){let s=0;for(let a=t,r=e-n;a<e;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}class bi{static area(t){const e=t.length;let n=0;for(let s=e-1,a=0;a<e;s=a++)n+=t[s].x*t[a].y-t[a].x*t[s].y;return n*.5}static isClockWise(t){return bi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],a=[];qh(t),Kh(n,t);let r=t.length;e.forEach(qh);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Kh(n,e[l]);const o=y_.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function qh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class dc extends Xe{constructor(t=new $s([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(a,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:z_;let M,x=!1,z,C,k,D;p&&(M=p.getSpacedPoints(h),x=!0,d=!1,z=p.computeFrenetFrames(h,!1),C=new L,k=new L,D=new L),d||(m=0,f=0,v=0,g=0);const _=o.extractPoints(c);let y=_.shape;const E=_.holes;if(!bi.isClockWise(y)){y=y.reverse();for(let K=0,nt=E.length;K<nt;K++){const P=E[K];bi.isClockWise(P)&&(E[K]=P.reverse())}}const R=bi.triangulateShape(y,E),I=y;for(let K=0,nt=E.length;K<nt;K++){const P=E[K];y=y.concat(P)}function G(K,nt,P){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(nt,P)}const U=y.length,Z=R.length;function B(K,nt,P){let Rt,rt,xt;const ht=K.x-nt.x,It=K.y-nt.y,bt=P.x-K.x,A=P.y-K.y,b=ht*ht+It*It,H=ht*A-It*bt;if(Math.abs(H)>Number.EPSILON){const J=Math.sqrt(b),st=Math.sqrt(bt*bt+A*A),Q=nt.x-It/J,kt=nt.y+ht/J,yt=P.x-A/st,Mt=P.y+bt/st,Wt=((yt-Q)*A-(Mt-kt)*bt)/(ht*A-It*bt);Rt=Q+ht*Wt-K.x,rt=kt+It*Wt-K.y;const ot=Rt*Rt+rt*rt;if(ot<=2)return new lt(Rt,rt);xt=Math.sqrt(ot/2)}else{let J=!1;ht>Number.EPSILON?bt>Number.EPSILON&&(J=!0):ht<-Number.EPSILON?bt<-Number.EPSILON&&(J=!0):Math.sign(It)===Math.sign(A)&&(J=!0),J?(Rt=-It,rt=ht,xt=Math.sqrt(b)):(Rt=ht,rt=It,xt=Math.sqrt(b/2))}return new lt(Rt/xt,rt/xt)}const tt=[];for(let K=0,nt=I.length,P=nt-1,Rt=K+1;K<nt;K++,P++,Rt++)P===nt&&(P=0),Rt===nt&&(Rt=0),tt[K]=B(I[K],I[P],I[Rt]);const ct=[];let ft,vt=tt.concat();for(let K=0,nt=E.length;K<nt;K++){const P=E[K];ft=[];for(let Rt=0,rt=P.length,xt=rt-1,ht=Rt+1;Rt<rt;Rt++,xt++,ht++)xt===rt&&(xt=0),ht===rt&&(ht=0),ft[Rt]=B(P[Rt],P[xt],P[ht]);ct.push(ft),vt=vt.concat(ft)}for(let K=0;K<m;K++){const nt=K/m,P=f*Math.cos(nt*Math.PI/2),Rt=v*Math.sin(nt*Math.PI/2)+g;for(let rt=0,xt=I.length;rt<xt;rt++){const ht=G(I[rt],tt[rt],Rt);V(ht.x,ht.y,-P)}for(let rt=0,xt=E.length;rt<xt;rt++){const ht=E[rt];ft=ct[rt];for(let It=0,bt=ht.length;It<bt;It++){const A=G(ht[It],ft[It],Rt);V(A.x,A.y,-P)}}}const Nt=v+g;for(let K=0;K<U;K++){const nt=d?G(y[K],vt[K],Nt):y[K];x?(k.copy(z.normals[0]).multiplyScalar(nt.x),C.copy(z.binormals[0]).multiplyScalar(nt.y),D.copy(M[0]).add(k).add(C),V(D.x,D.y,D.z)):V(nt.x,nt.y,0)}for(let K=1;K<=h;K++)for(let nt=0;nt<U;nt++){const P=d?G(y[nt],vt[nt],Nt):y[nt];x?(k.copy(z.normals[K]).multiplyScalar(P.x),C.copy(z.binormals[K]).multiplyScalar(P.y),D.copy(M[K]).add(k).add(C),V(D.x,D.y,D.z)):V(P.x,P.y,u/h*K)}for(let K=m-1;K>=0;K--){const nt=K/m,P=f*Math.cos(nt*Math.PI/2),Rt=v*Math.sin(nt*Math.PI/2)+g;for(let rt=0,xt=I.length;rt<xt;rt++){const ht=G(I[rt],tt[rt],Rt);V(ht.x,ht.y,u+P)}for(let rt=0,xt=E.length;rt<xt;rt++){const ht=E[rt];ft=ct[rt];for(let It=0,bt=ht.length;It<bt;It++){const A=G(ht[It],ft[It],Rt);x?V(A.x,A.y+M[h-1].y,M[h-1].x+P):V(A.x,A.y,u+P)}}}j(),W();function j(){const K=s.length/3;if(d){let nt=0,P=U*nt;for(let Rt=0;Rt<Z;Rt++){const rt=R[Rt];at(rt[2]+P,rt[1]+P,rt[0]+P)}nt=h+m*2,P=U*nt;for(let Rt=0;Rt<Z;Rt++){const rt=R[Rt];at(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let nt=0;nt<Z;nt++){const P=R[nt];at(P[2],P[1],P[0])}for(let nt=0;nt<Z;nt++){const P=R[nt];at(P[0]+U*h,P[1]+U*h,P[2]+U*h)}}n.addGroup(K,s.length/3-K,0)}function W(){const K=s.length/3;let nt=0;Y(I,nt),nt+=I.length;for(let P=0,Rt=E.length;P<Rt;P++){const rt=E[P];Y(rt,nt),nt+=rt.length}n.addGroup(K,s.length/3-K,1)}function Y(K,nt){let P=K.length;for(;--P>=0;){const Rt=P;let rt=P-1;rt<0&&(rt=K.length-1);for(let xt=0,ht=h+m*2;xt<ht;xt++){const It=U*xt,bt=U*(xt+1),A=nt+Rt+It,b=nt+rt+It,H=nt+rt+bt,J=nt+Rt+bt;pt(A,b,H,J)}}}function V(K,nt,P){l.push(K),l.push(nt),l.push(P)}function at(K,nt,P){mt(K),mt(nt),mt(P);const Rt=s.length/3,rt=S.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Ut(rt[0]),Ut(rt[1]),Ut(rt[2])}function pt(K,nt,P,Rt){mt(K),mt(nt),mt(Rt),mt(nt),mt(P),mt(Rt);const rt=s.length/3,xt=S.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Ut(xt[0]),Ut(xt[1]),Ut(xt[3]),Ut(xt[1]),Ut(xt[2]),Ut(xt[3])}function mt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ut(K){a.push(K.x),a.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return I_(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new dc(n,t.options)}}const z_={generateTopUV:function(i,t,e,n,s){const a=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(a,r),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,a){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],v=t[s*3+2],g=t[a*3],m=t[a*3+1],p=t[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new lt(r,1-l),new lt(c,1-u),new lt(d,1-v),new lt(g,1-p)]:[new lt(o,1-l),new lt(h,1-u),new lt(f,1-v),new lt(m,1-p)]}};function I_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class uc extends Xe{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new L,v=new lt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const p=a+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<s;g++){const m=g*(n+1);for(let p=0;p<n;p++){const S=p+m,M=S,x=S+n+1,z=S+n+2,C=S+1;o.push(M,x,C),o.push(x,z,C)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fc extends Xe{constructor(t=new $s([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],a=[],r=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(r,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const v=d.holes;bi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=v.length;m<p;m++){const S=v[m];bi.isClockWise(S)===!0&&(v[m]=S.reverse())}const g=bi.triangulateShape(f,v);for(let m=0,p=v.length;m<p;m++){const S=v[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){const S=f[m];s.push(S.x,S.y,0),a.push(0,0,1),r.push(S.x,S.y)}for(let m=0,p=g.length;m<p;m++){const S=g[m],M=S[0]+u,x=S[1]+u,z=S[2]+u;n.push(M,x,z),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return N_(e,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];n.push(r)}return new fc(n,t.curveSegments)}}function N_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class pc extends Xe{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let v=0;v<=s;v++){const g=v/s*a,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=s;v++){const g=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,p=(s+1)*(f-1)+v,S=(s+1)*f+v;r.push(g,m,S),r.push(m,p,S)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class U_ extends Oe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Yi extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class O_ extends Yi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class F_ extends Ci{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}function lr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function B_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function V_(i){function t(s,a){return i[s]-i[a]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Zh(i,t,e){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=e[a]*t;for(let l=0;l!==t;++l)s[r++]=i[o+l]}return s}function Mu(i,t,e,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(t.push(a.time),e.push.apply(e,r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(t.push(a.time),r.toArray(e,e.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(t.push(a.time),e.push(r)),a=i[s++];while(a!==void 0)}class $r{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=a)){const o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break n}for(;n<r;){const o=n+r>>>1;t<e[o]?r=o:n=o+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class H_ extends $r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){const s=this.parameterPositions;let a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:a=t,o=2*e-n;break;case Oc:a=s.length-2,o=e+s[a]-s[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:r=t,l=2*n-e;break;case Oc:r=1,l=n+s[1]-s[0];break;default:r=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,e,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(n-e)/(s-e),g=v*v,m=g*v,p=-d*m+2*d*g-d*v,S=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*v+1,M=(-1-f)*m+(1.5+f)*g+.5*v,x=f*m-f*g;for(let z=0;z!==o;++z)a[z]=p*r[h+z]+S*r[c+z]+M*r[l+z]+x*r[u+z];return a}}class G_ extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}}class W_ extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class On{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new W_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new G_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new H_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&B_(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,a=t.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let v=0;v!==n;++v){const g=e[u+v];if(g!==e[d+v]||g!==e[f+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];const u=o*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Dl;class Xs extends On{constructor(t,e,n){super(t,e,n)}}Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ar;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class bu extends On{}bu.prototype.ValueTypeName="color";class Dr extends On{}Dr.prototype.ValueTypeName="number";class $_ extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e);let c=t*o;for(let h=c+o;c!==h;c+=4)wi.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Xr extends On{InterpolantFactoryMethodLinear(t){return new $_(this.times,this.values,this.getValueSize(),t)}}Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class js extends On{constructor(t,e,n){super(t,e,n)}}js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Ar;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends On{}Lr.prototype.ValueTypeName="vector";class lM{constructor(t="",e=-1,n=[],s=dp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=cn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,o=n.length;r!==o;++r)e.push(j_(n[r]).scale(s));const a=new this(t.name,t.duration,e,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,r=n.length;a!==r;++a)e.push(On.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const a=e.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=V_(l);l=Zh(l,1,h),c=Zh(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new Dr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,v,g){if(f.length!==0){const m=[],p=[];Mu(f,m,p,v),m.length!==0&&g.push(new u(d,m,p))}},s=[],a=t.name||"default",r=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let v;for(v=0;v<d.length;v++)if(d[v].morphTargets)for(let g=0;g<d[v].morphTargets.length;g++)f[d[v].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let S=0;S!==d[v].morphTargets.length;++S){const M=d[v];m.push(M.time),p.push(M.morphTarget===g?1:0)}s.push(new Dr(".morphTargetInfluence["+g+"]",m,p))}l=f.length*r}else{const f=".bones["+e[u].name+"]";n(Lr,f+".position",d,"pos",s),n(Xr,f+".quaternion",d,"rot",s),n(Lr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(a,l,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const a=this.tracks[n];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function X_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return Lr;case"color":return bu;case"quaternion":return Xr;case"bool":case"boolean":return Xs;case"string":return js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function j_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=X_(i.type);if(i.times===void 0){const e=[],n=[];Mu(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const vi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Y_{constructor(t,e,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}}const q_=new Y_;class Ca{constructor(t){this.manager=t!==void 0?t:q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xn={};class K_ extends Error{constructor(t,e){super(t),this.response=e}}class cM extends Ca{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=vi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0),a;if(Xn[t]!==void 0){Xn[t].push({onLoad:e,onProgress:n,onError:s});return}Xn[t]=[],Xn[t].push({onLoad:e,onProgress:n,onError:s});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Xn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,v=f!==0;let g=0;const m=new ReadableStream({start(p){S();function S(){u.read().then(({done:M,value:x})=>{if(M)p.close();else{g+=x.byteLength;const z=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:f});for(let C=0,k=h.length;C<k;C++){const D=h[C];D.onProgress&&D.onProgress(z)}p.enqueue(x),S()}},M=>{p.error(M)})}}});return new Response(m)}else throw new K_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(v=>f.decode(v))}}}).then(c=>{vi.add(t,c);const h=Xn[t];delete Xn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Xn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Xn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Z_ extends Ca{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=vi.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=Ma("img");function l(){h(),vi.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(u){h(),s&&s(u),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class hM extends Ca{constructor(t){super(t)}load(t,e,n,s){const a=new Le,r=new Z_(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},n,s),a}}class jr extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class J_ extends jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uo=new Gt,Jh=new L,Qh=new L;class mc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Q_ extends mc{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Os*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;(n!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class dM extends jr{constructor(t,e,n=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Q_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const td=new Gt,oa=new L,Oo=new L;class tx extends mc{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),oa.setFromMatrixPosition(t.matrixWorld),n.position.copy(oa),Oo.copy(n.position),Oo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oo),n.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}}class vc extends jr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ex extends mc{constructor(){super(new rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nx extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new ex}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uM{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class fM extends Ca{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=vi.get(t);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(c=>{e&&e(c),a.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(t,c),e&&e(c),a.manager.itemEnd(t),c}).catch(function(c){s&&s(c),vi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});vi.add(t,l),a.manager.itemStart(t)}}class ix{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ed(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ed();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ed(){return performance.now()}const yc="\\[\\]\\.:\\/",sx=new RegExp("["+yc+"]","g"),gc="[^"+yc+"]",ax="[^"+yc.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",gc),ox=/(WCOD+)?/.source.replace("WCOD",ax),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),hx=new RegExp("^"+rx+ox+lx+cx+"$"),dx=["material","materials","bones","map"];class ux{constructor(t,e,n){const s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class oe{constructor(t,e,n){this.path=e,this.parsedPath=n||oe.parseTrackName(e),this.node=oe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new oe.Composite(t,e,n):new oe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){const e=hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);dx.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let a=e.propertyIndex;if(t||(t=oe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[s];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}oe.Composite=ux;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class nd{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Su extends as{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);const la=new L;function ln(i,t,e,n,s,a){const r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;la.copy(t),la[n]=0,la.normalize();const c=.5*r/(r+o),h=1-la.angleTo(i)/l;return Math.sign(la[e])===1?h*c:o/(r+o)+c+c*(1-h)}class fx extends Ue{constructor(t=1,e=1,n=1,s=2,a=.1){if(s=s*2+1,a=Math.min(t/2,e/2,n/2,a),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const o=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(a),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,v=new L,g=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*a,h[m+1]=c.y*Math.sign(o.y)+l.y*a,h[m+2]=c.z*Math.sign(o.z)+l.z*a,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:v.set(1,0,0),d[p+0]=ln(v,l,"z","y",a,n),d[p+1]=1-ln(v,l,"y","z",a,e);break;case 1:v.set(-1,0,0),d[p+0]=1-ln(v,l,"z","y",a,n),d[p+1]=1-ln(v,l,"y","z",a,e);break;case 2:v.set(0,1,0),d[p+0]=1-ln(v,l,"x","z",a,t),d[p+1]=ln(v,l,"z","x",a,n);break;case 3:v.set(0,-1,0),d[p+0]=1-ln(v,l,"x","z",a,t),d[p+1]=1-ln(v,l,"z","x",a,n);break;case 4:v.set(0,0,1),d[p+0]=1-ln(v,l,"x","y",a,t),d[p+1]=1-ln(v,l,"y","x",a,e);break;case 5:v.set(0,0,-1),d[p+0]=ln(v,l,"x","y",a,t),d[p+1]=1-ln(v,l,"y","x",a,e);break}}}const id=[30,40,45,50,60,80,90],px={sokl:10,deska:3.8,horniOd:145,horniVyska:70,horniHloubka:35,vysoka:215,zastena:!0,led:!0},mx=["dvirka","zasuvky","mycka","trouba","drez","varna-deska","rohova","vysoka-lednice","vysoka-trouba","vysoka-skrin"],vx=["skrinka","otevrena-police","digestor"],Eu=i=>i.typ.startsWith("vysoka"),Tu=i=>{var t,e;return((t=i.predni)==null?void 0:t[0])==="x"?i.h:((e=i.predni)==null?void 0:e[0])==="y"?i.w:Math.max(i.w,i.h)},Es=i=>String(Math.round(i*10)/10).replace(".",",");function yx(i){const t=[],e=i.moduly??[],n=i.horni??[],s=Tu(i),a=e.reduce((l,c)=>l+c.sirka,0),r=e.filter(l=>!Eu(l)).reduce((l,c)=>l+c.sirka,0),o=n.reduce((l,c)=>l+c.sirka,0);Math.abs(a-s)>.05&&t.push(`součet šířek modulů ${Es(a)} cm ≠ délka linky ${Es(s)} cm (${a>s?"přesah":"chybí"} ${Es(Math.abs(a-s))})`);for(const l of[...e,...n])id.includes(l.sirka)||t.push(`modul „${l.nazev??l.typ}“ má šířku ${Es(l.sirka)} cm mimo rastr ${id.join("/")}`);for(const l of e)mx.includes(l.typ)||t.push(`neznámý typ modulu „${l.typ}“ (kreslí se jako dvířka)`);for(const l of n)vx.includes(l.typ)||t.push(`neznámý typ horního modulu „${l.typ}“ (kreslí se jako skříňka)`);return n.length&&Math.abs(o-r)>.05&&t.push(`horní řada ${Es(o)} cm ≠ délka nad pracovní deskou ${Es(r)} cm`),t}function gx(i,t,e,n,s=()=>null){const{W:a,D:r,H:o}=i,l={...px,...t.kuchyn},c=n?[...t.moduly??[]].reverse():t.moduly??[],h=n?[...t.horni??[]].reverse():t.horni??[],u=new Vt(e.barva),d=e.deska??"#4a4744",f=i.mat(u,e.lesk?{roughness:.1}:{roughness:.75}),v=i.mat(u.clone().multiplyScalar(.9),{roughness:.7}),g=i.mat(e.sokl??u.clone().multiplyScalar(.8),{roughness:.6}),m=s(e.deskaVzor,d),p=i.mat(m?16777215:d,{roughness:.6,map:m}),S=i.mat(e.uchytky??"#8d8b86",{metalness:.85,roughness:.35}),M=i.mat(12172738,{metalness:.9,roughness:.28}),x=i.mat(1118740,{roughness:.08,metalness:.2}),z=i.mat(e.drez??"#b9bdc2",e.drezKov?{metalness:.9,roughness:.3}:{roughness:.5}),C=i.mat(e.baterie??"#b9bdc2",{metalness:.9,roughness:.3}),k=r/2-2,D=l.sokl,_=o-l.deska,y=l.horniHloubka,E=-r/2+y,w=(W,Y,V,at,pt="n",mt=k)=>{if(i.box(f,Y-.4,at-V-.4,1.9,W,V+.2,mt-.95,.25),!!pt)if(e.uchytka==="lista")i.box(S,Y-.4,1.4,1.4,W,pt==="d"?V+.2:at-1.6,mt+.5,.3);else{const Ut=Math.min(26,(Y-.4)*.62),K=pt==="d"?V+5:at-6.5;i.box(S,Ut,1.2,1.2,W,K,mt+2.2,.4);for(const nt of[-1,1])i.box(S,1.2,1.2,2.4,W+nt*(Ut/2-2),K,mt+1.2)}},R=(W,Y,V,at,pt="n",mt=k)=>{const Ut=Y>60?2:1;for(let K=0;K<Ut;K++)w(W-Y/2+Y/Ut*(K+.5),Y/Ut,V,at,pt,mt)},I=(W,Y,V,at)=>{let pt=V;for(const mt of[.4,.4,.2])w(W,Y,pt,pt+(at-V)*mt),pt+=(at-V)*mt},G=(W,Y,V)=>{i.box(x,Y-.6,59.4,1.9,W,V+.3,k-.95,.3),i.box(i.mat(329226,{roughness:.04,metalness:.5}),Y-12,34,.4,W,V+7,k+.1),i.box(M,Y-14,1.4,1.4,W,V+45,k+2.4,.5);for(const at of[-1,1])i.box(M,1.4,1.4,2.4,W+at*(Y/2-9),V+45,k+1.2);i.box(i.mat(1780280,{emissive:4487082,emissiveIntensity:.5}),10,2.4,.3,W,V+52.5,k+.1);for(const at of[-1,1])i.cyl(M,1.5,1.6,W+at*(Y/2-12),V+53.7,k+.8,"z")};let U=-a/2;const Z=[],B=[],tt=2;for(const W of c){const Y=W.sirka,V=U+Y/2,at=U;if(U+=Y,i.box(g,Y,l.sokl,r-8,V,0,-4),Eu(W)){const K=l.vysoka;if(i.box(v,Y-.2,K-D,r-4,V,D,-2),W.typ==="vysoka-trouba")w(V,Y,D,80),G(V,Y,80),w(V,Y,140,K,"d");else if(W.typ==="vysoka-lednice")w(V,Y,D,D+72),w(V,Y,D+72,K,"d");else{const nt=Math.min(D+130,K*.62);R(V,Y,D,nt),R(V,Y,nt,K,"d")}continue}const pt=W.typ==="drez"||W.naDesce==="drez",mt=W.typ==="varna-deska"||W.naDesce==="varna-deska";switch(i.box(v,Y-.2,(pt?_-19:_)-D,r-4,V,D,-2),W.typ){case"zasuvky":case"varna-deska":I(V,Y,D,_);break;case"trouba":_-60-D>3&&w(V,Y,D,_-60,""),G(V,Y,_-60);break;case"mycka":w(V,Y,D,_);break;case"rohova":w(V-Y/4,Y/2,D,_),i.box(v,Y/2,_-D,1.9,V+Y/4,D,k-.95);break;default:R(V,Y,D,_)}const Ut=Z[Z.length-1];if(Ut&&Math.abs(Ut[1]-at)<.01?Ut[1]=U:Z.push([at,U]),pt){const K=Math.min(Y-8,54),nt=Math.min(r-16,42);B.push({x:V,sw:K,sd:nt}),i.koryto(z,K,18,nt,V,o-17.6,tt,1.6,3),i.cyl(C,1.3,24,V,o,tt-nt/2-3.5),i.box(C,1.7,1.7,17,V,o+22.5,tt-nt/2-3.5+7.5,.7),i.box(C,1.2,1.2,6,V+3,o+6,tt-nt/2-3.5,.4)}if(mt){const K=Math.min(Y-2,58),nt=Math.min(r-9,51);i.box(x,K,.8,nt,V,o,1,.3);const P=new Aa({color:6974834});for(const Rt of[-1,1])for(const rt of[-1,1]){const xt=Rt*rt>0?9:7.5,ht=new uc(xt-.25,xt,40);ht.rotateX(-Math.PI/2),i.add(new $t(ht,P),!1).position.set(V+Rt*K/4,o+.86,1+rt*nt/4)}}}for(const[W,Y]of Z){const V=new $s;V.moveTo(W,-r/2),V.lineTo(Y,-r/2),V.lineTo(Y,r/2),V.lineTo(W,r/2),V.closePath();for(const at of B)if(at.x>W&&at.x<Y){const pt=new Pr,mt=at.x-at.sw/2+.8,Ut=at.x+at.sw/2-.8,K=-tt-at.sd/2+.8,nt=-tt+at.sd/2-.8;pt.moveTo(mt,K),pt.lineTo(Ut,K),pt.lineTo(Ut,nt),pt.lineTo(mt,nt),pt.closePath(),V.holes.push(pt)}if(i.extr(p,V,l.deska,0,_,0,.3),e.zastena&&l.zastena){const at=s(e.deskaVzor,e.zastena,[Y-W,l.horniOd-o]);i.box(i.mat(at?16777215:e.zastena,{roughness:.55,map:at}),Y-W,l.horniOd-o,.6,(W+Y)/2,o,-r/2+.3)}}const ct=W=>{for(const[Y,V]of Z){if(W<V-Y-.01)return Y+W;W-=V-Y}return NaN};let ft=0;const vt=l.horniOd,Nt=vt+l.horniVyska,j=e.uchytka==="lista"?"d":"";for(const W of h){const Y=ct(ft),V=W.sirka,at=Y+V/2;if(ft+=V,isNaN(Y))break;if(W.typ==="otevrena-police"&&e.otevrenePolice!==!1){i.box(v,V-.2,Nt-vt,1.8,at,vt,-r/2+1.8/2);for(const mt of[vt,(vt+Nt-1.8)/2,Nt-1.8])i.box(f,V-.2,1.8,y,at,mt,-r/2+y/2);for(const mt of[-1,1])i.box(f,1.8,Nt-vt,y,at+mt*(V/2-1.8/2-.1),vt,-r/2+y/2)}else i.box(v,V-.2,Nt-vt,y-2,at,vt,-r/2+(y-2)/2),R(at,V,vt,Nt,j,E),W.typ==="digestor"&&i.box(M,V-1,3,y+5,at,vt-3.2,-r/2+(y+5)/2,.6)}if(l.led&&h.length)for(const[W,Y]of Z){i.add(new $t(new Ue(Y-W-6,.5,1.6),new Yi({color:16777215,emissive:16774109,emissiveIntensity:2.5})),!1).position.set((W+Y)/2,vt-.4,E-7);const at=Math.max(1,Math.round((Y-W)/120));for(let pt=0;pt<at;pt++){const mt=new vc(16773596,.45,1.6,2);mt.position.set(W+(Y-W)*(pt+.5)/at,vt-8,E-8),i.g.add(mt)}}}const Te=Math.PI,rs=12172738,wu="#b08d5e",_x="#8f9aa8",Nn={metalness:.9,roughness:.28},Yr={roughness:.12};function sd(i,t,e,n){const s=-t/2,a=-e/2;return n=Math.max(.01,Math.min(n,t/2-.01,e/2-.01)),i.moveTo(s+n,a),i.lineTo(s+t-n,a),i.absarc(s+t-n,a+n,n,-Te/2,0,!1),i.lineTo(s+t,a+e-n),i.absarc(s+t-n,a+e-n,n,0,Te/2,!1),i.lineTo(s+n,a+e),i.absarc(s+n,a+e-n,n,Te/2,Te,!1),i.lineTo(s,a+n),i.absarc(s+n,a+n,n,Te,1.5*Te,!1),i}class Au{constructor(t,e,n,s,a){Rc(this,"g",new Xi);this.W=t,this.D=e,this.H=n,this.mat=s,this.sklo=a}add(t,e=!0){return e&&(t.castShadow=!0,t.receiveShadow=!0),this.g.add(t),t}box(t,e,n,s,a,r,o,l=0){const c=Math.min(l,e/2-.05,n/2-.05,s/2-.05),h=new $t(c>.15?new fx(e,n,s,3,c):new Ue(e,n,s),t);return h.position.set(a,r+n/2,o),this.add(h)}cyl(t,e,n,s,a,r,o="y",l=e,c=16){const h=new Bs(l,e,n,c);o==="x"&&h.rotateZ(Te/2),o==="z"&&h.rotateX(Te/2);const u=new $t(h,t);return u.position.set(s,o==="y"?a+n/2:a,r),this.add(u)}extr(t,e,n,s,a,r,o=0){o=Math.min(o,n/2-.05);const l=new dc(e,o>.1?{depth:n-2*o,bevelEnabled:!0,bevelSize:o,bevelThickness:o,bevelOffset:-o,bevelSegments:3,curveSegments:10}:{depth:n,bevelEnabled:!1,curveSegments:10});l.rotateX(-Te/2);const c=new $t(l,t);return c.position.set(s,a+(o>.1?o:0),r),this.add(c)}koryto(t,e,n,s,a,r,o,l,c,h=0){const u=sd(new $s,e,s,c);u.holes.push(sd(new Pr,e-2*l,s-2*l,Math.max(.5,c-l*.6))),this.extr(t,u,n,a,r,o,Math.min(.6,l/3)),this.box(t,e-l,1.5,s-l,a,r+h,o)}inst(t,e,n,s,a){const r=new e_(new Ue(e,n,s),t,a.length),o=new Gt;return a.forEach((l,c)=>r.setMatrixAt(c,o.makeTranslation(l[0],l[1]+n/2,l[2]))),this.add(r)}}const Mr={"x-":i=>[i.x,i.y+i.h/2],"x+":i=>[i.x+i.w,i.y+i.h/2],"y-":i=>[i.x+i.w/2,i.y],"y+":i=>[i.x+i.w/2,i.y+i.h]},zr={"x-":"x+","x+":"x-","y-":"y+","y+":"y-"},Ir={"x-":[-1,0],"x+":[1,0],"y-":[0,-1],"y+":[0,1]},Cu=(i,t,e)=>Math.hypot(Math.max(i.x-t,0,t-i.x-i.w),Math.max(i.y-e,0,e-i.y-i.h));function Ru(i,t,e){let n=1/0;for(const s of i.steny){if(s.stav==="bourana")continue;const a=Se(s),r=t-s.a[0],o=e-s.a[1],l=Math.max(0,Math.min(a.len,r*a.ux+o*a.uy));n=Math.min(n,Math.max(0,Math.hypot(r-a.ux*l,o-a.uy*l)-s.tl/2))}for(const s of i.pevne)(s.typ==="sachta"||s.typ==="stoupacka")&&(n=Math.min(n,Cu(s,t,e)));return n}const xx=["tv","linka","pohovka","skrin","radiator","zebrik","vana","umyvadlo","predstena"];function Ai(i,t){if(t.predni&&t.predni in Ir)return t.predni;const e=t.x+t.w/2,n=t.y+t.h/2,s=t.w>t.h*1.15?"x":t.h>t.w*1.15?"y":"",a=ss(i,i.nabytek).filter(l=>l.id!==t.id);if(["pohovka","kreslo","zidle"].includes(t.typ)){const l=a.filter(c=>c.typ==="stul").map(c=>({n:c,d:Cu(c,e,n)})).sort((c,h)=>c.d-h.d)[0];if(l&&l.d<160){const c=Math.max(l.n.x,Math.min(e,l.n.x+l.n.w))-e,h=Math.max(l.n.y,Math.min(n,l.n.y+l.n.h))-n;return(t.typ==="pohovka"&&s?s==="y":Math.abs(c)>Math.abs(h))?c>=0?"x+":"x-":h>=0?"y+":"y-"}}let r=Object.keys(Mr);if(s&&xx.includes(t.typ)&&(r=s==="x"?["y-","y+"]:["x-","x+"]),s&&t.typ==="postel"){r=s==="x"?["x-","x+"]:["y-","y+"];const l=a.filter(h=>h.typ==="nocni-stolek"),c=r.map(h=>{const[u,d]=Mr[h](t);return{k:h,d:Math.min(...l.map(f=>Math.hypot(f.x+f.w/2-u,f.y+f.h/2-d)),1/0)}}).sort((h,u)=>h.d-u.d)[0];if(c.d<130)return zr[c.k]}const o=r.map(l=>{const[c,h]=Mr[l](t);return{k:l,d:Ru(i,c,h)}}).sort((l,c)=>l.d-c.d)[0].k;return zr[o]}const Mx={"x+":"y+","y+":"x-","x-":"y-","y-":"x+"},bx=i=>zr[i];function ku(i,t){const e=Ai(i,t);if(t.predni&&t.predni in Ir)return Mx[zr[e]];const n=e[0]==="y"?["x-","x+"]:["y-","y+"],s=n.map(a=>{const[r,o]=Mr[a](t);return Ru(i,r,o)});return n[s[0]<=s[1]?0:1]}function Sx(i,t){const{W:e,D:n,H:s}=i,a=new Vt(t.barva??_x),r=i.mat(a,{roughness:.95}),o=i.mat(a.clone().multiplyScalar(1.12),{roughness:1}),l=i.mat(2829099,{roughness:.5}),c=Math.min(22,e*.16),h=Math.min(24,n*.27),u=Math.min(44,s*.52),d=Math.max(1,Math.round((e-2*c)/75)),f=(e-2*c)/d;for(const v of[-1,1])for(const g of[-1,1])i.cyl(l,1.6,8,v*(e/2-6),0,g*(n/2-6),"y",2.3);i.box(r,e,u-22,n,0,8,0,3),i.box(r,e-2*c+2,s-u+10,h,0,u-14,-n/2+h/2,5);for(const v of[-1,1])i.box(r,c,u+8,n,v*(e/2-c/2),8,0,5);for(let v=0;v<d;v++){const g=-e/2+c+f*(v+.5);i.box(o,f-1,14,n-h-1,g,u-14,h/2,4.5),i.box(o,f-3,s-u-3,13,g,u+1,-n/2+h+4,5).rotation.x=-.14}}function Ex(i,t){const{W:e,D:n,H:s}=i,a=i.mat(t.barva??wu,{roughness:.6}),r=i.mat(15987180,{roughness:.95}),o=i.mat(12963805,{roughness:1}),l=i.mat(16777215,{roughness:1}),c=Math.min(20,s*.4),h=s-c;for(const v of[-1,1])for(const g of[-1,1])i.box(a,5,8,5,v*(e/2-4),0,g*(n/2-4));i.box(a,e,h-8,n,0,8,0,1.5),i.box(a,e,s+40,5,0,0,-n/2+2.5,1.5),i.box(r,e-6,c,n-9,0,h,2,4);const u=(n-9)*.66;i.box(o,e-2,7,u,0,s-2,n/2-2.5-u/2,3);const d=e>=140?2:1,f=Math.min(70,(e-14)/d);for(let v=0;v<d;v++)i.box(l,f,11,40,(v-(d-1)/2)*(f+4),s-1,-n/2+29,5).rotation.x=.16}function Tx(i,t){const{W:e,D:n,H:s}=i,a=i.mat(t.barva??"#d9c9a8",{roughness:.6}),r=i.mat(rs,Nn),o=Math.min(10,s*.2),l=s-o>34?2:1,c=(s-o-2)/l;for(const h of[-1,1])for(const u of[-1,1])i.cyl(i.mat(3814187),1.2,o,h*(e/2-3),0,u*(n/2-3),"y",1.8);i.box(a,e,s-o,n-2,0,o,-1,1);for(let h=0;h<l;h++)i.box(a,e-1.6,c-.8,1.8,0,o+1+h*c+.4,n/2-.9,.4),i.box(r,Math.min(12,e*.35),1.1,1.4,0,o+1+(h+.72)*c,n/2+.7,.4)}function wx(i,t){const{W:e,D:n,H:s}=i,a=new Vt(t.barva??"#d9c9a8"),r=i.mat(a.clone().multiplyScalar(.9),{roughness:.65}),o=i.mat(a,{roughness:.5}),l=i.mat(rs,Nn),c=s>60?6:0,h=Math.max(1,Math.round(e/50)),u=e/h;c&&i.box(i.mat(3815994),e-2,c,n-6,0,0,-2),i.box(r,e,s-c,n-2,0,c,-1);for(let d=0;d<h;d++){const f=-e/2+u*(d+.5);i.box(o,u-.6,s-c-.6,1.9,f,c+.3,n/2-.95,.35),s>120?i.box(l,1.2,32,1.6,f+(h>1&&d%2===0?1:-1)*(u/2-4),Math.min(95,s/2),n/2+.8,.5):i.box(l,Math.min(16,u*.4),1.2,1.6,f,s-Math.min(9,s*.15),n/2+.8,.5)}}function Pu(i,t){const{W:e,D:n,H:s}=i,a=Math.min(46,s*.52),r=i.mat(t.barva??"#9c7b52",{roughness:.6}),o=i.mat(9276036,{roughness:1});for(const l of[-1,1])i.cyl(r,1.3,a-4,l*(e/2-3),0,n/2-3,"y",1.6),i.cyl(r,1.3,s-2,l*(e/2-3),0,-n/2+2,"y",1.5);i.box(o,e,5,n-3,0,a-5,1.5,2),i.box(r,e-3,Math.max(8,s-a-14),2.6,0,a+14,-n/2+2,1.1)}function Ax(i,t,e){const{W:n,D:s,H:a}=i,r=i.mat(t.barva??wu,{roughness:.55}),o=Math.min(4,a*.08),l=Math.min(6,n*.12,s*.12);i.box(r,n,o,s,0,a-o,0,.8);for(const c of[-1,1])for(const h of[-1,1])i.cyl(r,1.8,a-o,c*(n/2-l),0,h*(s/2-l),"y",2.7);if(a>55)for(const c of[-1,1])i.box(r,n-2*l,6,1.8,0,a-o-6,c*(s/2-l));if(t.zidle){const c=t.zidle==="auto"?Math.max(1,Math.floor(n/60)):Math.max(1,Math.ceil(t.zidle/2));for(const h of[-1,1])for(let u=0;u<c;u++){const d=new Au(42,42,90,e.mat,e.sklo);Pu(d,{...t,barva:void 0}),d.g.position.set(-n/2+n/c*(u+.5),0,h*(s/2+8)),d.g.rotation.y=h>0?Te:0,i.g.add(d.g)}}}function Cx(i,t){var c;const{W:e,D:n,H:s}=i,a=i.mat(16777215,Yr),r=i.mat(rs,Nn),o=(h,u)=>{const d=h/2,f=new $s;return f.moveTo(-d,u/2),f.lineTo(-d,-(u/2-d)),f.absarc(0,-(u/2-d),d,Te,2*Te,!1),f.lineTo(d,u/2),f.closePath(),f},l=Math.max(6,s-24);i.extr(a,o(e-3,n-1),s-2.5-l,0,l,-.5,3),i.extr(a,o(e,n),2.5,0,s-2.5,0,.8),i.box(r,25,16,1,0,98,-n/2+.5,.4);for(const h of[-1,1])i.box(i.mat(14672613,Nn),10.5,13,.4,h*5.8,99.5,-n/2+1.1,.2);(c=t.pozn)!=null&&c.includes("stojící")&&i.box(a,e*.6,l,n*.5,0,0,-n/4,3)}function Rx(i,t){const{W:e,D:n,H:s}=i,a=i.mat(16777215,Yr),r=i.mat(rs,Nn),o=i.mat(t.barva??"#cfc8ba",{roughness:.5}),l=Math.min(13,s*.3),c=Math.min(45,s-l-25);if(c>12){i.box(o,e-2,c,n-4,0,s-l-c,-2,.6);const h=e>70?2:1;for(let u=0;u<h;u++)i.box(r,Math.min(16,e/h*.4),1.1,1.3,(u-(h-1)/2)*e/h,s-l-6,n/2-3.3,.4)}i.koryto(a,e,l,n,0,s-l,0,2.6,Math.min(5,e/4,n/4),2),i.cyl(r,1.1,10,0,s,-n/2+1.5),i.box(r,1.7,1.7,Math.min(11,n*.4),0,s+8.5,-n/2+1.5+Math.min(11,n*.4)/2-.8,.6)}function kx(i,t,e){const{W:n,D:s,H:a}=i,r=Math.min(n,s),o=e*n/2,l=-s/2,c=e<0?0:-Te/2,h=i.mat(rs,Nn);i.add(new $t(new Bs(r,r,4,32,1,!1,c,Te/2),i.mat(16777215,Yr))).position.set(o,2,l),i.add(new $t(new Bs(r-1,r-1,a-4,32,1,!0,c,Te/2),i.sklo()),!1).position.set(o,4+(a-4)/2,l);const f=i.add(new $t(new pc(r-1,.8,6,32,Te/2),h));f.rotation.x=Te/2,f.rotation.z=e<0?-Te/2:Te,f.position.set(o,a,l),i.cyl(i.mat(5592405,Nn),4.5,.4,o-e*r*.42,4,l+r*.42),i.cyl(h,1,a-95,o-e*5,95,l+4),i.box(h,2,1.6,30,o-e*5,a-4,l+18,.5),i.cyl(h,10,1.4,o-e*5,a-7,l+31),i.box(h,5,14,3,o-e*5,100,l+5,1)}function Px(i){const{W:t,D:e,H:n}=i,s=i.mat(rs,Nn);i.koryto(i.mat(16777215,Yr),t,n,e,0,0,0,5,9,Math.max(8,n-42)),i.cyl(s,1.4,9,-t/2+12,n,-e/2+3),i.box(s,2,2,14,-t/2+12,n+7,-e/2+9,.6),i.cyl(i.mat(5592405,Nn),2.5,.4,-t/2+22,Math.max(8,n-42)+1.5,0)}function Dx(i){const{W:t,D:e,H:n}=i,s=Math.max(1,Math.round(n/85)),a=n/s,r=i.mat(15921906,{roughness:.35}),o=i.mat(2237738,{roughness:.25}),l=i.mat(rs,Nn),c=e/2-3;for(let h=0;h<s;h++){const u=h*a,d=Math.min(t,a)*.3;i.box(r,t-1,a-.6,e-3,0,u,-1.5,1.5),i.box(o,t-7,7,.6,0,u+a-10.5,c+.2,.25),i.cyl(l,d,2,0,u+a*.43,c+.9,"z",d,32),i.cyl(o,d*.78,2.6,0,u+a*.43,c+1,"z",d*.78,32)}}function Lx(i){const{W:t,D:e,H:n}=i,s=i.mat(16119283,{roughness:.4}),a=Math.max(3,e-5),r=Math.max(2,Math.floor(t/3.4)),o=t/r;i.inst(s,o*.72,n-4,a,Array.from({length:r},(l,c)=>[-t/2+o*(c+.5),2,e/2-a/2])),i.box(s,t,n-8,1.2,0,4,e/2-a/2);for(const l of[0,n-2.5])i.box(s,t,2.5,a,0,l,e/2-a/2,.8);i.cyl(i.mat(15263976,{roughness:.3}),2.2,6,t/2+2.5,n-6,e/2-a/2,"x");for(const l of[-1,1])i.box(s,3,3,e-a,l*(t/2-8),n-10,-e/2+(e-a)/2)}function zx(i){const{W:t,D:e,H:n}=i,s=i.mat(15921904,{metalness:.3,roughness:.3}),a=e/2-2,r=Math.max(3,Math.round(n/9));for(const o of[-1,1]){i.cyl(s,1.4,n,o*(t/2-1.4),0,a);for(const l of[8,n-8])i.cyl(s,.9,e-3,o*(t/2-1.4),l,-1.5+.5,"z")}for(let o=0;o<r;o++)o%6!==5&&i.cyl(s,.9,t-2.8,0,4+(n-8)*o/(r-1),a+.4,"x")}function Ix(i){const{W:t,D:e,H:n}=i,s=Math.min(3,e*.5);i.box(i.mat(2763308,{roughness:.6}),t*.3,n*.4,e-s,0,n*.3,-e/2+(e-s)/2),i.box(i.mat(789518,{roughness:.35}),t,n,s,0,0,e/2-s/2,.4),i.box(i.mat(329226,{roughness:.06,metalness:.4}),t-1.6,n-1.6,.2,0,.8,e/2+.05)}function Nx(i){const{W:t,D:e,H:n}=i;i.box(i.mat(15658730),t,n,e,0,0,0),i.box(i.mat(14605266,{roughness:.4}),t,2,e+1.5,0,n,.75,.5)}const Ux={predstena:15658730};function ad(i,t,e=i.odVysky??0){const n=Ai(t.byt,i),[s,a]=Ir[n],r=n[0]==="y",o=new Au(r?i.w:i.h,r?i.h:i.w,i.vyska,t.mat,t.sklo);switch(i.typ){case"pohovka":case"kreslo":Sx(o,i);break;case"postel":Ex(o,i);break;case"nocni-stolek":Tx(o,i);break;case"skrin":wx(o,i);break;case"stul":Ax(o,i,t);break;case"zidle":Pu(o,i);break;case"wc":Cx(o,i);break;case"umyvadlo":Rx(o,i);break;case"sprcha":{const[l,c]=Ir[ku(t.byt,i)];kx(o,i,Math.sign(l*a-c*s)||-1);break}case"vana":Px(o);break;case"pracka":Dx(o);break;case"radiator":Lx(o);break;case"zebrik":zx(o);break;case"predstena":Nx(o);break;case"tv":Ix(o);break;case"linka":{const l=t.byt.materialy.kuchyn;gx(o,i,l.volby[l.aktivni]??{barva:"#eeeae0"},n==="x+"||n==="y-",t.tex);break}default:o.box(t.mat(Ux[i.typ]??13616820),o.W,o.H,o.D,0,0,0,1)}return i.model&&Ox(i.model,o),o.g.scale.setScalar(.01),o.g.rotation.y=Math.atan2(s,a)-(i.natoceni??0)*Te/180,o.g.position.set((i.x+i.w/2)/100,e/100,(i.y+i.h/2)/100),o.g}async function Ox(i,t){try{const{GLTFLoader:e}=await Gf(async()=>{const{GLTFLoader:l}=await import("./GLTFLoader-CFZNNIT4.js");return{GLTFLoader:l}},[]),n=(await new e().loadAsync(i)).scene,s=new ni().setFromObject(n),a=s.getSize(new L),r=s.getCenter(new L);if(!a.x||!a.y||!a.z)return;const o=new Xi;n.position.set(-r.x,-s.min.y,-r.z),o.add(n),o.scale.set(t.W/a.x,t.H/a.y,t.D/a.z),n.traverse(l=>{l.castShadow=!0,l.receiveShadow=!0}),t.g.traverse(l=>{const c=l;c.geometry&&c.geometry.dispose()}),t.g.clear(),t.g.add(o)}catch(e){console.warn("model se nepodařilo načíst, zůstává generátor:",i,e)}}const ue=.06,rd=30,Bl=2,Fx=2.5,od=Hs(),qi=i=>i.typ==="pricka"&&i.stav==="nova",Je=i=>Math.abs(i.b[1]-i.a[1])>Math.abs(i.b[0]-i.a[0])?0:1;function Ln(i,t){const e=Se(t),n=i[0]-t.a[0],s=i[1]-t.a[1],a=n*e.ux+s*e.uy,r=Math.abs(n*e.nx+s*e.ny);return a>=-t.tl&&a<=e.len+t.tl&&Math.abs(r-t.tl/2)<.6}function ld(i,t){const e=Se(t),n=i[0]-t.a[0],s=i[1]-t.a[1],a=n*e.ux+s*e.uy,r=Math.abs(n*e.nx+s*e.ny);return a>=-1&&a<=e.len+1&&Math.abs(r-t.tl/2)<.7}const cd=(i,t)=>Math.abs(t[1]-_a(i,t[0]))<.6,Ki=(i,t)=>[Math.min(i.a[t],i.b[t]),Math.max(i.a[t],i.b[t])],Tn=(i,t)=>t===0?i.x:i.y,wn=(i,t)=>t===0?i.w:i.h,hd=i=>i===0?"x":"y",Du=(i,t)=>Ln(i.a,t)||Ln(i.b,t)||Ln(t.a,i)||Ln(t.b,i),Bx=i=>{const t=[i.a[0],i.b[0]],e=[i.a[1],i.b[1]],n=Je(i),s=i.tl/2,a=Math.min(...t)-(n===0?s:0),r=Math.min(...e)-(n===1?s:0);return{x:a,y:r,w:Math.max(...t)-Math.min(...t)+(n===0?i.tl:0),h:Math.max(...e)-Math.min(...e)+(n===1?i.tl:0)}};function Lu(i,t){const e=i.pevne.find(a=>a.typ==="sachta");if(!e)return!1;const n=Math.max(e.x-(t.x+t.w),t.x-(e.x+e.w)),s=Math.max(e.y-(t.y+t.h),t.y-(e.y+e.h));return Math.max(n,s)<=Bl&&Math.min(n,s)<-1}function zu(i,t){const e=Je(t),n=1-e,s=t.a[e],a=t.tl/2,[r,o]=Ki(t,n);return i.nabytek.filter(l=>{const c=xi(l),h=Tn(c,e),u=h+wn(c,e),d=Tn(c,n),f=d+wn(c,n);return Math.min(o,f)-Math.max(r,d)<=1||Math.abs(u-(s-a))>Bl&&Math.abs(h-(s+a))>Bl?!1:!Lu(i,c)})}const Fo=i=>[i.odVysky??0,(i.odVysky??0)+i.vyska];function Vx(i,t,e,n,s){const a=Se(t),r=s===0?a.ux:a.uy,o=Math.min(t.a[s]+r*e.od,t.a[s]+r*(e.od+e.sirka)),l=o+e.sirka;let c=Math.min(t.a[s],t.b[s]),h=Math.max(t.a[s],t.b[s]);const u=(d,f)=>{f<=o+ue?c=Math.max(c,f):d>=l-ue&&(h=Math.min(h,d))};for(const d of t.otvory)if(d!==e){const f=[t.a[s]+r*d.od,t.a[s]+r*(d.od+d.sirka)];u(Math.min(...f),Math.max(...f))}for(const d of i.steny)d!==t&&d!==n&&d.stav!=="bourana"&&Je(d)===s&&(Ln(d.a,t)||Ln(d.b,t))&&u(d.a[s]-d.tl/2,d.a[s]+d.tl/2);return[c,h]}function Iu(i,t){const e=Je(t),n=1-e,s=t.a[e],a=t.tl/2,[r,o]=Ki(t,n);let l=-1/0,c=1/0,h="",u="";const d=(S,M)=>{S<c&&(c=S,u=M)},f=(S,M)=>{S>l&&(l=S,h=M)},v=(S,M,x,z)=>{S>=s+a-ue?d(Math.max(0,S-(s+a)-x),z):M<=s-a+ue?f(Math.min(0,M-(s-a)+x),z):(f(0,z),d(0,z))};for(const S of i.pevne){if(S.typ!=="sachta"&&S.typ!=="stoupacka")continue;const M=Tn(S,e),x=Tn(S,n);Math.min(o,x+wn(S,n))-Math.max(r,x)>1&&v(M,M+wn(S,e),S.typ==="sachta"&&e===1?rd:0,S.typ==="sachta"?"šachta":"stoupačka")}for(const S of i.steny)if(!(S===t||S.stav==="bourana")){if(Je(S)===e){const[M,x]=Ki(S,n),[z,C]=Ki(S,e);Math.min(o,x)-Math.max(r,M)>1&&v(z-S.tl/2,C+S.tl/2,rd,S.typ==="obvod"?"obvodová stěna":`příčka ${S.id}`)}else if(Du(t,S)){const M=Se(S),x=e===0?M.ux:M.uy;for(const z of S.otvory){const C=S.a[e]+x*z.od,k=S.a[e]+x*(z.od+z.sirka),D=Math.min(C,k),_=Math.max(C,k);if(z.typ!=="dvere"||!qi(S)){v(D,_,0,z.nazev);continue}const[y,E]=Vx(i,S,z,t,e),w=`${z.nazev} (dál je nejde odsunout)`;D>=s+a-ue?v(E-z.sirka,E,0,w):_<=s-a+ue?v(y,y+z.sirka,0,w):v(D,_,0,w)}}}const g=new Set(zu(i,t)),m=new Set(ss(i,i.nabytek)),p=[...m].filter(S=>!S.volitelne&&!g.has(S));for(const S of p){const M=xi(S),x=Tn(M,e),z=x+wn(M,e),C=Tn(M,n);Math.min(o,C+wn(M,n))-Math.max(r,C)>1&&(x>=s+a-ue||z<=s-a+ue)&&v(x,z,Lu(i,M)?0:Fx,S.nazev)}for(const S of g){if(!m.has(S)||S.volitelne)continue;const M=xi(S),x=Tn(M,e),z=x+wn(M,e),C=Tn(M,n),k=C+wn(M,n),[D,_]=Fo(S),y=(E,w,R,I)=>{const G=Tn(E,n);if(Math.min(k,G+wn(E,n))-Math.max(C,G)<=.5||Math.min(_,R)-Math.max(D,w)<=0)return;const U=Tn(E,e),Z=U+wn(E,e),B=`${S.nazev} narazí na: ${I}`;U>=z-ue?d(Math.max(0,U-z),B):Z<=x+ue&&f(Math.min(0,Z-x),B)};for(const E of p){const[w,R]=Fo(E);y(xi(E),w,R,E.nazev)}for(const E of i.pevne)if(E.typ==="sachta"||E.typ==="stoupacka"||E.typ==="radiator"){const[w,R]=Fo(E);y(E,w,R,E.nazev)}for(const E of i.steny)E!==t&&E.stav!=="bourana"&&!Ln(E.a,t)&&!Ln(E.b,t)&&y(Bx(E),0,i.obrys.strop,E.typ==="obvod"?"obvodová stěna":`příčka ${E.id}`)}return{min:et(l),max:et(c),duvodMin:h,duvodMax:u}}function Hx(i,t,e,n,s,a,r,o){const l=f=>{var v;return((v=t.poly.find(g=>Math.abs(g[0]-f)<ue&&Math.abs(g[1]-s)<1))==null?void 0:v[1])??s},c=f=>et(_a(i,f)),h=l(e),u=l(n),d=[[a,o],[r,o]];return r>n+ue?d.push([r,c(r)],[n,c(n)],[n,u]):d.push([r,u]),a<e-ue?d.push([e,h],[e,c(e)],[a,c(a)]):d.push([a,h]),d}function Nu(i,t,e){const n=i.steny.find(_=>_.id===t);if(!n||!qi(n))return 0;const s=Iu(i,n);if(e=et(Math.max(s.min,Math.min(s.max,e))),!e)return 0;const a=Je(n),r=1-a,o=n.a[a],l=n.tl/2,[c,h]=Ki(n,r),u=hd(a),d=_=>{const y=[_[0],_[1]];return y[a]=et(_[a]+e),a===0&&cd(i,_)&&(y[1]=et(_a(i,y[0]))),y},f=zu(i,n),v=i.elektro.filter(_=>_.typ!=="svetlo"&&ld([_.x,_.y],n)),g=od.steny.find(_=>_.id===n.id),[m,p]=g?Ki(g,r):[c,h],S=(_,y,E)=>{var R;const w=(R=od.vedeni.find(I=>I.id===_))==null?void 0:R.body[y];return w&&g?Math.abs(w[a]-g.a[a])<=l+.6&&w[r]>=m-1&&w[r]<=p+1:Math.abs(E[a]-o)<=l+.6&&E[r]>=c-1&&E[r]<=h+1};for(const _ of i.steny)if(!(_===n||!qi(_))){if(Ln(_.a,n)){const y=Math.sign(_.b[a]-_.a[a]);_.a=d(_.a);for(const E of _.otvory)E.od=et(E.od-e*y)}Ln(_.b,n)&&(_.b=d(_.b))}const M=i.pevne.find(_=>_.typ==="sachta"),x=M&&i.mistnosti.find(_=>_.poly.some(y=>Math.abs(y[1]-M.y)<1&&y[0]>=M.x-ue&&y[0]<=M.x+M.w+ue));for(const _ of i.mistnosti)if(_===x&&M){const y=_.poly.map(I=>I[0]);let E=Math.min(...y),w=Math.max(...y),R=Math.min(..._.poly.map(I=>I[1]));a===0&&Math.abs(E-(o+l))<ue?E=et(E+e):a===0&&Math.abs(w-(o-l))<ue?w=et(w+e):a===1&&Math.abs(R-(o+l))<ue&&(R=et(R+e)),_.poly=Hx(i,_,M.x,M.x+M.w,M.y,E,w,R)}else _.poly=_.poly.map(y=>(Math.abs(y[a]-(o-l))<ue||Math.abs(y[a]-(o+l))<ue)&&y[r]>=c-1&&y[r]<=h+1?d(y):y);for(const _ of i.vedeni)_.body=_.body.map((y,E)=>S(_.id,E,y)?d(y):y);n.a=d(n.a),n.b=d(n.b);for(const _ of f)_[u]=et(_[u]+e);for(const _ of v)_[u]=et(_[u]+e);const z=new Set(v),C=e>0?o+l:o-l,k=C+e,D=(_,y)=>{const E=a===0&&cd(i,[_.x,_.y]);_[u]=et(y),E&&(_.y=et(_a(i,_.x)))};for(const _ of i.steny){if(_===n||_.stav==="bourana"||Je(_)===a||!Du(n,_))continue;const y=Se(_),E=a===0?y.ux:y.uy,w=i.elektro.filter(R=>R.typ!=="svetlo"&&!z.has(R)&&ld([R.x,R.y],_));if(qi(_))for(const R of _.otvory){if(R.typ!=="dvere")continue;const I=_.a[a]+E*R.od,G=_.a[a]+E*(R.od+R.sirka),U=Math.min(I,G),Z=Math.max(I,G),B=e>0?U>=C-ue&&U<k?k-U:0:Z<=C+ue&&Z>k?k-Z:0;if(B){R.od=et(R.od+B*E);for(const tt of w)tt[u]>U+B&&tt[u]<Z+B&&D(tt,e>0?Z+B:U+B)}}for(const R of w){const I=R[u],G=e>0?I>=C-ue&&I<k:I<=C+ue&&I>k,U=R[hd(r)];G&&U>=c-1&&U<=h+1&&D(R,k)}}return e}const dd=(i,t)=>{const e=Se(i),n=1-Je(i);return i.a[n]+(n===0?e.ux:e.uy)*t.od};function Uu(i){const t=[],e=Hs();for(const n of i.steny){const s=e.steny.find(a=>a.id===n.id);if(!(!s||!qi(n)))for(const a of n.otvory){const r=s.otvory.find(l=>l.id===a.id);if(!r||a.typ!=="dvere")continue;const o=et(dd(n,a)-dd(s,r));Math.abs(o)>=.1&&t.push({id:a.id,nazev:a.nazev,o})}}return t}function Ou(i,t){const e=Hs(),n=i.steny.find(o=>o.id===t),s=e.steny.find(o=>o.id===t);if(!n)return;const a=Je(n);s&&Math.abs(s.a[a]-n.a[a])<ue?s.odhad===void 0?delete n.odhad:n.odhad=s.odhad:n.odhad!==!0&&(n.odhad=[...new Set([...Array.isArray(n.odhad)?n.odhad:[],"a","b"])]);const r=new Set(Uu(i).map(o=>o.id));for(const o of i.steny)for(const l of o.otvory){if(l.typ!=="dvere"||l.odhad===!0||!qi(o))continue;const c=(Array.isArray(l.odhad)?l.odhad:[]).filter(h=>h!=="od");l.odhad=r.has(l.id)?[...c,"od"]:c}}function Gx(i){const t=Je(i),[e,n]=Ki(i,1-t),s=i.a[t]-i.tl/2;return t===0?{x:s,y:e,w:i.tl,h:n-e}:{x:e,y:s,w:n-e,h:i.tl}}const An=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),Vi=i=>i.map(([t,e])=>`${et(t)},${et(e)}`).join(" "),mi=(i,t=0)=>i.toFixed(t).replace(".",","),Wx=`
text{font-family:Segoe UI,Arial,sans-serif;fill:#222;pointer-events:none}
.room{fill:#fbfaf7}.room.mokra{fill:#eef5fa}
.w-obvod{fill:#555;stroke:#222;stroke-width:1}
.w-nova{fill:#e8a33d;stroke:#7a4b00;stroke-width:1}
.w-stavajici{fill:#999;stroke:#222;stroke-width:1}
.w-bourana{fill:none;stroke:#c00;stroke-width:1.5;stroke-dasharray:6 4}
.win{fill:#fff;stroke:#222;stroke-width:1}.winl{stroke:#4a90c2;stroke-width:2}
.door{stroke:#222;stroke-width:1.6;fill:none}.arc{stroke:#555;stroke-width:.8;fill:none;stroke-dasharray:5 3}
.lodzie{fill:#f1f1f1;stroke:#888;stroke-width:1}
.sachta{fill:#d5d5d5;stroke:#222;stroke-width:1.2}.stoup{fill:#f3e9a6;stroke:#222;stroke-width:1}
.rad{fill:#fff;stroke:#444;stroke-width:1}
.nab{fill:#fff;stroke:#333;stroke-width:1;cursor:move;fill-opacity:.9}
.nab.t-linka{fill:#f3efe6}.nab.t-postel{fill:#eef2f6}.nab.t-skrin{fill:#f3efe6}.nab.t-sprcha,.nab.t-vana,.nab.t-wc,.nab.t-umyvadlo{fill:#dcebf6}
.nab.vol{stroke-dasharray:6 3;fill-opacity:.4}.nab.zav{stroke-dasharray:2 2}
.nab.sel,.el.sel circle,.el.sel rect{stroke:#0b5ed7;stroke-width:3}
.nab.bad{stroke:#d00;stroke-width:2.5;fill:#ffe3e3}
.mod{stroke:#777;stroke-width:.6}.zada{fill:#8f9aa8;fill-opacity:.55;stroke:#333;stroke-width:.6;cursor:move}
.nl{font-size:8.5px;fill:#333}.rn{font-size:14px;font-weight:700}.ra{font-size:11px}
.el{cursor:move}.el text{font-size:8px;font-weight:700;fill:#fff;text-anchor:middle}
.el line{stroke-width:1.5}
.voda{stroke:#1c7ed6;stroke-width:2.5;fill:none}.odpad{stroke:#8d5524;stroke-width:3;fill:none;stroke-dasharray:8 4}
.ved{cursor:move}.ved .hit{stroke:transparent;stroke-width:8;fill:none}.ved.sel .voda,.ved.sel .odpad{stroke-width:4.5}
.vb{fill:#fff;stroke:#0b5ed7;stroke-width:2;cursor:grab}.vm{fill:#0b5ed7;fill-opacity:.3;stroke:#0b5ed7;stroke-width:1;cursor:copy}
.dim{stroke:#444;stroke-width:.7}.dt{font-size:10px;text-anchor:middle;fill:#444}
.iss{stroke:#d00;stroke-width:2.5}.isst{font-size:12px;font-weight:700;fill:#d00;text-anchor:middle;paint-order:stroke;stroke:#fff;stroke-width:3px}
.edrot{cursor:grab}.edrot circle{fill:#0b5ed7;stroke:#fff;stroke-width:1.5}.edrot line{stroke:#0b5ed7;stroke-width:1.2;pointer-events:none}.edrot text{fill:#fff;font-size:13px;font-weight:700;text-anchor:middle}
.edl{stroke:#0b5ed7;stroke-width:1.2;stroke-dasharray:4 2;pointer-events:none}.edt{font-size:11px;font-weight:700;fill:#0b5ed7;text-anchor:middle;paint-order:stroke;stroke:#fff;stroke-width:3px}
.lbl{font-size:13px;font-weight:700;letter-spacing:1px;fill:#666;text-anchor:middle}
.prx{cursor:ew-resize}.pry{cursor:ns-resize}.pr .door,.pr .arc{pointer-events:none}.pr:hover polygon{fill:#f2bd6b}.pr.sel polygon{stroke:#0b5ed7;stroke-width:3}
.dv{fill:rgba(0,0,0,0);cursor:grab}.dv.pevny{cursor:pointer}.dv:hover{fill:rgba(11,94,215,.12)}.dv.sel{fill:rgba(11,94,215,.18);stroke:#0b5ed7;stroke-width:2;stroke-dasharray:4 3}
`;function ud(i){const t=Se(i);let e="";const n=i.typ==="obvod"?"w-obvod":`w-${i.stav}`;for(const[s,a]of ga(i))e+=`<polygon class="${n}" points="${Vi($o(i,s,a))}"/>`;if(i.stav==="bourana")return e;for(const s of i.otvory){const a=$o(i,s.od,s.od+s.sirka);if(s.typ==="okno"||s.typ==="fr-okno"){const r=[(a[0][0]+a[3][0])/2,(a[0][1]+a[3][1])/2],o=[(a[1][0]+a[2][0])/2,(a[1][1]+a[2][1])/2];e+=`<polygon class="win" points="${Vi(a)}"/><line class="winl" x1="${r[0]}" y1="${r[1]}" x2="${o[0]}" y2="${o[1]}"/>`}if(s.pant&&s.strana){const r=s.pant==="a"?s.od:s.od+s.sirka,o=s.pant==="a"?1:-1,l=s.strana*i.tl/2,c=i.a[0]+t.ux*r+t.nx*l,h=i.a[1]+t.uy*r+t.ny*l,u=c+t.nx*s.strana*s.sirka,d=h+t.ny*s.strana*s.sirka,f=c+t.ux*o*s.sirka,v=h+t.uy*o*s.sirka,g=(u-c)*(v-h)-(d-h)*(f-c);e+=`<line class="door" x1="${et(c)}" y1="${et(h)}" x2="${et(u)}" y2="${et(d)}"/><path class="arc" d="M${et(u)},${et(d)} A${s.sirka},${s.sirka} 0 0 ${g>0?1:0} ${et(f)},${et(v)}"/>`}}return e}function br(i,t,e,n){const s=t[0]-i[0],a=t[1]-i[1],r=Math.hypot(s,a);if(r<1)return"";const o=-a/r,l=s/r,c=[i[0]+o*e,i[1]+l*e],h=[t[0]+o*e,t[1]+l*e],u=(c[0]+h[0])/2+o*5*Math.sign(e),d=(c[1]+h[1])/2+l*5*Math.sign(e),f=Math.abs(a)>Math.abs(s)?` transform="rotate(-90 ${et(u)} ${et(d)})"`:"",v=g=>`<line class="dim" x1="${et(g[0]-o*5)}" y1="${et(g[1]-l*5)}" x2="${et(g[0]+o*5)}" y2="${et(g[1]+l*5)}"/>`;return`<line class="dim" x1="${et(c[0])}" y1="${et(c[1])}" x2="${et(h[0])}" y2="${et(h[1])}"/>${v(c)}${v(h)}<text class="dt" x="${et(u)}" y="${et(d+3.5)}"${f}>${n??mi(r)}</text>`}function Bo(i,t){const e=Se(i);let n="";const s=new Set([0,e.len]);for(const o of i.otvory)s.add(o.od),s.add(o.od+o.sirka);const a=[...s].sort((o,l)=>o-l),r=o=>[i.a[0]+e.ux*o,i.a[1]+e.uy*o];for(let o=0;o<a.length-1;o++)n+=br(r(a[o]),r(a[o+1]),t);return n}function $x(i,t,e,n){var l;const s=((l=e.sel)==null?void 0:l.k)==="n"&&e.sel.id===t.id,a=`nab t-${t.typ}${t.volitelne?" vol":""}${t.odVysky?" zav":""}${s?" sel":""}${n.has(t.id)?" bad":""}`,r=t.natoceni?` transform="rotate(${t.natoceni} ${t.x+t.w/2} ${t.y+t.h/2})"`:"";let o=`<g data-k="n" data-id="${t.id}"${r}><title>${An(t.nazev)} · ${mi(t.w)} × ${mi(t.h)}, v. ${t.vyska}${t.odVysky?` · zavěšeno ${t.odVysky}–${t.odVysky+t.vyska} cm nad podlahou`:""}</title>`;if(t.typ==="sprcha"){const c=Math.min(t.w,t.h),h=bx(Ai(i,t)),u=ku(i,t),d=h[0]==="x"?h:u,f=h[0]==="y"?h:u,v=[d==="x+"?t.x+t.w:t.x,f==="y+"?t.y+t.h:t.y],g=[v[0]+(d==="x+"?-c:c),v[1]],m=[v[0],v[1]+(f==="y+"?-c:c)],p=(g[0]-v[0])*(m[1]-v[1])-(g[1]-v[1])*(m[0]-v[0])>0?1:0;o+=`<path class="${a}" d="M${et(v[0])},${et(v[1])} L${et(g[0])},${et(g[1])} A${c},${c} 0 0 ${p} ${et(m[0])},${et(m[1])} Z"/>`}else t.typ==="wc"?o+=`<rect class="${a}" x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="${Math.min(t.w,t.h)/2.2}"/>`:o+=`<rect class="${a}" x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="2"/>`;if(t.typ==="pohovka"||t.typ==="kreslo"){const c=Ai(i,t),h=Math.min(24,(c[0]==="y"?t.h:t.w)*.27),[u,d,f,v]=c==="y-"?[t.x,t.y+t.h-h,t.w,h]:c==="y+"?[t.x,t.y,t.w,h]:c==="x-"?[t.x+t.w-h,t.y,h,t.h]:[t.x,t.y,h,t.h];o+=`<rect class="zada" x="${et(u)}" y="${et(d)}" width="${et(f)}" height="${et(v)}"/>`}if(t.moduly){const c=t.predni?t.predni[0]==="x":t.h>=t.w;let h=0;for(const u of t.moduly){const d=An((u.nazev??u.typ).split(" ")[0]),f=u.sirka;o+=c?`<line class="mod" x1="${t.x}" y1="${t.y+h}" x2="${t.x+t.w}" y2="${t.y+h}"/><text class="nl" text-anchor="middle" x="${t.x+t.w/2}" y="${t.y+h+f/2+3}">${d}</text>`:`<line class="mod" x1="${t.x+h}" y1="${t.y}" x2="${t.x+h}" y2="${t.y+t.h}"/><text class="nl" text-anchor="middle" x="${t.x+h+f/2}" y="${t.y+t.h/2+3}">${d}</text>`,h+=f}}else if(t.w*t.h>2500&&t.typ!=="zidle"){const c=t.x+t.w/2,h=t.y+t.h/2,u=t.h>t.w*1.3?` transform="rotate(-90 ${c} ${h})"`:"";o+=`<text class="nl" text-anchor="middle" x="${c}" y="${h+3}"${u}>${An(t.nazev.length>26?t.nazev.slice(0,25)+"…":t.nazev)}</text>`}return o+"</g>"}function Fu(i,t,e=!1){var l,c,h,u;const n=t.vrstvy,s=n.tonovat?t.issues:[],a=new Set(s.flatMap(d=>d.ids));let r=`<style>${Wx}</style>`;r+='<rect x="-400" y="-200" width="2100" height="1100" fill="#fff"/>';const o=i.pevne.find(d=>d.typ==="lodzie");o&&(r+=`<rect class="lodzie" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}"/><text class="lbl" x="${o.x+o.w/2}" y="${o.y+o.h/2}" transform="rotate(-90 ${o.x+o.w/2} ${o.y+o.h/2})">LODŽIE</text>`);for(const d of i.mistnosti)r+=`<polygon class="room${d.mokra?" mokra":""}" points="${Vi(d.poly)}"/>`;for(const d of i.steny)d.stav==="bourana"&&!n.bourane||d.stav==="nova"&&!n.nove||(r+=qi(d)&&!e?`<g class="pr ${Je(d)===0?"prx":"pry"}${((l=t.sel)==null?void 0:l.k)==="p"&&t.sel.id===d.id?" sel":""}" data-k="p" data-id="${d.id}"><title>${d.id}: ${An(d.nazev)} · táhni = posun</title>${ud(d)}</g>`:ud(d));if(!e)for(const d of i.steny){if(d.stav==="bourana"&&!n.bourane||d.stav==="nova"&&!n.nove)continue;const f=Se(d),v=d.tl/2+10;for(const g of d.otvory){if(g.typ!=="dvere"&&g.typ!=="vstup")continue;const m=(S,M)=>[et(d.a[0]+f.ux*S+f.nx*M),et(d.a[1]+f.uy*S+f.ny*M)],p=((c=t.sel)==null?void 0:c.k)==="d"&&t.sel.id===g.id;r+=`<polygon class="dv${g.typ==="vstup"?" pevny":""}${p?" sel":""}" data-k="d" data-id="${g.id}" points="${Vi([m(g.od,-v),m(g.od+g.sirka,-v),m(g.od+g.sirka,v),m(g.od,v)])}"><title>${An(g.nazev)} · klikni = pant a otvírání${g.typ==="vstup"?"":", táhni = posun"}</title></polygon>`}}for(const d of i.pevne){if(d.typ==="lodzie"||(d.typ==="sachta"||d.typ==="stoupacka")&&!n.stoupacky)continue;const f=d.typ==="sachta"?"sachta":d.typ==="stoupacka"?"stoup":"rad";r+=`<rect class="${f}" x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}"><title>${An(d.nazev)}</title></rect>`,d.typ==="sachta"&&(r+=`<line class="dim" x1="${d.x}" y1="${d.y}" x2="${d.x+d.w}" y2="${d.y+d.h}"/><line class="dim" x1="${d.x+d.w}" y1="${d.y}" x2="${d.x}" y2="${d.y+d.h}"/><text class="nl" text-anchor="middle" x="${d.x+d.w/2}" y="${d.y+d.h/2+3}" style="font-weight:700">ŠACHTA</text>`)}if(n.nabytek)for(const d of ss(i,i.nabytek))r+=$x(i,d,t,a);if(n.voda)for(const d of i.vedeni){if(e){r+=`<polyline class="${d.typ}" points="${Vi(d.body)}"/>`;continue}const f=((h=t.sel)==null?void 0:h.k)==="v"&&t.sel.id===d.id;r+=`<g class="ved${f?" sel":""}" data-k="v" data-id="${d.id}"><title>${An(d.nazev)} · táhni = posun trasy, dvojklik = nový bod</title><polyline class="hit" points="${Vi(d.body)}"/><polyline class="${d.typ}" points="${Vi(d.body)}"/></g>`,f&&(d.body.forEach(([v,g],m)=>{const p=d.body[m+1];p&&(r+=`<circle class="vm" data-k="vm" data-id="${d.id}" data-i="${m}" cx="${et((v+p[0])/2)}" cy="${et((g+p[1])/2)}" r="4"><title>táhni = nový lomový bod</title></circle>`)}),d.body.forEach(([v,g],m)=>{r+=`<circle class="vb" data-k="vb" data-id="${d.id}" data-i="${m}" cx="${et(v)}" cy="${et(g)}" r="5"><title>bod ${m+1} · táhni = posun, dvojklik = smazat</title></circle>`}))}for(const d of i.mistnosti){const f=d.poly.map(S=>S[0]),v=d.poly.map(S=>S[1]),g=(Math.min(...f)+Math.max(...f))/2,m=(Math.min(...v)+Math.max(...v))/2,p=Math.max(...f)-Math.min(...f)<120;r+=`<text class="rn" text-anchor="middle" x="${g}" y="${m}" style="${p?"font-size:11px":""}">${d.id} ${An(d.nazev.toUpperCase())}</text><text class="ra" text-anchor="middle" x="${g}" y="${m+14}">${mi(Bf(d.poly)/1e4,1)} m² · ${mi(Math.max(...f)-Math.min(...f))} × ${mi(Math.max(...v)-Math.min(...v))}</text>`}if(n.elektro)for(const d of i.elektro){const f=Qn[d.typ]??{zn:"?",barva:"#666",nazev:d.typ},v=((u=t.sel)==null?void 0:u.k)==="e"&&t.sel.id===d.id?" sel":"",g=d.typ==="svetlo"?null:Qi(i,d.x,d.y),m=d.x+(g?g.nx*11:0),p=d.y+(g?g.ny*11:0);r+=`<g class="el${v}" data-k="e" data-id="${d.id}"><title>${An(f.nazev)} · v. ${d.vyska} cm${d.pozn?" · "+An(d.pozn):""}</title>`,g&&(r+=`<line x1="${d.x}" y1="${d.y}" x2="${et(m)}" y2="${et(p)}" stroke="${f.barva}"/>`),r+=d.typ==="rozvadec"?`<rect x="${et(m-12)}" y="${et(p-7)}" width="24" height="14" fill="${f.barva}" stroke="#fff"/>`:`<circle cx="${et(m)}" cy="${et(p)}" r="${d.typ==="svetlo"?10:8}" fill="${f.barva}" stroke="#fff" stroke-width="1"/>`,r+=`<text x="${et(m)}" y="${et(p+3)}">${f.zn}</text>`,e&&(r+=`<text x="${et(m)}" y="${et(p+18)}" style="fill:#000;font-size:8px">${d.id}·${d.vyska}</text>`),r+="</g>"}if(n.koty){const d=m=>i.steny.find(p=>p.id===m),f=d("S-park"),v=d("S-ulice"),g=d("S-vstup");f&&(r+=Bo(f,190)+br(f.a,f.b,215)),v&&(r+=Bo(v,-45)+br(v.a,v.b,-70)),g&&(r+=Bo({...g,a:[0,g.a[1]],b:[i.obrys.delka,g.b[1]],otvory:g.otvory.map(m=>({...m,od:m.od+g.a[0]}))},-40)),r+=br([0,i.obrys.sirkaPark+25],[i.obrys.delka,i.obrys.sirkaUlice+25],40,mi(i.obrys.delka)),r+='<text class="lbl" x="-290" y="290" transform="rotate(-90 -290 290)">PARK</text><text class="lbl" x="1385" y="290" transform="rotate(-90 1385 290)">ULICE</text><text class="lbl" x="742" y="-75" style="font-size:10px">▼ VSTUP</text>'}for(const d of s){const f=(d.a[0]+d.b[0])/2,v=(d.a[1]+d.b[1])/2;r+=`<line class="iss" x1="${et(d.a[0])}" y1="${et(d.a[1])}" x2="${et(d.b[0])}" y2="${et(d.b[1])}"/><text class="isst" x="${et(f)}" y="${et(v-5)}">${mi(d.hodnota)} &lt; ${d.limit}</text>`}return r}function fd(i,t=!1){const e=[];for(const n of i.steny){if(n.stav==="bourana")continue;const s=[...ga(n),...t?n.otvory.filter(a=>a.typ==="dvere").map(a=>[a.od,a.od+a.sirka]):[]];for(const[a,r]of s){const o=$o(n,a,r),l=o.map(h=>h[0]),c=o.map(h=>h[1]);e.push({id:n.id,nazev:n.nazev,x:Math.min(...l),y:Math.min(...c),w:Math.max(...l)-Math.min(...l),h:Math.max(...c)-Math.min(...c),nab:!1})}}for(const n of i.pevne)(n.typ==="sachta"||n.typ==="stoupacka")&&e.push({...n,nab:!1});for(const n of ss(i,i.nabytek))n.volitelne||e.push({id:n.id,nazev:n.nazev,...xi(n),nab:!0});return e}function cr(i,t,e,n){const s=t[0]==="x",a=t[1]==="+",r=s?a?i.x+i.w:i.x:a?i.y+i.h:i.y,[o,l]=s?[i.y,i.y+i.h]:[i.x,i.x+i.w];let c=null;for(const h of e){if(h.id===i.id)continue;const[u,d]=s?[h.y,h.y+h.h]:[h.x,h.x+h.w],f=Math.max(o,u),v=Math.min(l,d);if(v-f<n)continue;const g=s?a?h.x:h.x+h.w:a?h.y:h.y+h.h,m=a?g-r:r-g;if(!(m<-1)&&(!c||m<c.g)){const p=(f+v)/2;c={g:Math.max(0,m),p:h,a:s?[r,p]:[p,r],b:s?[g,p]:[p,g]}}}return c}function Xx(i){const t=i.kontroly,e=fd(i),n=[],s=r=>{const o=new Set(i.nabytek.filter(l=>r.includes(l.typ)).map(l=>l.id));return e.filter(l=>!o.has(l.id))},a=(r,o,l,c,h)=>n.push({druh:r,a:l.a,b:l.b,hodnota:et(l.g),limit:c,ids:l.p.nab?[o.id,l.p.id]:[o.id],text:`${h}: ${String(et(l.g)).replace(".",",")} cm k „${l.p.nazev}“ (min. ${c})`});for(const r of ss(i,i.nabytek)){const o={...r,...xi(r)};if(!o.volitelne){if(o.typ==="wc"&&o.predni){const l=cr(o,o.predni,fd(i,!0),5);l&&l.g<t.wcPredMisou&&a("wc",o,l,t.wcPredMisou,"WC – volno před mísou")}if(o.typ==="linka"&&o.predni){const l=cr(o,o.predni,s(["zidle"]),30);l&&l.g<t.predLinkou&&a("linka",o,l,t.predLinkou,"Kuchyň – prostor před linkou")}if(o.typ==="skrin"&&o.vyska>=150&&!o.odVysky){const l=t.predSkrini??50,c=cr(o,Ai(i,r),s(["zidle"]),20);c&&c.g<l&&a("skrin",o,c,l,`${o.nazev} – volno před dvířky`)}if(o.typ==="postel")for(const l of["x-","x+","y-","y+"]){const c=cr(o,l,s(["nocni-stolek","zidle"]),30);c&&c.g>5&&c.g<t.pruchodPostel&&a("postel",o,c,t.pruchodPostel,`${o.nazev} – průchod`)}}}return n.filter((r,o)=>!n.slice(0,o).some(l=>l.druh===r.druh&&Math.abs(l.hodnota-r.hodnota)<.2&&l.ids.slice().sort().join()===r.ids.slice().sort().join()))}const ya=[-330,-120,1760,830],Bu=["ID","místnost","typ","výška od podlahy (cm)","stěna","x (cm od parku)","y (cm od vstupní stěny)","poznámka","stav"];function Vu(i){return i.elektro.map(t=>{var s;const{mistnost:e,snap:n}=Ad(i,t);return[t.id,e?`${e.id} ${e.nazev}`:"—",((s=Qn[t.typ])==null?void 0:s.nazev)??t.typ,String(t.vyska),n?n.stena.nazev:"strop",String(et(t.x)).replace(".",","),String(et(t.y)).replace(".",","),t.pozn??"",t.odhad?"návrh – neověřeno":"umístěno ručně"]}).sort((t,e)=>t[1].localeCompare(e[1],"cs")||t[2].localeCompare(e[2],"cs"))}function jx(i){const t=e=>`"${e.replace(/"/g,'""')}"`;return"\uFEFF"+[Bu,...Vu(i)].map(e=>e.map(t).join(";")).join(`\r
`)}function Hu(i,t){const e={vrstvy:{...t.vrstvy,elektro:!0,voda:!1,koty:!0},sel:null,issues:[]};return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ya.join(" ")}" width="${ya[2]*1.6}" height="${ya[3]*1.6}">${Fu(i,e,!0)}</svg>`}function Yx(i,t){return new Promise((e,n)=>{const s=new Image,a=URL.createObjectURL(new Blob([Hu(i,t)],{type:"image/svg+xml"}));s.onload=()=>{const r=document.createElement("canvas");r.width=ya[2]*1.6,r.height=ya[3]*1.6,r.getContext("2d").drawImage(s,0,0,r.width,r.height),URL.revokeObjectURL(a),r.toBlob(o=>o?e(o):n(new Error("PNG se nepodařilo vytvořit")),"image/png")},s.onerror=()=>n(new Error("SVG se nepodařilo vykreslit")),s.src=a})}function qx(i,t){const e=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;"),n=Object.values(Qn).map(a=>`<span><i style="background:${a.barva}">${a.zn}</i> ${a.nazev}</span>`).join(" "),s=Object.entries(Qn).map(([a,r])=>`${r.nazev}: ${i.elektro.filter(o=>o.typ===a).length}`).join(" · ");return`<!doctype html><html lang="cs"><meta charset="utf-8"><title>S2258 – plán elektro</title>
<style>body{font:12px Segoe UI,Arial,sans-serif;margin:16px}h1{font-size:18px;margin:0 0 4px}svg{width:100%;height:auto;border:1px solid #999}
table{border-collapse:collapse;width:100%;margin-top:10px}th,td{border:1px solid #999;padding:3px 6px;text-align:left}th{background:#eee}
.leg span{margin-right:14px}.leg i{display:inline-block;min-width:18px;text-align:center;color:#fff;font-style:normal;font-weight:700;border-radius:9px;padding:0 3px}
.warn{background:#fff3bf;padding:6px 10px;margin:8px 0}@media print{@page{size:A4 landscape;margin:8mm}table{page-break-before:always}}</style>
<h1>S2258 – plán elektro (pracovní podklad)</h1>
<div>Vygenerováno ${new Date().toLocaleString("cs-CZ")} · rozměry v cm · u značky je ID a výška od podlahy · ${s}</div>
<div class="warn"><b>Není to projekt elektro.</b> Polohy a výšky jsou návrh investora k diskusi; rozměry bytu vychází z neúplného zaměření. Okruhy, jištění a konečné umístění určuje elektrikář.</div>
<div class="leg">${n}</div>
${Hu(i,t).replace(/ width="[\d.]+" height="[\d.]+"/,"")}
<table><tr>${Bu.map(a=>`<th>${a}</th>`).join("")}</tr>${Vu(i).map(a=>`<tr>${a.map(r=>`<td>${e(r)}</td>`).join("")}</tr>`).join("")}</table></html>`}const Vl=["y-","x+","y+","x-"],qr=(i,t)=>(Vl.indexOf(Ai(i,t))*90+(t.natoceni??0)+360)%360;function Gu(i,t,e){const n=Vl.indexOf(Ai(i,t)),s=(Math.round(e/15)*15%360+360)%360,a=Math.ceil((s-45)/90),r=s-a*90,o=(a%4+4)%4;if((o-n)%2){const l=t.x+t.w/2,c=t.y+t.h/2;[t.w,t.h]=[t.h,t.w],t.x=et(l-t.w/2),t.y=et(c-t.h/2)}t.predni=Vl[o],r?t.natoceni=r:delete t.natoceni}function Kx(i,t){const e=qr(i,t)*Math.PI/180,n=t.x+t.w/2,s=t.y+t.h/2,a=(Ai(i,t)[0]==="y"?t.h:t.w)/2,r=u=>[et(n+Math.sin(e)*u),et(s-Math.cos(e)*u)],[o,l]=r(a),[c,h]=r(a+26);return`<g class="edrot" data-k="rot"><title>Táhni = otáčení po 15°</title><line x1="${o}" y1="${l}" x2="${c}" y2="${h}"/><circle cx="${c}" cy="${h}" r="10"/><text x="${c}" y="${et(h+4)}">↻</text></g>`}function Hl(i){const t=[],e=(n,s,a,r)=>{const[o,l]=n==="x"?[0,1]:[1,0],c=a[l]-s[l];if(Math.abs(c)<1e-6)return;const h=(a[o]-s[o])/c;t.push({osa:n,p0:Math.min(s[l],a[l]),p1:Math.max(s[l],a[l]),at:u=>s[o]+(u-s[l])*h,strana:r})};for(const n of i.steny){if(n.stav==="bourana")continue;const s=Se(n),a=Math.abs(s.uy)>Math.abs(s.ux)?"x":"y",r=[...ga(n),...n.otvory.filter(o=>o.typ==="okno"||o.typ==="fr-okno").map(o=>[o.od,o.od+o.sirka])];for(const[o,l]of r)for(const c of[-1,1]){const h=c*n.tl/2,u=d=>[n.a[0]+s.ux*d+s.nx*h,n.a[1]+s.uy*d+s.ny*h];e(a,u(o),u(l),(a==="x"?s.nx:s.ny)*c>0?1:-1)}}for(const n of i.pevne){if(n.typ!=="sachta"&&n.typ!=="stoupacka")continue;const s=n.x+n.w,a=n.y+n.h;e("x",[n.x,n.y],[n.x,a],-1),e("x",[s,n.y],[s,a],1),e("y",[n.x,n.y],[s,n.y],-1),e("y",[n.x,a],[s,a],1)}return t}function Zx(i,t,e,n=0){let s=!1;for(const a of["x","y"]){const r=xi(t),[o,l,c,h]=a==="x"?[r.x,r.w,r.y,r.y+r.h]:[r.y,r.h,r.x,r.x+r.w];let u=e,d=null;for(const f of i){if(f.osa!==a)continue;const v=Math.max(c,f.p0),g=Math.min(h,f.p1);if(g-v<1)continue;const m=f.strana>0?Math.max(f.at(v),f.at(g))+n:Math.min(f.at(v),f.at(g))-l-n,p=Math.abs(m-o);p<=u&&(u=p,d=m)}d!==null&&(t[a]=et(t[a]+d-o),s=!0)}return s}function pd(i,t){const e=xi(t);let n="";for(const[s,a]of[["x",-1],["x",1],["y",-1],["y",1]]){const[r,o]=s==="x"?[e.y,e.y+e.h]:[e.x,e.x+e.w],l=s==="x"?a<0?e.x:e.x+e.w:a<0?e.y:e.y+e.h;let c=1/0,h=0,u=0;for(const m of i){if(m.osa!==s||m.strana!==-a)continue;const p=Math.max(r,m.p0),S=Math.min(o,m.p1);if(S-p<1)continue;const M=(p+S)/2,x=m.at(M),z=a<0?l-x:x-l;z>=-.5&&z<c&&(c=z,h=M,u=x)}if(!isFinite(c)||c<.5)continue;const[d,f,v,g]=s==="x"?[l,h,u,h]:[h,l,h,u];n+=`<line class="edl" x1="${et(d)}" y1="${et(f)}" x2="${et(v)}" y2="${et(g)}"/><text class="edt" x="${et((d+v)/2)}" y="${et((f+g)/2-3)}">${String(et(c)).replace(".",",")}</text>`}return n}const md={type:"change"},_c={type:"start"},Wu={type:"end"},hr=new wa,vd=new ui,Jx=Math.cos(70*Op.DEG2RAD),we=new L,Ye=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vo=1e-6;class Qx extends Su{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ps.ROTATE,MIDDLE:Ps.DOLLY,RIGHT:Ps.PAN},this.touches={ONE:Cs.ROTATE,TWO:Cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new wi,this._lastTargetPosition=new L,this._quat=new wi().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nd,this._sphericalDelta=new nd,this._scale=1,this._panOffset=new L,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new L,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e1.bind(this),this._onPointerDown=t1.bind(this),this._onPointerUp=n1.bind(this),this._onContextMenu=c1.bind(this),this._onMouseWheel=a1.bind(this),this._onKeyDown=r1.bind(this),this._onTouchStart=o1.bind(this),this._onTouchMove=l1.bind(this),this._onMouseDown=i1.bind(this),this._onMouseMove=s1.bind(this),this._interceptControlDown=h1.bind(this),this._interceptControlUp=d1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(md),this.update(),this.state=le.NONE}update(t=null){const e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=we.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(hr.origin.copy(this.object.position),hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hr.direction))<Jx?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),hr.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Vo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vo||this._lastTargetPosition.distanceToSquared(this.target)>Vo?(this.dispatchEvent(md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;we.copy(s).sub(this.target);let a=we.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function t1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function e1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function n1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function i1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case Ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case Ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(_c)}function s1(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function a1(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(_c),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wu))}function r1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function o1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case Cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case Cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(_c)}function l1(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function c1(i){this.enabled!==!1&&i.preventDefault()}function h1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function d1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ts=new Sn(0,0,0,"YXZ"),ws=new L,u1={type:"change"},f1={type:"lock"},p1={type:"unlock"},yd=Math.PI/2;class m1 extends Su{constructor(t,e=null){super(t,e),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=v1.bind(this),this._onPointerlockChange=y1.bind(this),this._onPointerlockError=g1.bind(this),this.domElement!==null&&this.connect()}connect(){this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getObject(){return console.warn("THREE.PointerLockControls: getObject() has been deprecated. Use controls.object instead."),this.object}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(t){if(this.enabled===!1)return;const e=this.object;ws.setFromMatrixColumn(e.matrix,0),ws.crossVectors(e.up,ws),e.position.addScaledVector(ws,t)}moveRight(t){if(this.enabled===!1)return;const e=this.object;ws.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(ws,t)}lock(){this.domElement.requestPointerLock()}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function v1(i){if(this.enabled===!1||this.isLocked===!1)return;const t=i.movementX||i.mozMovementX||i.webkitMovementX||0,e=i.movementY||i.mozMovementY||i.webkitMovementY||0,n=this.object;Ts.setFromQuaternion(n.quaternion),Ts.y-=t*.002*this.pointerSpeed,Ts.x-=e*.002*this.pointerSpeed,Ts.x=Math.max(yd-this.maxPolarAngle,Math.min(yd-this.minPolarAngle,Ts.x)),n.quaternion.setFromEuler(Ts),this.dispatchEvent(u1)}function y1(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(f1),this.isLocked=!0):(this.dispatchEvent(p1),this.isLocked=!1)}function g1(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const Sr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _1=new rc(-1,1,1,-1,0,1);class x1 extends Xe{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}}const M1=new x1;class xc{constructor(t){this._mesh=new $t(M1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class b1 extends Ys{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pi.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new xc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gd extends Ys{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class S1 extends Ys{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class E1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b1(Sr),this.copyPass.material.blending=De,this.clock=new ix}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gd!==void 0&&(r instanceof gd?n=!0:r instanceof S1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class T1 extends Ys{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const dr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Gt},cameraProjectionMatrixInverse:{value:new Gt},cameraWorldMatrix:{value:new Gt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ur={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ho={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function w1(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=A1(t),n=e.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const o=e[r],l=2*Math.PI*o/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[r*4]=(c.x*.5+.5)*255,s[r*4+1]=(c.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const a=new Gr(s,t,t);return a.wrapS=ti,a.wrapT=ti,a.needsUpdate=!0,a}function A1(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),a=t-1;for(let r=1;r<=e;){if(s===-1&&a===t?(a=t-2,s=0):(a===t&&(a=0),s<0&&(s=t-1)),n[s*t+a]!==0){a-=2,s++;continue}else n[s*t+a]=r++;a++,s--}return n}const fr={defines:{SAMPLES:16,SAMPLE_VECTORS:$u(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraProjectionMatrixInverse:{value:new Gt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function $u(i,t,e){const n=C1(i,t,e);let s="vec3[SAMPLES](";for(let a=0;a<i;a++){const r=n[a];s+=`vec3(${r.x}, ${r.y}, ${r.z})${a<i-1?",":")"}`}return s}function C1(i,t,e){const n=[];for(let s=0;s<i;s++){const a=2*Math.PI*t*s/i,r=Math.pow(s/(i-1),e);n.push(new L(Math.cos(a),Math.sin(a),r))}return n}class R1{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,a){return t[0]*e+t[1]*n+t[2]*s+t[3]*a}noise(t,e){let n,s,a;const r=.5*(Math.sqrt(3)-1),o=(t+e)*r,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,v=t-d,g=e-f;let m,p;v>g?(m=1,p=0):(m=0,p=1);const S=v-m+h,M=g-p+h,x=v-1+2*h,z=g-1+2*h,C=l&255,k=c&255,D=this.perm[C+this.perm[k]]%12,_=this.perm[C+m+this.perm[k+p]]%12,y=this.perm[C+1+this.perm[k+1]]%12;let E=.5-v*v-g*g;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[D],v,g));let w=.5-S*S-M*M;w<0?s=0:(w*=w,s=w*w*this.dot(this.grad3[_],S,M));let R=.5-x*x-z*z;return R<0?a=0:(R*=R,a=R*R*this.dot(this.grad3[y],x,z)),70*(n+s+a)}noise3d(t,e,n){let s,a,r,o;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,v=(h+u+d)*f,g=h-v,m=u-v,p=d-v,S=t-g,M=e-m,x=n-p;let z,C,k,D,_,y;S>=M?M>=x?(z=1,C=0,k=0,D=1,_=1,y=0):S>=x?(z=1,C=0,k=0,D=1,_=0,y=1):(z=0,C=0,k=1,D=1,_=0,y=1):M<x?(z=0,C=0,k=1,D=0,_=1,y=1):S<x?(z=0,C=1,k=0,D=0,_=1,y=1):(z=0,C=1,k=0,D=1,_=1,y=0);const E=S-z+f,w=M-C+f,R=x-k+f,I=S-D+2*f,G=M-_+2*f,U=x-y+2*f,Z=S-1+3*f,B=M-1+3*f,tt=x-1+3*f,ct=h&255,ft=u&255,vt=d&255,Nt=this.perm[ct+this.perm[ft+this.perm[vt]]]%12,j=this.perm[ct+z+this.perm[ft+C+this.perm[vt+k]]]%12,W=this.perm[ct+D+this.perm[ft+_+this.perm[vt+y]]]%12,Y=this.perm[ct+1+this.perm[ft+1+this.perm[vt+1]]]%12;let V=.6-S*S-M*M-x*x;V<0?s=0:(V*=V,s=V*V*this.dot3(this.grad3[Nt],S,M,x));let at=.6-E*E-w*w-R*R;at<0?a=0:(at*=at,a=at*at*this.dot3(this.grad3[j],E,w,R));let pt=.6-I*I-G*G-U*U;pt<0?r=0:(pt*=pt,r=pt*pt*this.dot3(this.grad3[W],I,G,U));let mt=.6-Z*Z-B*B-tt*tt;return mt<0?o=0:(mt*=mt,o=mt*mt*this.dot3(this.grad3[Y],Z,B,tt)),32*(s+a+r+o)}noise4d(t,e,n,s){const a=this.grad4,r=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,v;const g=(t+e+n+s)*l,m=Math.floor(t+g),p=Math.floor(e+g),S=Math.floor(n+g),M=Math.floor(s+g),x=(m+p+S+M)*c,z=m-x,C=p-x,k=S-x,D=M-x,_=t-z,y=e-C,E=n-k,w=s-D,R=_>y?32:0,I=_>E?16:0,G=y>E?8:0,U=_>w?4:0,Z=y>w?2:0,B=E>w?1:0,tt=R+I+G+U+Z+B,ct=r[tt][0]>=3?1:0,ft=r[tt][1]>=3?1:0,vt=r[tt][2]>=3?1:0,Nt=r[tt][3]>=3?1:0,j=r[tt][0]>=2?1:0,W=r[tt][1]>=2?1:0,Y=r[tt][2]>=2?1:0,V=r[tt][3]>=2?1:0,at=r[tt][0]>=1?1:0,pt=r[tt][1]>=1?1:0,mt=r[tt][2]>=1?1:0,Ut=r[tt][3]>=1?1:0,K=_-ct+c,nt=y-ft+c,P=E-vt+c,Rt=w-Nt+c,rt=_-j+2*c,xt=y-W+2*c,ht=E-Y+2*c,It=w-V+2*c,bt=_-at+3*c,A=y-pt+3*c,b=E-mt+3*c,H=w-Ut+3*c,J=_-1+4*c,st=y-1+4*c,Q=E-1+4*c,kt=w-1+4*c,yt=m&255,Mt=p&255,Wt=S&255,ot=M&255,At=o[yt+o[Mt+o[Wt+o[ot]]]]%32,Ot=o[yt+ct+o[Mt+ft+o[Wt+vt+o[ot+Nt]]]]%32,Ft=o[yt+j+o[Mt+W+o[Wt+Y+o[ot+V]]]]%32,Ct=o[yt+at+o[Mt+pt+o[Wt+mt+o[ot+Ut]]]]%32,Kt=o[yt+1+o[Mt+1+o[Wt+1+o[ot+1]]]]%32;let Bt=.6-_*_-y*y-E*E-w*w;Bt<0?h=0:(Bt*=Bt,h=Bt*Bt*this.dot4(a[At],_,y,E,w));let Jt=.6-K*K-nt*nt-P*P-Rt*Rt;Jt<0?u=0:(Jt*=Jt,u=Jt*Jt*this.dot4(a[Ot],K,nt,P,Rt));let N=.6-rt*rt-xt*xt-ht*ht-It*It;N<0?d=0:(N*=N,d=N*N*this.dot4(a[Ft],rt,xt,ht,It));let gt=.6-bt*bt-A*A-b*b-H*H;gt<0?f=0:(gt*=gt,f=gt*gt*this.dot4(a[Ct],bt,A,b,H));let q=.6-J*J-st*st-Q*Q-kt*kt;return q<0?v=0:(q*=q,v=q*q*this.dot4(a[Kt],J,st,Q,kt)),27*(h+u+d+f+v)}}class Cn extends Ys{constructor(t,e,n,s,a,r,o){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=w1(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new bn(this.width,this.height,{type:ei}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Oe({defines:Object.assign({},dr.defines),uniforms:pi.clone(dr.uniforms),vertexShader:dr.vertexShader,fragmentShader:dr.fragmentShader,blending:De,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new F_,this.normalMaterial.blending=De,this.pdMaterial=new Oe({defines:Object.assign({},fr.defines),uniforms:pi.clone(fr.uniforms),vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Oe({defines:Object.assign({},ur.defines),uniforms:pi.clone(ur.uniforms),vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,blending:De}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Oe({uniforms:pi.clone(Sr.uniforms),vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:qo,blendDst:ha,blendEquation:vn,blendSrcAlpha:Yo,blendDstAlpha:ha,blendEquationAlpha:vn}),this.blendMaterial=new Oe({uniforms:pi.clone(Ho.uniforms),vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:kd,blendSrc:qo,blendDst:ha,blendEquation:vn,blendSrcAlpha:Yo,blendDstAlpha:ha,blendEquationAlpha:vn}),this.fsQuad=new xc(null),this.originalClearColor=new Vt,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new lc,this.depthTexture.format=ns,this.depthTexture.type=es,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:$e,magFilter:$e,type:ei,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=$u(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Cn.OUTPUT.Off:break;case Cn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Cn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Cn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Cn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Cn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Cn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,a){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(a||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}renderOverride(t,e,n,s,a){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,a=e.clearAlpha||a,s!=null&&(t.setClearColor(s),t.setClearAlpha(a||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){const e=new R1,n=t*t*4,s=new Uint8Array(n);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const l=r,c=o;s[(r*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(r*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(r*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(r*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const a=new Gr(s,t,t,an,In);return a.wrapS=ti,a.wrapT=ti,a.needsUpdate=!0,a}}Cn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const k1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class P1 extends Ys{constructor(){super();const t=k1;this.uniforms=pi.clone(t.uniforms),this.material=new U_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new xc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ld?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Id?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class D1 extends cu{constructor(){super();const t=new Ue;t.deleteAttribute("uv");const e=new Yi({side:We}),n=new Yi,s=new vc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new $t(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new $t(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const o=new $t(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new $t(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new $t(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new $t(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new $t(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new $t(t,As(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new $t(t,As(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const v=new $t(t,As(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const g=new $t(t,As(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new $t(t,As(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new $t(t,As(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function As(i){const t=new Aa;return t.color.setScalar(i),t}const Nr=new Map,Xu=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ji=(i,t)=>"#"+i.clone().multiplyScalar(t).getHexString(),Er=(i,t,e,n,s,a)=>{for(let r=0;r<n;r++){const o=e()*t,l=e()*t,c=20+e()*140,h=i.createRadialGradient(o,l,0,o,l,c),u=e()>.5?255:0;h.addColorStop(0,`rgba(${u},${u},${u},${s*e()})`),h.addColorStop(1,`rgba(${u},${u},${u},0)`),i.fillStyle=h;for(const d of[-t,0,t])for(const f of[-t,0,t])i.setTransform(1,0,0,1,d,f),i.fillRect(o-c,l-c,2*c,2*c)}i.setTransform(1,0,0,1,0,0);for(let r=0;r<a;r++){const o=e()>.5?255:0;i.fillStyle=`rgba(${o},${o},${o},${.03+e()*.06})`,i.fillRect(e()*t,e()*t,1+e()*2,1+e()*2)}},L1={drevo:{cm:[240,180],kresli:(i,t,e,n)=>{const a=t/10,r=t/2;for(let o=0;o<10;o++){const l=o*5%3/3*r+n()*20;for(let c=-1;c<2;c++){const h=c*r+l,u=o*a;i.fillStyle=ji(e,.9+n()*.2),i.fillRect(h,u,r,a);for(let d=0;d<46;d++){const f=u+n()*a,v=n()>.55?255:0;i.strokeStyle=`rgba(${v},${v},${v},${.03+n()*.07})`,i.lineWidth=.5+n()*1.6,i.beginPath(),i.moveTo(h,f),i.bezierCurveTo(h+r*.3,f+(n()-.5)*7,h+r*.7,f+(n()-.5)*7,h+r,f+(n()-.5)*4),i.stroke()}i.fillStyle="rgba(0,0,0,0.38)",i.fillRect(h,u,1.5,a)}i.fillStyle="rgba(0,0,0,0.38)",i.fillRect(0,o*a,t,1.5)}}},beton:{cm:[200,200],kresli:(i,t,e,n)=>{i.fillStyle=ji(e,1),i.fillRect(0,0,t,t),Er(i,t,n,90,.1,9e3)}},bronz:{cm:[150,150],kresli:(i,t,e,n)=>{i.fillStyle=ji(e,1),i.fillRect(0,0,t,t),Er(i,t,n,160,.16,26e3)}},omitka:{cm:[150,150],kresli:(i,t,e,n)=>{i.fillStyle=ji(e,1),i.fillRect(0,0,t,t),Er(i,t,n,30,.03,16e3)}},dlazba:{cm:[120,120],kresli:(i,t,e,n)=>_d(i,t,e,n,2,2)},obklad:{cm:[120,120],kresli:(i,t,e,n)=>_d(i,t,e,n,2,4)}};function _d(i,t,e,n,s,a){i.fillStyle=ji(e,1),i.fillRect(0,0,t,t),Er(i,t,n,40,.05,5e3);const r=t/s,o=t/a;for(let l=0;l<s;l++)for(let c=0;c<a;c++){const h=n()>.5?255:0;i.fillStyle=`rgba(${h},${h},${h},${n()*.05})`,i.fillRect(l*r,c*o,r,o)}i.fillStyle=ji(e,.62);for(let l=0;l<s;l++)i.fillRect(l*r-1.5,0,3,t);for(let l=0;l<a;l++)i.fillRect(0,l*o-1.5,t,3);i.fillRect(t-1.5,0,1.5,t),i.fillRect(0,t-1.5,t,1.5)}function z1(i,t,e,n,s,a=0,r=8){if(typeof document>"u")return null;const[o,l]=t,c=["obk",i,o,l,e,n].join("|");let h=Nr.get(c);if(!h){const g=Math.max(64,Math.round(1024*(4*l)/(2*o))),m=document.createElement("canvas");m.width=1024,m.height=g;const p=m.getContext("2d"),S=new Vt(i),M=Xu(o*131+l*17),x=1024/2,z=g/4,C=Math.max(1,e/o*x),k=Math.max(1,e/l*z);p.fillStyle=n,p.fillRect(0,0,1024,g);for(let _=0;_<2;_++)for(let y=0;y<4;y++){const E=_*x+C/2,w=y*z+k/2,R=x-C,I=z-k;p.fillStyle=ji(S,.975+M()*.04),p.fillRect(E,w,R,I);const G=p.createLinearGradient(0,w,0,w+I);G.addColorStop(0,"rgba(255,255,255,0.10)"),G.addColorStop(.15,"rgba(255,255,255,0)"),G.addColorStop(.9,"rgba(0,0,0,0)"),G.addColorStop(1,"rgba(0,0,0,0.07)"),p.fillStyle=G,p.fillRect(E,w,R,I);for(let U=0;U<500;U++){const Z=M()>.5?255:0;p.fillStyle=`rgba(${Z},${Z},${Z},${.012+M()*.02})`,p.fillRect(E+M()*R,w+M()*I,2+M()*14,1+M()*2)}}const D=new fu(m);D.colorSpace=He,D.wrapS=D.wrapT=ti,D.anisotropy=r,h={t:D,cm:[2*o,4*l]},Nr.set(c,h)}const u=h.t.clone();return u.repeat.set(s[0]/h.cm[0],s[1]/h.cm[1]),u.offset.set(a/h.cm[0],0),u.needsUpdate=!0,u}function xd(i,t,e=[1,1],n=8){const s=i?L1[i]:void 0;if(!s||typeof document>"u")return null;const a=i+t;let r=Nr.get(a);if(!r){const c=document.createElement("canvas");c.width=c.height=1024,s.kresli(c.getContext("2d"),1024,new Vt(t),Xu(a.split("").reduce((u,d)=>u*31+d.charCodeAt(0),7)));const h=new fu(c);h.colorSpace=He,h.wrapS=h.wrapT=ti,h.anisotropy=n,r={t:h,cm:s.cm},Nr.set(a,r)}const o=r.t.clone();return o.repeat.set(e[0]/r.cm[0],e[1]/r.cm[1]),o.needsUpdate=!0,o}const ju=1.65,Md=20;let xe,jn,ye,yi,kn,qe,Ur=null,Vs,Yu,Si="3d",Gl=!1,Ta=!0,Tr=[],Pn,gi;const Wl=new Set;let Zi=null;function I1(i){Vs=i,xe=new Kg({antialias:!0,preserveDrawingBuffer:!0}),xe.shadowMap.enabled=!0,xe.shadowMap.type=Rd,xe.setPixelRatio(Math.min(devicePixelRatio,2)),xe.toneMapping=ql,xe.toneMappingExposure=.78,xe.outputColorSpace=He,i.appendChild(xe.domElement),i.insertAdjacentHTML("beforeend",'<div class="cross" hidden></div><div class="info"></div>'),Yu=i.querySelector(".info"),jn=new cu,jn.background=new Vt(12573166),ye=new Ke(60,1,.05,200);const t=new zl(xe);jn.environment=t.fromScene(new D1,.04).texture,jn.environmentIntensity=.4,t.dispose(),jn.add(new J_(16777215,9078135,.3));for(const[s,a,r]of[[-9,4,2.6],[22,1.5,1]]){const o=new nx(16774368,r);o.position.set(s,7,a),o.target.position.set(6.25,0,2.9),o.castShadow=!0,o.shadow.mapSize.set(s<0?4096:2048,s<0?4096:2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.02,o.shadow.radius=5;const l=o.shadow.camera;l.left=-10,l.right=10,l.top=8,l.bottom=-8,l.near=.5,l.far=45,jn.add(o,o.target)}qe=new Xi,jn.add(qe),Pn=new E1(xe,new bn(4,4,{samples:4,type:ei})),Pn.addPass(new T1(jn,ye)),gi=new Cn(jn,ye,4,4),gi.updateGtaoMaterial({radius:.35,distanceExponent:1.5,thickness:1.2,scale:1.15,samples:16}),gi.enabled=!/[#&]noao/.test(location.hash),Pn.addPass(gi),Pn.addPass(new P1),yi=new Qx(ye,xe.domElement),yi.target.set(6.25,.5,2.9),yi.maxPolarAngle=Math.PI/2-.02,Kr("izo"),kn=new m1(ye,xe.domElement),xe.domElement.addEventListener("click",()=>{Si==="walk"&&!kn.isLocked&&kn.lock()}),kn.addEventListener("lock",$l),kn.addEventListener("unlock",$l),addEventListener("keydown",s=>{s.target.tagName!=="INPUT"&&Wl.add(s.code)}),addEventListener("keyup",s=>Wl.delete(s.code)),new ResizeObserver(qu).observe(i);let e=performance.now();const n=s=>{requestAnimationFrame(n);const a=Math.min(.05,(s-e)/1e3);e=s,Gl&&(Ta&&Zi&&(Zu(Zi.byt,Zi.ui),Ta=!1),Si==="walk"?B1(a):yi.update(),Pn.render())};requestAnimationFrame(n)}function qu(){const i=Vs.clientWidth,t=Vs.clientHeight;!i||!t||(xe.setSize(i,t),Pn.setPixelRatio(xe.getPixelRatio()),Pn.setSize(i,t),ye.aspect=i/t,ye.updateProjectionMatrix())}function Kr(i){i==="shora"?ye.position.set(6.25,15.5,2.91):ye.position.set(6.25,10.5,12.5),yi.target.set(6.25,.5,2.9),yi.update()}function Ku(i,t){ye.position.set(i[0]/100,i[2]/100,i[1]/100),ye.lookAt(t[0]/100,t[2]/100,t[1]/100),yi.target.set(t[0]/100,t[2]/100,t[1]/100)}function N1(){return gi.enabled=!gi.enabled,gi.enabled}const U1=()=>gi.enabled;function O1(i=3840){const t=Vs.clientWidth,e=Vs.clientHeight,n=xe.getPixelRatio(),s=Math.min(i/t,4096/e);Ta&&Zi&&(Zu(Zi.byt,Zi.ui),Ta=!1);const a=r=>{xe.setPixelRatio(r),xe.setSize(t,e),Pn.setPixelRatio(r),Pn.setSize(t,e)};return a(s),Pn.render(),new Promise((r,o)=>xe.domElement.toBlob(l=>{a(n),l?r(l):o(new Error("PNG se nepodařilo vytvořit"))},"image/png"))}function $l(){Vs.querySelector(".cross").hidden=Si!=="walk",Yu.innerHTML=Si==="walk"?kn.isLocked?"WASD / šipky = chůze · myš = rozhlížení · Shift = rychleji · Esc = uvolnit myš":"<b>Klikni do scény</b> a choď: WASD + myš (oči 165 cm). Bez myši: Q / E otáčení.":"Levé tl. = otáčení · pravé = posun · kolečko = zoom"}function Xl(i,t){if(Gl=i!=="2d",!Gl){kn.isLocked&&kn.unlock();return}if(qu(),i==="walk"&&Si!=="walk"||i==="walk"&&ye.position.y>3){const e=t.steny.flatMap(n=>n.otvory.filter(s=>s.typ==="vstup").map(s=>{const a=Se(n);return[n.a[0]+a.ux*(s.od+s.sirka/2),n.a[1]+a.uy*(s.od+s.sirka/2)]}))[0]??[625,0];ye.position.set(e[0]/100,ju,(e[1]+75)/100),ye.rotation.set(0,Math.PI,0,"YXZ"),ye.fov=75}else i==="3d"&&Si==="walk"&&(kn.isLocked&&kn.unlock(),ye.fov=60,Kr("izo"));Si=i,yi.enabled=i==="3d",ye.updateProjectionMatrix(),Ur&&(Ur.visible=i==="walk"),$l()}function F1(i,t){Zi={byt:i,ui:t},Ta=!0}function bd(i,t){for(const e of Tr){const n=i-e.cx,s=t-e.cy,a=Math.abs(n*e.ux+s*e.uy),r=Math.abs(-n*e.uy+s*e.ux);if(a<e.hl+Md&&r<e.ht+Md)return!1}return!0}const Ni=new L;function B1(i){const t=(...c)=>c.some(h=>Wl.has(h));t("KeyQ")&&ye.rotateOnWorldAxis(me.DEFAULT_UP,1.6*i),t("KeyE")&&ye.rotateOnWorldAxis(me.DEFAULT_UP,-1.6*i);const e=(t("KeyW","ArrowUp")?1:0)-(t("KeyS","ArrowDown")?1:0),n=(t("KeyD","ArrowRight")?1:0)-(t("KeyA","ArrowLeft")?1:0);if(!e&&!n)return;ye.getWorldDirection(Ni),Ni.y=0,Ni.normalize();const s=(t("ShiftLeft","ShiftRight")?280:140)*i/Math.hypot(e,n),a=(Ni.x*e-Ni.z*n)*s,r=(Ni.z*e+Ni.x*n)*s;let o=ye.position.x*100,l=ye.position.z*100;bd(o+a,l)&&(o+=a),bd(o,l+r)&&(l+=r),ye.position.set(o/100,ju,l/100)}function Zu(i,t){qe.traverse(y=>{var R;const E=y;E.geometry&&E.geometry.dispose();const w=E.material;w!=null&&w.dispose&&((R=w.map)==null||R.dispose(),w.dispose())}),qe.clear(),Tr=[];const e=t.vrstvy,n=i.obrys.strop,s=i.materialy,a=(y,E={})=>new Yi({color:y,roughness:.85,...E}),r=y=>{var E;return((E=y.volby[y.aktivni])==null?void 0:E.barva)??"#cccccc"},o=(y,E=!0)=>(E&&y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0),qe.add(y),y),l=(y,E,w,R,I,G,U,Z=!0)=>{const B=new $t(new Ue(w/100,(G-I)/100,R/100),U);return B.position.set((y+w/2)/100,(I+G)/200,(E+R/2)/100),o(B,Z)},c=(y,E,w)=>{const R=new fc(new $s(y.map(G=>new lt(G[0]/100,G[1]/100))));R.rotateX(Math.PI/2);const I=new $t(R,w);return I.position.y=E/100,I.receiveShadow=!0,qe.add(I),I},h=[[-25,-25],[i.obrys.delka+25,-25],[i.obrys.delka+25,_a(i,i.obrys.delka+25)+25],[-25,i.obrys.sirkaPark+25]];c(h,-.5,a(9211016,{side:nn}));const u=(y,E,w,R={})=>{const I=xd(y,E,w,xe.capabilities.getMaxAnisotropy());return a(I?16777215:E,{...R,map:I})};for(const y of i.mistnosti)c(y.poly,0,u(y.mokra?"dlazba":"drevo",r(y.mokra?s.dlazba:s.podlaha),[100,100],{side:nn,roughness:y.mokra?.35:.6}));Ur=c(h,n,a(16777215,{side:nn})),Ur.visible=Si==="walk";const d=u("omitka","#f3f0e9",[100,100],{roughness:.95}),f=u("omitka","#f6efe0",[100,100],{roughness:.95}),v=new O_({color:12575733,transparent:!0,opacity:.22,roughness:.05}),g=a(16777215),m=(y,E,w,R,I,G,U=y.tl,Z=!0)=>{if(w-E<.05||I-R<.05)return;const B=Se(y),tt=new Ue((w-E)/100,(I-R)/100,U/100),ct=tt.attributes.uv;for(let vt=0;vt<ct.count;vt++)ct.setXY(vt,ct.getX(vt)*(w-E)/100+E/100,ct.getY(vt)*(I-R)/100+R/100);const ft=new $t(tt,G);ft.position.set((y.a[0]+B.ux*(E+w)/2)/100,(R+I)/200,(y.a[1]+B.uy*(E+w)/2)/100),ft.rotation.y=-Math.atan2(B.uy,B.ux),o(ft,Z)},p=(y,E,w)=>{const R=Se(y);Tr.push({cx:y.a[0]+R.ux*(E+w)/2,cy:y.a[1]+R.uy*(E+w)/2,ux:R.ux,uy:R.uy,hl:(w-E)/2,ht:y.tl/2})};for(const y of i.steny){if(y.stav==="bourana"){if(e.bourane)for(const[w,R]of ga(y))m(y,w,R,0,n,a(13378082,{transparent:!0,opacity:.3}),y.tl,!1);continue}if(y.stav==="nova"&&!e.nove)continue;const E=y.stav==="nova"?f:d;for(const[w,R]of ga(y))m(y,w,R,0,n,E),p(y,w,R);for(const w of y.otvory)m(y,w.od,w.od+w.sirka,0,w.parapet,E),m(y,w.od,w.od+w.sirka,w.parapet+w.vyska,n,E),w.typ!=="dvere"&&p(y,w.od,w.od+w.sirka),w.typ==="okno"||w.typ==="fr-okno"?(m(y,w.od,w.od+w.sirka,w.parapet,w.parapet+w.vyska,v,2,!1),m(y,w.od,w.od+w.sirka,w.parapet,w.parapet+5,g,6),m(y,w.od,w.od+w.sirka,w.parapet+w.vyska-5,w.parapet+w.vyska,g,6),m(y,w.od,w.od+5,w.parapet,w.parapet+w.vyska,g,6),m(y,w.od+w.sirka-5,w.od+w.sirka,w.parapet,w.parapet+w.vyska,g,6)):w.typ==="vstup"&&m(y,w.od,w.od+w.sirka,0,w.vyska,a(10189653),5)}const S=Math.min(s.obklad.vyska||n,n),M=s.obklad.format??[60,25],x=xe.capabilities.getMaxAnisotropy();for(const y of i.mistnosti){if(!y.mokra)continue;const E=y.poly.reduce((w,R,I)=>{const G=y.poly[(I+1)%y.poly.length];return w+R[0]*G[1]-G[0]*R[1]},0);y.poly.forEach((w,R)=>{const I=y.poly[(R+1)%y.poly.length],G=Math.hypot(I[0]-w[0],I[1]-w[1]),U=(I[0]-w[0])/G,Z=(I[1]-w[1])/G;let B=-Z,tt=U,ct=!1;E<0&&(B=-B,tt=-tt,ct=!0);const ft=[];for(const j of i.steny)for(const W of j.otvory){if(j.stav==="bourana"||W.typ!=="dvere")continue;const Y=Se(j),V=[W.od,W.od+W.sirka].map(at=>{const pt=j.a[0]+Y.ux*at-w[0],mt=j.a[1]+Y.uy*at-w[1];return[pt*U+mt*Z,Math.abs(pt*B+mt*tt)]});V[0][1]<j.tl&&V[1][1]<j.tl&&ft.push([Math.min(V[0][0],V[1][0]),Math.max(V[0][0],V[1][0])])}let vt=0;const Nt=[];for(const j of ft.sort((W,Y)=>W[0]-Y[0]))j[0]>vt&&Nt.push([vt,Math.min(j[0],G)]),vt=Math.max(vt,j[1]);vt<G&&Nt.push([vt,G]);for(const[j,W]of Nt){if(W-j<1)continue;const Y=z1(r(s.obklad),M,s.obklad.spara??.2,s.obklad.barvaSpary??"#e9e4d8",[W-j,S],ct?-W:j,x),V=new $t(new Ue((W-j)/100,S/100,.008),a(Y?16777215:r(s.obklad),{roughness:.28,map:Y}));V.position.set((w[0]+U*(j+W)/2+B*.5)/100,S/200,(w[1]+Z*(j+W)/2+tt*.5)/100),V.rotation.y=-Math.atan2(Z,U),V.receiveShadow=!0,qe.add(V)}})}const z=(y,E,w)=>xd(y,E,w,xe.capabilities.getMaxAnisotropy()),C={byt:i,mat:a,sklo:()=>v.clone(),tex:z};for(const y of i.pevne){if(y.typ==="lodzie"){l(y.x,y.y,y.w,y.h,-15,0,a(11908528)),l(y.x+20,y.y,3,y.h,0,105,a(6710886,{transparent:!0,opacity:.5}));continue}(y.typ==="sachta"||y.typ==="stoupacka")&&(Tr.push({cx:y.x+y.w/2,cy:y.y+y.h/2,ux:1,uy:0,hl:y.w/2,ht:y.h/2}),!e.stoupacky)||(y.typ==="radiator"?qe.add(ad(y,C,y.odVysky??15)):l(y.x,y.y,y.w,y.h,0,y.vyska,a(y.typ==="sachta"?13223096:14272106)))}const k=e.tonovat?t.issues:[],D=new Set(k.flatMap(y=>y.ids));if(e.nabytek)for(const y of ss(i,i.nabytek))_(y);function _(y){const E=y.volitelne?{transparent:!0,opacity:.45}:{};qe.add(ad(y,{byt:i,mat:(w,R={})=>{const I=a(w,{...R,...E});return D.has(y.id)&&I.color.lerp(new Vt(14692657),.4),I},sklo:()=>{const w=v.clone();return w.side=nn,w},tex:z}))}if(e.voda)for(const y of i.vedeni){const E=a(y.typ==="voda"?1867478:9262372),w=y.typ==="voda"?12:5,R=y.typ==="voda"?3:6;for(let I=0;I<y.body.length-1;I++){const[G,U]=[y.body[I],y.body[I+1]],Z=Math.hypot(U[0]-G[0],U[1]-G[1]);if(Z<.1)continue;const B=new $t(new Ue((Z+R)/100,R/100,R/100),E);B.position.set((G[0]+U[0])/200,w/100,(G[1]+U[1])/200),B.rotation.y=-Math.atan2(U[1]-G[1],U[0]-G[0]),qe.add(B)}}if(e.elektro)for(const y of i.elektro){const E=Qn[y.typ],w=(E==null?void 0:E.barva)??"#666666";if(y.typ==="svetlo"){const B=new $t(new Bs(.11,.11,.04,20),new Yi({color:16777215,emissive:16771504,emissiveIntensity:1.2})),tt=Math.min(y.vyska,n)/100;B.position.set(y.x/100,tt-.02,y.y/100),qe.add(B);const ct=new vc(16771524,1.6,6,1.6);ct.position.set(y.x/100,tt-.15,y.y/100),qe.add(ct);continue}const R=Qi(i,y.x,y.y);if(!R)continue;const I=y.typ==="dvojzasuvka"?16:y.typ==="rozvadec"?30:8.5,G=y.typ==="rozvadec"?40:8.5,U=-Math.atan2(R.nx,-R.ny),Z=(B,tt,ct,ft,vt=0)=>{const Nt=new $t(new Ue(B/100,tt/100,ct/100),new Yi({color:ft,emissive:ft,emissiveIntensity:vt,roughness:.5}));Nt.position.set((R.x+R.nx*ct/2)/100,y.vyska/100,(R.y+R.ny*ct/2)/100),Nt.rotation.y=U,qe.add(Nt)};Z(I,G,1.2,16777215),Z(I-3,G-3,1.8,w,.35)}for(const y of k){const E=Math.hypot(y.b[0]-y.a[0],y.b[1]-y.a[1]);if(E<.5)continue;const w=new $t(new Ue(E/100,.01,.08),new Aa({color:14483456}));w.position.set((y.a[0]+y.b[0])/200,.012,(y.a[1]+y.b[1])/200),w.rotation.y=-Math.atan2(y.b[1]-y.a[1],y.b[0]-y.a[0]),qe.add(w)}}let ut=Td();const Ju="s2258-snap",Kn=(()=>{try{const i=JSON.parse(localStorage.getItem(Ju)??"null");if(i&&typeof i.zap=="boolean"&&typeof i.odstup=="number")return i}catch{}return{zap:!0,odstup:0}})(),V1=()=>{try{localStorage.setItem(Ju,JSON.stringify(Kn))}catch{}},wt={vrstvy:{elektro:!0,voda:!0,stoupacky:!0,nabytek:!0,nove:!0,bourane:!0,koty:!0,tonovat:!1},sel:null,issues:[]},H1=[["elektro","elektro"],["voda","voda + odpad"],["stoupacky","stoupačky + šachta"],["nabytek","nábytek"],["nove","nové příčky"],["bourane","bourané příčky"],["koty","kóty"],["tonovat","kontroly červeně (2D + 3D)"]];let _i="2d";const os=i=>document.querySelector(i),Ge=os("#plan"),Zr=os("#panel"),Qu=os("#three"),Fi=os("#hint"),te={x:-330,y:-120,w:1760,h:830},Me=i=>String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),pe={panelExtra:[],akce:{}};function sn(){var e,n;Ge.setAttribute("viewBox",`${te.x} ${te.y} ${te.w} ${te.h}`);const i=((e=wt.sel)==null?void 0:e.k)==="n"&&wt.vrstvy.nabytek?ut.nabytek.find(s=>s.id===wt.sel.id):void 0,t=((n=wt.sel)==null?void 0:n.k)==="p"&&wt.vrstvy.nove?Jr():void 0;Ge.innerHTML=Fu(ut,wt)+(i?pd(Hl(ut),i)+Kx(ut,i):"")+(t?pd(Hl({...ut,steny:ut.steny.filter(s=>s!==t)}),Gx(t)):"")}const Jr=()=>{var i;return((i=wt.sel)==null?void 0:i.k)==="p"?ut.steny.find(t=>t.id===wt.sel.id):void 0},qs=()=>{var i;return((i=wt.sel)==null?void 0:i.k)==="v"?ut.vedeni.find(t=>t.id===wt.sel.id):void 0},G1=i=>i.body.reduce((t,e,n)=>n?t+Math.hypot(e[0]-i.body[n-1][0],e[1]-i.body[n-1][1]):0,0),W1=100,ve={zpet:[],vpred:[],stav:JSON.stringify(ut)};function $1(){const i=JSON.stringify(ut);i!==ve.stav&&(ve.zpet.push(ve.stav),ve.zpet.length>W1&&ve.zpet.shift(),ve.vpred=[],ve.stav=i)}function Or(i,t){Ze||zn||Pe||Zn||Ve||!i.length||(t.push(ve.stav),ve.stav=i.pop(),ut=JSON.parse(ve.stav),wt.sel&&!Mn()&&!Jr()&&!Ks()&&!qs()&&(wt.sel=null),be())}function be(i=!0){var t;i&&($1(),wd(ut)),wt.issues=pe.kontroly?pe.kontroly(ut):[],sn(),_n(),(t=pe.po3d)==null||t.call(pe)}const ca=(i,t)=>i.odhad===!0||Array.isArray(i.odhad)&&(!t||i.odhad.includes(t)),Ui=(i,t,e,n=!1)=>`<label class="f"><span>${t}${n?' <span class="odh">odhad</span>':""}</span><input type="number" data-f="${i}" value="${et(e)}" step="1"></label>`;function X1(){if(!wt.sel)return'<p class="muted">Klikni na nábytek, prvek elektro, oranžovou příčku, dveře (pant, směr otvírání, posun) nebo vedení vody a odpadu (body trasy). Tažením se přesouvá (Shift = krok 5 cm), nábytek i prvky elektro se chytají ke stěně (u nábytku podle „Přichytávání nábytku“, Alt = dočasně opačně). Kolečko = zoom, tažení pozadí = posun.</p>';if(wt.sel.k==="p"){const n=Jr();if(!n)return"";const s=Je(n),a=n.a[s],r=Iu(ut,n),o=l=>String(et(l)).replace(".",",");return`<p><b>${n.id}</b> ${Me(n.nazev)}${n.odhad?' <span class="odh">posunuto</span>':""}</p><label class="f"><span>osa příčky ${s===0?"x (od parku)":"y (od vstupní stěny)"}</span><input type="number" data-ppos="1" value="${et(a)}" min="${et(a+r.min)}" max="${et(a+r.max)}" step="1"></label><p class="muted">${s===0?"K parku":"Ke vstupu"}: ${o(-r.min)} cm, brání ${Me(r.duvodMin)}.<br>${s===0?"K ulici":"K protější stěně"}: ${o(r.max)} cm, brání ${Me(r.duvodMax)}.</p><p class="muted">Opřený nábytek, elektro na líci a body vedení jedou s příčkou. Dveře a elektro v cestě se odsunou.</p>`}if(wt.sel.k==="d"){const n=Ks();if(!n)return"";const{s,ot:a}=n,r=a.typ==="vstup",o=Se(s),[l,c]=[s.a[0]+o.ux*a.od,s.a[1]+o.uy*a.od],h=Math.abs(o.ux)>.5?o.ux>0?"od parku":"od ulice":o.uy>0?"od vstupní stěny":"od protější stěny";return`<p><b>${Me(a.nazev)}</b><br><span class="muted">${Me(s.id)} · ${Me(s.nazev)}</span></p>`+(r?'<p class="muted">Vstupní otvor je pevný – mění se jen pant a směr otvírání.</p>':`<label class="f"><span>poloha – od začátku stěny (${h})</span><input type="number" data-dv="od" value="${et(a.od)}" step="1"></label><label class="f"><span>šířka</span><input type="number" data-dv="sirka" value="${et(a.sirka)}" step="5" min="50" max="120"></label>`)+`<p class="muted">otvor začíná v x ${et(l)} · y ${et(c)} · pant na ${a.pant==="b"?"konci":"začátku"} otvoru</p><button data-act="dpant" title="pant na druhou stranu otvoru">⇄ přehodit pant</button><button data-act="dstrana" title="otvírat na druhou stranu stěny">⇅ otvírat na druhou stranu</button>`+(r?"":'<p class="muted">Dveře jdou i táhnout po stěně (Shift = krok 5 cm). Nekontroluje se, jestli křídlo nenarazí do nábytku.</p>')}if(wt.sel.k==="v"){const n=qs();return n?`<p><b>${n.id}</b>${n.odhad?' <span class="odh">návrh</span>':""}</p><label class="f"><span>název</span><input type="text" data-vf="nazev" value="${Me(n.nazev)}"></label><label class="f"><span>typ</span><select data-vf="typ">${["voda","odpad"].map(s=>`<option value="${s}"${s===n.typ?" selected":""}>${s}</option>`).join("")}</select></label><p class="muted">${n.body.length} bodů · délka ${String(Math.round(G1(n))).replace(".",",")} cm</p><p class="muted">Táhni bílý bod = posun (chytá se ke zdi a do osy sousedních bodů; Alt = bez chytání, Shift = krok 5 cm). Táhni poloprůhledný bod uprostřed úseku = nový lomový bod. Dvojklik na bod = smazat bod, dvojklik na čáru = přidat bod. Táhni čáru = posun celé trasy. Výška v 3D je pevná (voda 12 cm, odpad 5 cm).</p><button data-act="dup">duplikovat</button><button data-act="del" class="danger">smazat vedení</button>`:""}if(wt.sel.k==="n"){const n=ut.nabytek.find(s=>s.id===wt.sel.id);return n?`<label class="f"><span>název</span><input type="text" data-f="nazev" value="${Me(n.nazev)}"></label>`+Ui("x","x (od parku)",n.x)+Ui("y","y (od vstupní stěny)",n.y)+Ui("w","rozměr ve směru x",n.w,ca(n,"w"))+Ui("h","rozměr ve směru y",n.h,ca(n,"h"))+Ui("vyska","výška",n.vyska,ca(n,"vyska"))+Ui("odVysky","od podlahy (cm) – zavěšený kus",n.odVysky??0,ca(n,"odVysky"))+`<label class="f"><span>poznámka</span><input type="text" data-f="pozn" value="${Me(n.pozn??"")}"></label><p class="muted">natočení: ${qr(ut,n)}° (0° = čelem ke vstupní stěně). Otáčí se tažením modrého úchytu po 15°.</p><button data-act="rot" data-d="-15" title="o 15° proti směru hodinek">↺ 15°</button><button data-act="rot" data-d="15" title="o 15° po směru hodinek">↻ 15°</button><button data-act="rot" data-d="90">otočit 90°</button><button data-act="dup">duplikovat</button><button data-act="del" class="danger">smazat</button>`+j1(n):""}const i=ut.elektro.find(n=>n.id===wt.sel.id);if(!i)return"";const{mistnost:t,snap:e}=Ad(ut,i);return`<label class="f"><span>typ <b>${i.id}</b></span><select data-f="typ">${Object.entries(Qn).map(([n,s])=>`<option value="${n}"${n===i.typ?" selected":""}>${s.nazev}</option>`).join("")}</select></label>`+Ui("vyska","výška od podlahy (cm)",i.vyska,ca(i,"vyska"))+`<label class="f"><span>poznámka</span><input type="text" data-f="pozn" value="${Me(i.pozn)}"></label><p class="muted">místnost: ${t?Me(t.id+" "+t.nazev):"—"}<br>stěna: ${e?Me(e.stena.nazev):"— (strop)"}<br>x ${et(i.x)} · y ${et(i.y)}${i.odhad?' · <span class="odh">poloha = návrh</span>':""}</p><button data-act="predv">výška dle předvolby</button><button data-act="dup">duplikovat</button><button data-act="del" class="danger">smazat</button>`}function j1(i){var n,s;if(!((n=i.moduly)!=null&&n.length))return"";const t=i.predni?i.predni[0]==="x":i.h>=i.w,e=(a,r)=>r.map((o,l)=>`<div style="display:flex;gap:4px;align-items:center"><span style="flex:1">${l+1}. ${Me(o.nazev??o.typ)} <span class="muted">${o.sirka}</span></span><button data-act="mod" data-kde="${a}" data-i="${l}" data-d="-1" title="o jedno blíž k začátku"${l?"":" disabled"}>↑</button><button data-act="mod" data-kde="${a}" data-i="${l}" data-d="1" title="o jedno dál od začátku"${l<r.length-1?"":" disabled"}>↓</button></div>`).join("");return`<h3>Skříňky linky</h3><p class="muted">Pořadí ${t?"od vstupní stěny (menší y)":"od parku (menší x)"}. Šipky přehodí sousední skříňky.</p>`+e("moduly",i.moduly)+((s=i.horni)!=null&&s.length?`<p class="muted">Horní řada – skládá se nad pracovní deskou, vysoké skříně přeskakuje.</p>${e("horni",i.horni)}`:"")}function _n(){const i=ut.predvolby.vysky,t=Uu(ut);Zr.innerHTML=`<h3>Úpravy</h3><button data-act="undo" title="Ctrl+Z"${ve.zpet.length?"":" disabled"}>↶ zpět</button><button data-act="redo" title="Ctrl+Y"${ve.vpred.length?"":" disabled"}>↷ znovu</button>
    ${t.length?`<p class="muted"><span class="odh">odsunuté dveře</span> ${t.map(e=>`${Me(e.nazev)} o ${String(e.o>0?"+"+e.o:e.o).replace(".",",")} cm`).join(", ")}</p>`:""}
    <h3>Vrstvy</h3>${H1.map(([e,n])=>`<label><input type="checkbox" data-vrstva="${e}"${wt.vrstvy[e]?" checked":""}>${n}</label>`).join("")}
    ${ut.steny.some(e=>e.stav==="bourana")?"":'<p class="muted">Bourané příčky v podkladech nejsou zaměřené → vrstva je zatím prázdná.</p>'}
    <h3>Přichytávání nábytku</h3><label><input type="checkbox" data-snap="zap"${Kn.zap?" checked":""}>chytat ke zdi (Alt při tažení = dočasně opačně)</label>
    <label class="f"><span>odstup od zdi (cm)</span><input type="number" data-snap="odstup" value="${Kn.odstup}" min="0" max="50" step="1"></label>
    <h3>Vybraný prvek</h3>${X1()}
    <h3>Přidat</h3>${Object.entries(Qn).map(([e,n])=>`<button data-act="add-el" data-typ="${e}"><span class="sw" style="background:${n.barva}"></span>${n.nazev}</button>`).join("")}<button data-act="add-nab">+ nábytek 60 × 60</button><button data-act="add-ved" data-typ="voda">+ voda</button><button data-act="add-ved" data-typ="odpad">+ odpad</button>
    ${pe.panelExtra.map(e=>e(ut,wt)).join("")}
    <h3>Předvolby výšek (cm)</h3><p class="muted">${Me(ut.predvolby.pozn)}</p>
    ${Object.keys(i).map(e=>{var n;return`<label class="f"><span>${e==="linka"?"zásuvka nad linkou":((n=Qn[e])==null?void 0:n.nazev)??e}</span><input type="number" data-predv="${e}" value="${i[e]}"></label>`}).join("")}
    <button data-act="predv-all">přepsat výšky všech prvků předvolbou</button>
    <h3>Data</h3><button data-act="export" title="Stáhne aktuální data včetně všech změn z téhle relace">⬇ Stáhnout byt.json</button><button data-act="import">import byt.json</button><button data-act="reset" class="danger">reset na výchozí</button>
    <p class="muted">Změny se průběžně ukládají v prohlížeči (localStorage).</p>`}const Mn=()=>{var i,t;return((i=wt.sel)==null?void 0:i.k)==="n"||((t=wt.sel)==null?void 0:t.k)==="e"?(wt.sel.k==="n"?ut.nabytek:ut.elektro).find(e=>e.id===wt.sel.id):void 0};function Ks(){var i;if(((i=wt.sel)==null?void 0:i.k)==="d")for(const t of ut.steny){const e=t.otvory.find(n=>n.id===wt.sel.id);if(e)return{s:t,ot:e}}}function tf(i,t,e){const n=Se(i).len,s=5;let a=s,r=n-t.sirka-s;for(const o of i.otvory)o!==t&&(o.od+o.sirka<=t.od+.5?a=Math.max(a,o.od+o.sirka+s):o.od>=t.od+t.sirka-.5&&(r=Math.min(r,o.od-t.sirka-s)));return et(Math.max(a,Math.min(r,e)))}const Y1=()=>[te.x+te.w/2,te.y+te.h/2];function q1(i){const t=ut.predvolby.vysky;return(i.typ==="zasuvka"||i.typ==="dvojzasuvka")&&i.vyska>80?i.vyska<180?t.linka:i.vyska:t[i.typ]??i.vyska}Zr.addEventListener("change",i=>{const t=i.target;if(t.dataset.vrstva){wt.vrstvy[t.dataset.vrstva]=t.checked,be(!1);return}if(t.dataset.snap){t.dataset.snap==="zap"?Kn.zap=t.checked:Kn.odstup=Math.max(0,Math.min(50,Math.round(+t.value||0))),V1(),_n();return}if(t.dataset.mat){ut.materialy[t.dataset.mat].aktivni=t.value,be();return}if(t.dataset.obkf){const[a,r]=t.value.split("x").map(Number);ut.materialy.obklad.format=[a,r],be();return}if(t.dataset.obkv){ut.materialy.obklad.vyska=Math.max(0,Math.min(ut.obrys.strop,+t.value||0)),be();return}if(t.dataset.disp){if(Ze||zn||Pe||t.value===Ji)return;wd(ut),If(t.value),ut=Td(),wt.sel=null,ve.zpet=[],ve.vpred=[],ve.stav=JSON.stringify(ut),be(!1);return}if(t.dataset.var){ut.varianty.aktivni=t.value,wt.sel=null,be();return}if(t.dataset.kon){ut.kontroly[t.dataset.kon]=+t.value,be();return}if(t.dataset.predv){ut.predvolby.vysky[t.dataset.predv]=+t.value,be();return}if(t.dataset.ppos){const a=Jr();a&&(Nu(ut,a.id,+t.value-a.a[Je(a)]),Ou(ut,a.id),be());return}if(t.dataset.dv){const a=Ks();if(!a)return;t.dataset.dv==="sirka"&&(a.ot.sirka=Math.max(50,Math.min(120,+t.value||a.ot.sirka))),a.ot.od=tf(a.s,a.ot,t.dataset.dv==="od"?+t.value:a.ot.od),be();return}if(t.dataset.vf){const a=qs();a&&(a[t.dataset.vf]=t.value,be());return}const e=t.dataset.f,n=Mn();if(e&&n){if(n[e]=t.type==="number"?+t.value:t.value,e==="odVysky"){const a=Math.round(Math.max(0,Math.min(ut.obrys.strop-n.vyska,+t.value||0)));a?n.odVysky=a:delete n.odVysky}Array.isArray(n.odhad)?n.odhad=n.odhad.filter(a=>a!==e):n.odhad===!0&&e!=="pozn"&&delete n.odhad,be();return}const s=t.dataset.h;s&&pe.akce["h:"+s]&&pe.akce["h:"+s](t)});Zr.addEventListener("click",i=>{var a,r,o,l,c;const t=i.target.closest("[data-act]");if(!t)return;const e=t.dataset.act,[n,s]=Y1();if(e==="dpant"||e==="dstrana"){const h=Ks();if(!h)return;e==="dpant"?h.ot.pant=h.ot.pant==="b"?"a":"b":h.ot.strana=-(h.ot.strana??1),be();return}if(e==="undo"){Or(ve.zpet,ve.vpred);return}if(e==="redo"){Or(ve.vpred,ve.zpet);return}if(e==="add-el"){const h=t.dataset.typ,u=h==="svetlo"?null:Qi(ut,n,s),d={id:Qs("E",ut.elektro),typ:h,x:u?u.x:Math.round(n),y:u?u.y:Math.round(s),vyska:ut.predvolby.vysky[h]??30,pozn:""};ut.elektro.push(d),wt.sel={k:"e",id:d.id}}else if(e==="add-nab"){const h={id:Qs("N",ut.nabytek),typ:"skrin",nazev:"nový kus",x:Math.round(n),y:Math.round(s),w:60,h:60,vyska:80};ut.nabytek.push(h),wt.sel={k:"n",id:h.id}}else if(e==="add-ved"){const h=t.dataset.typ,u=Math.round(n),d=Math.round(s),f={id:Qs("V",ut.vedeni),typ:h,nazev:h==="voda"?"nová voda":"nový odpad",body:[[u-50,d],[u+50,d]]};ut.vedeni.push(f),wt.sel={k:"v",id:f.id},wt.vrstvy.voda=!0}else if(e==="dup"&&((a=wt.sel)==null?void 0:a.k)==="v"){const h=qs();if(!h)return;const u={...structuredClone(h),id:Qs("V",ut.vedeni),body:h.body.map(([d,f])=>[d+20,f+20])};ut.vedeni.push(u),wt.sel={k:"v",id:u.id}}else if(e==="del"&&((r=wt.sel)==null?void 0:r.k)==="v")ut.vedeni=ut.vedeni.filter(h=>h.id!==wt.sel.id),wt.sel=null;else if(e==="del"&&wt.sel)wt.sel.k==="n"?ut.nabytek=ut.nabytek.filter(h=>h.id!==wt.sel.id):ut.elektro=ut.elektro.filter(h=>h.id!==wt.sel.id),wt.sel=null;else if(e==="dup"&&wt.sel){const h=Mn(),u=wt.sel.k==="n"?ut.nabytek:ut.elektro,d={...JSON.parse(JSON.stringify(h)),id:Qs(wt.sel.k==="n"?"N":"E",u),x:h.x+20,y:h.y+20};if(u.push(d),wt.sel={k:wt.sel.k,id:d.id},wt.sel.k==="e"&&d.typ!=="svetlo"){const f=Qi(ut,d.x,d.y);f&&(d.x=f.x,d.y=f.y)}}else if(e==="rot"&&((o=wt.sel)==null?void 0:o.k)==="n"){const h=Mn();Gu(ut,h,qr(ut,h)+(+t.dataset.d||90))}else if(e==="mod"&&((l=wt.sel)==null?void 0:l.k)==="n"){const h=Mn(),u=t.dataset.kde==="horni"?h.horni:h.moduly,d=+t.dataset.i,f=d+ +t.dataset.d;if(!u||f<0||f>=u.length)return;[u[d],u[f]]=[u[f],u[d]]}else if(e==="predv"&&((c=wt.sel)==null?void 0:c.k)==="e"){const h=Mn();h.vyska=ut.predvolby.vysky[h.typ]??h.vyska}else if(e==="predv-all")for(const h of ut.elektro)h.vyska=q1(h);else if(e==="export"){Ra(Ei[Ji].soubor,JSON.stringify(ut,null,1),"application/json");return}else if(e==="import"){os("#file").click();return}else if(e==="reset"){if(!confirm(`Zahodit všechny úpravy a vrátit výchozí ${Ei[Ji].soubor}?`))return;Uf(),ut=Hs(),wt.sel=null}else if(pe.akce[e]){pe.akce[e](t);return}be()});os("#file").addEventListener("change",async i=>{var e;const t=(e=i.target.files)==null?void 0:e[0];if(t){try{const n=JSON.parse(await t.text());if(!n.steny||!n.nabytek||!n.elektro)throw new Error("chybí steny/nabytek/elektro");ut=n,wt.sel=null,be()}catch(n){alert("Soubor nejde načíst: "+n.message)}i.target.value=""}});function Ra(i,t,e){const n=document.createElement("a");n.href=URL.createObjectURL(t instanceof Blob?t:new Blob([t],{type:e})),n.download=i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)}function Hi(i){const t=Ge.createSVGPoint();t.x=i.clientX,t.y=i.clientY;const e=t.matrixTransform(Ge.getScreenCTM().inverse());return[e.x,e.y]}let Ze=null,Gi=null,zn=null,Pe=null,Zn=null,Ve=null,pr={t:0,x:0,y:0};function K1(i,t,e,n,s){if(t==="vb"){i.body.length>2&&i.body.splice(e,1);return}let a=0,r=1/0,o=[n,s];for(let l=0;l<i.body.length-1;l++){const[c,h]=[i.body[l],i.body[l+1]],u=h[0]-c[0],d=h[1]-c[1],f=u*u+d*d||1,v=Math.max(0,Math.min(1,((n-c[0])*u+(s-c[1])*d)/f)),g=[c[0]+u*v,c[1]+d*v],m=Math.hypot(n-g[0],s-g[1]);m<r&&(r=m,a=l,o=g)}i.body.splice(a+1,0,[et(o[0]),et(o[1])])}Ge.addEventListener("pointerdown",i=>{const t=i.target.closest("[data-k]"),[e,n]=Hi(i);Ge.setPointerCapture(i.pointerId);const s=i.timeStamp-pr.t<400&&Math.hypot(i.clientX-pr.x,i.clientY-pr.y)<6;if(pr={t:s?0:i.timeStamp,x:i.clientX,y:i.clientY},t&&["v","vb","vm"].includes(t.dataset.k)){const a=ut.vedeni.find(c=>c.id===t.dataset.id);if(!a)return;const r=t.dataset.k,o=+(t.dataset.i??-1);if(wt.sel={k:"v",id:a.id},s&&r!=="vm"){K1(a,r,o,e,n),a.odhad===!0&&delete a.odhad,be();return}const l=structuredClone(a.body);r==="vm"&&a.body.splice(o+1,0,[et(e),et(n)]),Ve={id:a.id,i:r==="v"?-1:r==="vm"?o+1:o,x0:e,y0:n,puv:l,novy:r==="vm",hnuto:!1},sn(),_n();return}if((t==null?void 0:t.dataset.k)==="rot"){const{x:a,y:r,w:o,h:l,predni:c,natoceni:h}=Mn();zn={puvodni:{x:a,y:r,w:o,h:l,predni:c,natoceni:h},hnuto:!1};return}if((t==null?void 0:t.dataset.k)==="d"){wt.sel={k:"d",id:t.dataset.id};const a=Ks();if(a&&a.ot.typ!=="vstup"){const r=Se(a.s);Zn={off:(e-a.s.a[0])*r.ux+(n-a.s.a[1])*r.uy-a.ot.od,hnuto:!1}}sn(),_n();return}if((t==null?void 0:t.dataset.k)==="p"){const a=ut.steny.find(d=>d.id===t.dataset.id);if(!a)return;const r=Je(a);wt.sel={k:"p",id:a.id};const{steny:o,mistnosti:l,nabytek:c,elektro:h,vedeni:u}=ut;Pe={id:a.id,o:r,c0:a.a[r],off:[e,n][r]-a.a[r],snimek:structuredClone({steny:o,mistnosti:l,nabytek:c,elektro:h,vedeni:u}),hnuto:!1},sn(),_n();return}if(t){const a=t.dataset.k,r=t.dataset.id;wt.sel={k:a,id:r};const o=Mn();Ze={k:a,id:r,dx:e-o.x,dy:n-o.y,hnuto:!1},sn(),_n()}else Gi={cx:i.clientX,cy:i.clientY,x:te.x,y:te.y},wt.sel&&(wt.sel=null,sn(),_n())});Ge.addEventListener("pointermove",i=>{var t;if(Ve){const e=qs();if(!e)return;const[n,s]=Hi(i),a=i.shiftKey?5:1,r=o=>Math.round(o/a)*a;if(Ve.i<0){const o=r(n-Ve.x0),l=r(s-Ve.y0);e.body=Ve.puv.map(([c,h])=>[et(c+o),et(h+l)]),Fi.textContent=`${e.nazev}: posun ${o>0?"+":""}${o} / ${l>0?"+":""}${l} cm`}else{const o=[e.body[Ve.i-1],e.body[Ve.i+1]].filter(Boolean),l=Math.min(10,8*te.w/Ge.clientWidth);let c=r(n),h=r(s),u=!1,d=!1,f="";if(!i.altKey){const g=Qi(ut,c,h);g&&Math.hypot(g.x-c,g.y-h)<l&&(Math.abs(g.nx)>.5?(c=g.x,u=!0):(h=g.y,d=!0),f=" · u zdi");for(const m of o)!u&&Math.abs(m[0]-c)<l&&(c=m[0],u=!0),!d&&Math.abs(m[1]-h)<l&&(h=m[1],d=!0)}e.body[Ve.i]=[et(c),et(h)];const v=o.map(g=>Math.round(Math.hypot(g[0]-c,g[1]-h))).join(" + ");Fi.textContent=`${e.nazev}: bod ${Ve.i+1} · x ${et(c)} · y ${et(h)} · úseky ${v} cm${f}`}Ve.hnuto=!0,sn()}else if(Zn){const e=Ks();if(!e)return;const n=Se(e.s),[s,a]=Hi(i),r=i.shiftKey?5:1,o=(s-e.s.a[0])*n.ux+(a-e.s.a[1])*n.uy-Zn.off;e.ot.od=tf(e.s,e.ot,Math.round(o/r)*r),Zn.hnuto=!0,sn(),Fi.textContent=`${e.ot.nazev}: od začátku stěny ${et(e.ot.od)} cm`}else if(Pe){const e=i.shiftKey?5:1,n=Math.round((Hi(i)[Pe.o]-Pe.off)/e)*e;Object.assign(ut,structuredClone(Pe.snimek));const s=Nu(ut,Pe.id,n-Pe.c0);Pe.hnuto=!0,sn(),Fi.textContent=`${Pe.id}: osa ${Pe.o===0?"x":"y"} ${et(Pe.c0+s)} · posun ${s>0?"+":""}${et(s)} cm`}else if(zn){const e=Mn(),[n,s]=Hi(i),a=zn.puvodni,r=a.x+a.w/2,o=a.y+a.h/2;Object.assign(e,a),Gu(ut,e,Math.atan2(n-r,o-s)*180/Math.PI),zn.hnuto=!0,sn(),Fi.textContent=`${e.nazev}: natočení ${qr(ut,e)}°`}else if(Ze){const[e,n]=Hi(i),s=Mn();if(!s)return;const a=i.shiftKey?5:1,r=l=>Math.round(l/a)*a;let o=!1;if(Ze.k==="e"&&s.typ!=="svetlo"){const l=Qi(ut,e,n);l&&(s.x=l.x,s.y=l.y)}else s.x=r(e-Ze.dx),s.y=r(n-Ze.dy),Ze.k==="n"&&Kn.zap!==i.altKey&&(o=Zx(Hl(ut),s,Math.min(8,7*te.w/Ge.clientWidth),Kn.odstup));Ze.hnuto=!0,sn(),Fi.textContent=`${"nazev"in s?s.nazev:(t=Qn[s.typ])==null?void 0:t.nazev}: x ${et(s.x)} · y ${et(s.y)}${o?Kn.odstup?` · u zdi +${Kn.odstup} cm`:" · u zdi":""}`}else if(Gi){const e=te.w/Ge.clientWidth;te.x=Gi.x-(i.clientX-Gi.cx)*e,te.y=Gi.y-(i.clientY-Gi.cy)*e,Ge.setAttribute("viewBox",`${te.x} ${te.y} ${te.w} ${te.h}`)}});Ge.addEventListener("pointerup",()=>{if(Ve){const n=qs(),s=Ve;Ve=null,n&&s.hnuto?(n.odhad===!0&&delete n.odhad,be()):n&&s.novy&&(n.body=s.puv,sn());return}if(Ze!=null&&Ze.hnuto){const n=Mn();n&&Ze.k==="e"&&n.odhad===!0&&delete n.odhad,be()}const i=zn==null?void 0:zn.hnuto,t=Pe!=null&&Pe.hnuto?Pe.id:null,e=Zn==null?void 0:Zn.hnuto;Ze=null,Gi=null,zn=null,Pe=null,Zn=null,t&&Ou(ut,t),i||t?be():e&&(_n(),be())});Ge.addEventListener("wheel",i=>{i.preventDefault();const[t,e]=Hi(i),n=i.deltaY>0?1.15:1/1.15;te.w*n<150||te.w*n>4e3||(te.x=t-(t-te.x)*n,te.y=e-(e-te.y)*n,te.w*=n,te.h*=n,Ge.setAttribute("viewBox",`${te.x} ${te.y} ${te.w} ${te.h}`))},{passive:!1});window.addEventListener("keydown",i=>{var t;_i!=="2d"||!wt.sel||i.target.tagName==="INPUT"||i.key==="Delete"&&((t=Zr.querySelector('[data-act="del"]'))==null||t.click())});window.addEventListener("keydown",i=>{if(!i.ctrlKey&&!i.metaKey)return;const t=i.key.toLowerCase(),e=i.target;t!=="z"&&t!=="y"||e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&e.type!=="checkbox"||(i.preventDefault(),t==="y"||i.shiftKey?Or(ve.vpred,ve.zpet):Or(ve.zpet,ve.vpred))});const ef=[];os("#tabs").addEventListener("click",i=>{const t=i.target.closest("button");t&&(_i=t.dataset.view,document.querySelectorAll("#tabs button").forEach(e=>e.classList.toggle("on",e===t)),Ge.toggleAttribute("hidden",_i!=="2d"),Qu.toggleAttribute("hidden",_i==="2d"),Fi.textContent="",ef.forEach(e=>e(_i)))});const Go=[[60,30],[60,25],[60,20],[90,30]],Z1=i=>{const t=i.materialy.obklad,e=t.format??[60,25],n=Math.min(t.vyska||i.obrys.strop,i.obrys.strop);return`<label class="f"><span>formát obkladu (v × š) <span class="odh">odhad</span></span><select data-obkf="1">${(Go.some(a=>a[0]===e[0]&&a[1]===e[1])?Go:[...Go,e]).map(a=>`<option value="${a[0]}x${a[1]}"${a[0]===e[0]&&a[1]===e[1]?" selected":""}>${a[1]} × ${a[0]} cm</option>`).join("")}</select></label>
    <label class="f"><span>výška obkladu (cm, max. strop ${i.obrys.strop})</span><input type="number" data-obkv="1" min="0" max="${i.obrys.strop}" step="5" value="${n}"></label>
    <p class="muted">${Math.ceil(n/e[1])} řad po ${e[1]} cm${n%e[1]?`, horní řada řezaná na ${String(Math.round(n%e[1]*10)/10).replace(".",",")} cm`:""}; spára ${String((t.spara??.2)*10).replace(".",",")} mm, rastr od rohu místnosti.</p>`},J1=i=>ss(i,i.nabytek).filter(t=>t.typ==="linka").map(t=>{var n;const e=yx(t);return e.length?`<ul class="chk">${e.map(s=>`<li class="bad" data-act="iss" data-id="${t.id}">⚠ ${Me(t.nazev)}: ${Me(s)}</li>`).join("")}</ul>`:`<p class="muted">✓ ${Me(t.nazev)}: ${((n=t.moduly)==null?void 0:n.length)??0} modulů sedí na délku ${Tu(t)} cm.</p>`}).join("");I1(Qu);pe.kontroly=Xx;pe.panelExtra.push(i=>{const t=i.materialy,e=(n,s)=>{var a;return`<label class="f"><span><span class="sw" style="background:${(a=t[n].volby[t[n].aktivni])==null?void 0:a.barva}"></span>${s}</span><select data-mat="${n}">${Object.entries(t[n].volby).map(([r,o])=>`<option value="${r}"${r===t[n].aktivni?" selected":""}>${Me(o.nazev)}</option>`).join("")}</select></label>`};return`<h3>Varianta</h3><label class="f"><span>dispozice bytu</span><select data-disp="1">${Object.entries(Ei).map(([n,s])=>`<option value="${n}"${n===Ji?" selected":""}>${Me(s.nazev)}</option>`).join("")}</select></label>
    <label class="f"><span>varianta koupelny</span><select data-var="1">${Object.entries(i.varianty.volby).map(([n,s])=>`<option value="${n}"${n===i.varianty.aktivni?" selected":""}>${Me(s)}</option>`).join("")}</select></label>
    <p class="muted">Každá dispozice je samostatný soubor (${Object.values(Ei).map(n=>n.soubor).join(", ")}) a úpravy se ukládají zvlášť.</p>
    <h3>Materiály (vidět ve 3D)</h3>${e("podlaha","podlaha pokoje")}${e("dlazba","dlažba koupelna + WC")}${e("obklad","obklad koupelna + WC")}${Z1(i)}${e("kuchyn","kuchyň – preset")}${J1(i)}<p class="muted">Barvy jsou orientační vzorky <span class="odh">odhad</span>, ne konkrétní dekory.</p>
    <h3>Export plánu elektro</h3><button data-act="el-html">HTML k tisku (půdorys + tabulka)</button><button data-act="el-png">PNG půdorysu</button><button data-act="el-csv">CSV tabulka</button>`});pe.akce["el-csv"]=()=>Ra("s2258-elektro.csv",jx(ut),"text/csv");pe.akce["el-html"]=()=>Ra("s2258-elektro.html",qx(ut,wt),"text/html");pe.akce["el-png"]=()=>{Yx(ut,wt).then(i=>Ra("s2258-elektro.png",i,"image/png")).catch(i=>alert(i.message))};pe.panelExtra.push((i,t)=>{const e=i.kontroly,n=t.issues,s=(r,o)=>{const l=n.filter(c=>c.druh===r);return l.length?l.map(c=>`<li class="bad" data-act="iss" data-id="${c.ids[0]}">✗ ${Me(c.text)}</li>`).join(""):`<li class="ok">✓ ${o}</li>`},a=(r,o,l)=>`<label class="f"><span>${o}</span><input type="number" data-kon="${r}" value="${l}"></label>`;return`<h3>Kontroly odstupů (cm)</h3>${a("wcPredMisou","WC – před mísou ≥",e.wcPredMisou)}${a("pruchodPostel","průchod u postele ≥",e.pruchodPostel)}${a("predLinkou","před kuch. linkou ≥",e.predLinkou)}${a("predSkrini","před vys. skříní (dvířka) ≥",e.predSkrini??50)}
    <ul class="chk">${s("wc","WC – před mísou je dost místa")}${s("postel","průchody u postelí v pořádku")}${s("linka","před linkou je dost místa")}${s("skrin","před skříněmi je místo na dvířka")}</ul>
    <p class="muted">Limity jsou tvoje editovatelné konstanty, ne norma. Volitelné (čárkované) kusy se nepočítají.</p>`});pe.akce.iss=i=>{wt.sel={k:"n",id:i.dataset.id},sn(),_n()};pe.po3d=()=>F1(ut,wt);ef.push(i=>{Xl(i,ut),_n()});pe.panelExtra.push(()=>_i==="2d"?"":`<h3>Pohled 3D</h3><button data-act="cam-shora">shora</button><button data-act="cam-izo">izometrie</button><button data-act="foto" title="PNG 3840 px z aktuálního pohledu">📷 Foto (PNG)</button><button data-act="ao">stínění koutů: ${U1()?"zap":"vyp"}</button><h3>Rychlé pohledy</h3>${Object.keys(wr).map(i=>`<button data-act="pohled" data-id="${i}">${i}</button>`).join("")}`);const wr={vstup:()=>null,kuchyň:i=>{const t=i.nabytek.find(s=>s.typ==="linka");if(!t)return null;const e=[t.x+t.w/2,t.y+t.h/2],n={"x-":[-1,0],"x+":[1,0],"y-":[0,-1],"y+":[0,1]}[t.predni??"x-"];return[[e[0]+n[0]*260,e[1]+n[1]*260+60,165],[e[0],e[1]-20,105]]},"obývák od okna":i=>{const t=i.mistnosti[0],e=t.poly.map(s=>s[0]),n=t.poly.map(s=>s[1]);return[[Math.min(...e)+45,(Math.min(...n)+Math.max(...n))/2+40,165],[Math.max(...e),(Math.min(...n)+Math.max(...n))/2-60,90]]},koupelna:i=>{const t=i.mistnosti.find(s=>s.nazev.toLowerCase().includes("koupel"));if(!t)return null;const e=t.poly.map(s=>s[0]),n=t.poly.map(s=>s[1]);return[[(Math.min(...e)+Math.max(...e))/2,Math.min(...n)+25,165],[Math.min(...e)+35,Math.max(...n)-45,70]]}};pe.akce.pohled=i=>{var e;const t=(e=wr[i.dataset.id])==null?void 0:e.call(wr,ut);_i==="walk"&&!t&&Xl("3d",ut),_i!=="walk"?document.querySelector('#tabs [data-view="walk"]').click():Xl("walk",ut),t&&Ku(t[0],t[1])};pe.akce.foto=()=>{O1().then(i=>Ra(`s2258-foto-${new Date().toISOString().slice(0,19).replace(/[T:]/g,"-")}.png`,i,"image/png")).catch(i=>alert(i.message))};pe.akce.ao=()=>{N1(),_n()};pe.akce["cam-shora"]=()=>Kr("shora");pe.akce["cam-izo"]=()=>Kr("izo");/[#&]tint(&|$)/.test(location.hash)&&(wt.vrstvy.tonovat=!0);be(!1);const[Wo,Sd]=location.hash.slice(1).split("&")[0].split("@");(Wo==="3d"||Wo==="walk")&&document.querySelector(`#tabs [data-view="${Wo}"]`).click();if(Sd){const i=Sd.split(",").map(Number);i.length===6&&i.every(isFinite)&&Ku(i.slice(0,3),i.slice(3))}export{Jg as $,sM as A,hn as B,Vt as C,nx as D,$t as E,cM as F,aM as G,uu as H,e_ as I,rM as J,oM as K,Ca as L,O_ as M,Da as N,me as O,vc as P,wi as Q,ti as R,He as S,tM as T,Xi as U,lt as V,Ke as W,Op as X,rc as Y,du as Z,lM as _,nM as a,Ar as a0,Dl as a1,hu as a2,Le as a3,Lr as a4,Dr as a5,Xr as a6,Zt as a7,Ti as a8,$r as a9,ni as aa,ii as ab,eM as b,uM as c,Gs as d,dM as e,Gt as f,L as g,Oh as h,hM as i,fM as j,iM as k,$i as l,eo as m,hp as n,Dn as o,$e as p,al as q,Wi as r,i_ as s,Ci as t,n_ as u,Yi as v,nn as w,Aa as x,oe as y,Xe as z};
