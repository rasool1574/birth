import {useState,useEffect,useRef} from 'react';import confetti from 'canvas-confetti';import {music} from './fx';import {cakeSvg} from './cake';
const colors=['#f3c66b','#f6a5b8','#fff4e6','#b76e4b'];
const boom=(o={})=>confetti({particleCount:120,spread:100,origin:{y:.65},colors,...o});
const fireworks=()=>[0,1,2,3,4].forEach(i=>setTimeout(()=>boom({particleCount:80,spread:360,startVelocity:28,origin:{x:.15+Math.random()*.7,y:.2+Math.random()*.3}}),i*400));
const wishes=[
['Santhosham','Un sirippu maari, un life la chinna chinna vishayangal kooda periya santhoshatha kondu varattum.'],
['Health','Nalla saapdu, nalla thoongu, un health ah konjam extra care pannu. Unna nee paathuko, Madam.'],
['Success','Nee edukkura effort ellam oru naal kandippa nalla result kudukkum. Un mela unakku nambikkai irukkanum.'],
['Peace','Evlo busy ah irundhaalum, un manasukku konjam nimmadhi kidaikkattum. Unakku thevaiyana calm days neraya varattum.'],
['Dreams','Nee aasai padra vishayangal ellam konjam konjama nijama aaganum. Give up pannama try pannite iru.'],
['Friendship','Namma rendu perukkum evlo work irundhaalum, pesi sirikka time mattum eppovum irukkattum.'],
['Laughter','Unakku sirikka reason thevaiye illa. Aana indha varusham sirikka reasons mattum neraya kidaikkattum.'],
['Sweetness','Life la konjam chocolate, konjam adventure, neraya happy moments irukkattum. Treat mattum marandhudaadha!'],
['Memories','Indha birthday year mudiyumbodhu, thirumbi paatha unakku pidicha memories neraya irukkanum.']
];
const brownies=[
'Indha slice unakku. Un sirippu mattum ippadiye irukkanum.',
'Un kooda irukkura simple moments kooda nalla memory aagidum.',
'Sila conversations ku reason thevai illa; pesinaale day better aagidum.',
'Unakku kashtama irundha sollu. Advice venumna sollu; illa summa kekkavum naan irukken.',
'Un kindness ah maathikaadha. Adhu dhaan unna nee aakkudhu.',
'Innum neraya laughs, random plans, and unforgettable memories namakku baaki irukku.',
'Best friend kidaikkaradhu luck. Adha appreciate panna theriyanum. Lucky to have you, Madam.',
'Kadaisi slice unakku dhaan... aana next time treat nee vaanganum!'
];
const bars=[
'Madam, konjam break edunga. Ella responsibility um ippo konjam wait pannattum.',
'Stress ah konjam side la vechidu. Indha small chocolate break unakkaga.',
'Unakku happy ah irukka reason thevai illa. Sometimes just enjoy the moment.',
'Chocolate share pannalaam... aana last piece pathi negotiation illa!'
];
const meows=[
'Meow! Madam, indha cat ah vida stubborn ah irukka mudiyuma? 😼',
'Purr... attitude full ah irukku, aana treat kudutha udane best friend!',
'Meow! Enna paakra? Birthday girl ku special attention venum pola!',
'Purr... teasing ellam oru pakkam. Un sirippu eppovum miss aaga koodadhu, Black Cat.'
];
const letter=`Hey Kavipriya! ❤️

Happy Birthday, Madam! 🎂
