'use strict';
/* Deutsch Trainer B2+ — versión 0.8: importación progresiva de vocabulario, archivos PDF locales y adjetivos. */
const STORAGE_KEY='deutsch_trainer_b2_v1';
const PDF_VOCAB_STARTER=[{"id":"pdf_adjective_gut","type":"adjective","de":"gut","es":"bueno / buena","level":"A1","positive":"gut","comparative":"besser","superlative":"am besten","forms":{"strong":{"Nom":{"m":"guter","n":"gutes","f":"gute","pl":"gute"},"Gen":{"m":"guten","n":"guten","f":"guter","pl":"guter"},"Dat":{"m":"gutem","n":"gutem","f":"guter","pl":"guten"},"Akk":{"m":"guten","n":"gutes","f":"gute","pl":"gute"}},"weak":{"Nom":{"m":"der gute","n":"das gute","f":"die gute","pl":"die guten"},"Gen":{"m":"des guten","n":"des guten","f":"der guten","pl":"der guten"},"Dat":{"m":"dem guten","n":"dem guten","f":"der guten","pl":"den guten"},"Akk":{"m":"den guten","n":"das gute","f":"die gute","pl":"die guten"}},"mixed":{"Nom":{"m":"ein guter","n":"ein gutes","f":"eine gute","pl":"keine guten"},"Gen":{"m":"eines guten","n":"eines guten","f":"einer guten","pl":"keiner guten"},"Dat":{"m":"einem guten","n":"einem guten","f":"einer guten","pl":"keinen guten"},"Akk":{"m":"einen guten","n":"ein gutes","f":"eine gute","pl":"keine guten"}}},"source":"gut.pdf · Netzverb (CC BY-SA 4.0)","sourceURL":"https://www.verbformen.es/declinacion/adjetivos/gut.htm","license":"CC BY-SA 4.0","sourceNotes":"Traducción añadida para entrenamiento; tablas de declinación del PDF."},{"id":"pdf_noun_elektrofahrrad","type":"noun","de":"das Elektrofahrrad","es":"la bicicleta eléctrica","level":"C2","singular":"Elektrofahrrad","gender":"n","plural":"Elektrofahrräder","genitive":"Elektrofahrrads","genitiveAlternatives":["Elektrofahrrades"],"dativeSingularAlternatives":["Elektrofahrrade"],"dativePlural":"Elektrofahrrädern","adjective":"gut","source":"Elektrofahrrad.pdf · Netzverb (CC BY-SA 4.0)","sourceURL":"https://www.verbformen.es/declinacion/sustantivos/Elektrofahrrad.htm","license":"CC BY-SA 4.0","sourceNotes":"El adjetivo gut se combina con el sustantivo para practicar; no aparece en su PDF."}];
const PRONOUNS=['ich','du','er / sie / es','wir','ihr','sie / Sie'];
const CASES=[['Nom','Nominativ'],['Akk','Akkusativ'],['Dat','Dativ'],['Gen','Genitiv']];
const MODULES={
 verb:{label:'Verbos',icon:'↻',description:'Presente, Perfekt, reflexivos y preposiciones',short:'Conjugación completa'},
 noun:{label:'Declinaciones',icon:'Aa',description:'Adjetivos, sustantivos, artículos y singular/plural',short:'Incluye 48 formas de adjetivos'},
 connector:{label:'Conectores',icon:'⇢',description:'Significado y orden en la oración',short:'B1–B2+'},
 preposition:{label:'Preposiciones',icon:'◈',description:'Construcciones y casos (sin límite fijo)',short:'Verbos con preposición'},
 satzbau:{label:'Satzbau',icon:'⇄',description:'Orden de palabras y verbos',short:'Construir oraciones'},
 bausteine:{label:'Sprachbausteine',icon:'▦',description:'Completar textos como en TELC B2',short:'Huecos en contexto'},
 grammar:{label:'Grammatik intensiv',icon:'§',description:'Pasiva, Konjunktiv, relativos y casos',short:'Gramática B2'},
 reading:{label:'Leseverstehen · PDF',icon:'▣',description:'Leer un PDF y escribir lo que entendiste',short:'PDF y resumen'},
 writing:{label:'Schreiben TELC B2',icon:'✉',description:'Cartas de reclamación y evaluación',short:'Beschwerdebrief'},
 listening:{label:'Hörverstehen',icon:'♫',description:'Escuchar y responder preguntas',short:'Audio y comprensión'},
 speaking:{label:'Sprechen',icon:'◉',description:'Grabar tus respuestas y practicar',short:'Producción oral'},
 errors:{label:'Mis errores',icon:'◎',description:'Repetir lo que te resultó difícil',short:'Refuerzo personalizado'}
};
const SEED=[
 {id:'v_erholen',type:'verb',de:'sich erholen',es:'recuperarse / descansar',infinitive:'sich erholen',present:['erhole mich','erholst dich','erholt sich','erholen uns','erholt euch','erholen sich'],reflexive:'Sí',auxiliary:'haben',participle:'erholt',preposition:'von',case:'Dativ',example:'Ich erhole mich von der Arbeit.',source:'Conversaciones y carta TELC B2'},
 {id:'v_beschweren',type:'verb',de:'sich beschweren',es:'quejarse',infinitive:'sich beschweren',present:['beschwere mich','beschwerst dich','beschwert sich','beschweren uns','beschwert euch','beschweren sich'],reflexive:'Sí',auxiliary:'haben',participle:'beschwert',preposition:'über',case:'Akkusativ',prepositions:[{preposition:'über',case:'Akkusativ',usage:'¿de qué te quejas?'},{preposition:'bei',case:'Dativ',usage:'¿ante quién te quejas?'}],example:'Ich beschwere mich beim Hotelmanager über den Lärm.',source:'Carta de reclamación TELC B2'},
 {id:'v_bewerben',type:'verb',de:'sich bewerben',es:'postularse / solicitar un puesto',infinitive:'sich bewerben',present:['bewerbe mich','bewirbst dich','bewirbt sich','bewerben uns','bewerbt euch','bewerben sich'],reflexive:'Sí',auxiliary:'haben',participle:'beworben',preposition:'um',case:'Akkusativ',prepositions:[{preposition:'um',case:'Akkusativ',usage:'puesto solicitado'},{preposition:'bei',case:'Dativ',usage:'empresa a la que te diriges'}],example:'Ich bewerbe mich bei einer Firma um eine Stelle.',source:'Consultas de vocabulario'},
 {id:'v_ankommen',type:'verb',de:'ankommen',es:'llegar',infinitive:'ankommen',present:['komme an','kommst an','kommt an','kommen an','kommt an','kommen an'],reflexive:'No',auxiliary:'sein',participle:'angekommen',preposition:'—',case:'Ninguno',example:'Der Zug kommt spät an.',source:'Consultas de vocabulario'},
 {id:'v_teilnehmen',type:'verb',de:'teilnehmen',es:'participar',infinitive:'teilnehmen',present:['nehme teil','nimmst teil','nimmt teil','nehmen teil','nehmt teil','nehmen teil'],reflexive:'No',auxiliary:'haben',participle:'teilgenommen',preposition:'an',case:'Dativ',example:'Ich nehme an einem Deutschkurs teil.',source:'Verbos con preposición'},
 {id:'v_verzichten',type:'verb',de:'verzichten',es:'renunciar / prescindir',infinitive:'verzichten',present:['verzichte','verzichtest','verzichtet','verzichten','verzichtet','verzichten'],reflexive:'No',auxiliary:'haben',participle:'verzichtet',preposition:'auf',case:'Akkusativ',example:'Ich verzichte auf Zucker.',source:'Verbos con preposición'},
 {id:'v_freuen',type:'verb',de:'sich freuen',es:'alegrarse / esperar con ilusión',infinitive:'sich freuen',present:['freue mich','freust dich','freut sich','freuen uns','freut euch','freuen sich'],reflexive:'Sí',auxiliary:'haben',participle:'gefreut',preposition:'auf',case:'Akkusativ',prepositions:[{preposition:'auf',case:'Akkusativ',usage:'algo futuro que esperas'},{preposition:'über',case:'Akkusativ',usage:'algo actual o ya sucedido'}],example:'Ich freue mich auf die Ferien und über das Geschenk.',source:'Consultas de vocabulario'},
 {id:'v_bitten',type:'verb',de:'bitten',es:'pedir / solicitar',infinitive:'bitten',present:['bitte','bittest','bittet','bitten','bittet','bitten'],reflexive:'No',auxiliary:'haben',participle:'gebeten',preposition:'um',case:'Akkusativ',example:'Ich bitte um Hilfe.',source:'Verbos con preposición'},
 {id:'n_haus',type:'noun',de:'das Haus',es:'la casa bonita',singular:'Haus',gender:'n',plural:'Häuser',genitive:'Hauses',dativePlural:'Häusern',adjective:'schön',source:'Entrenador de declinaciones'},
 {id:'n_buch',type:'noun',de:'das Buch',es:'el libro entretenido',singular:'Buch',gender:'n',plural:'Bücher',genitive:'Buches',dativePlural:'Büchern',adjective:'unterhaltsam',source:'Entrenador de declinaciones'},
 {id:'n_stuhl',type:'noun',de:'der Stuhl',es:'la silla moderna (en alemán: der Stuhl)',singular:'Stuhl',gender:'m',plural:'Stühle',genitive:'Stuhls',dativePlural:'Stühlen',adjective:'modern',source:'Entrenador de declinaciones'},
 {id:'n_teller',type:'noun',de:'der Teller',es:'el plato de alta calidad',singular:'Teller',gender:'m',plural:'Teller',genitive:'Tellers',dativePlural:'Tellern',adjective:'hochwertig',source:'Entrenador de declinaciones'},
 {id:'n_hose',type:'noun',de:'die Hose',es:'el pantalón extraño',singular:'Hose',gender:'f',plural:'Hosen',genitive:'Hose',dativePlural:'Hosen',adjective:'ungewöhnlich',source:'Entrenador de declinaciones'},
 {id:'n_schrank',type:'noun',de:'der Schrank',es:'el armario viejo',singular:'Schrank',gender:'m',plural:'Schränke',genitive:'Schranks',dativePlural:'Schränken',adjective:'alt',source:'Consultas de vocabulario'},
 {id:'n_zimmer',type:'noun',de:'das Zimmer',es:'la habitación acogedora',singular:'Zimmer',gender:'n',plural:'Zimmer',genitive:'Zimmers',dativePlural:'Zimmern',adjective:'gemütlich',source:'Consultas de vocabulario'},
 {id:'n_wohnung',type:'noun',de:'die Wohnung',es:'el piso moderno',singular:'Wohnung',gender:'f',plural:'Wohnungen',genitive:'Wohnung',dativePlural:'Wohnungen',adjective:'modern',source:'Entrenador de declinaciones'},
 {id:'c_weil',type:'connector',de:'weil',es:'porque',sentence:'Ich schreibe eine Beschwerde, ___ das Zimmer laut war.',answer:'weil',alternatives:['da'],kind:'Subordinante: verbo conjugado al final.',source:'Carta TELC B2'},
 {id:'c_obwohl',type:'connector',de:'obwohl',es:'aunque',sentence:'___ das Hotel ruhige Zimmer versprochen hatte, war es sehr laut.',answer:'obwohl',kind:'Concesivo subordinante: verbo al final de su oración.',source:'Carta TELC B2'},
 {id:'c_deshalb',type:'connector',de:'deshalb',es:'por eso',sentence:'Die Baustelle war sehr laut. ___ konnte ich nicht schlafen.',answer:'deshalb',alternatives:['deswegen','daher'],kind:'Adverbio conector: ocupa posición 1 y el verbo va en posición 2.',source:'Conectores B2'},
 {id:'c_damit',type:'connector',de:'damit',es:'para que',sentence:'Ich lerne täglich, ___ ich die B2-Prüfung bestehe.',answer:'damit',kind:'Final subordinante: verbo conjugado al final.',source:'Conectores B2'},
 {id:'c_bevor',type:'connector',de:'bevor',es:'antes de que',sentence:'Ich prüfe die Rechnung, ___ ich sie bezahle.',answer:'bevor',kind:'Temporal subordinante: acción posterior en la subordinada.',source:'Conectores B2'},
 {id:'c_trotzdem',type:'connector',de:'trotzdem',es:'sin embargo / aun así',sentence:'Er war sehr müde. ___ hat er weitergelernt.',answer:'trotzdem',alternatives:['dennoch'],kind:'Adverbio conector concesivo, verbo en posición 2.',source:'Conectores B2'},
 {id:'c_sodass',type:'connector',de:'sodass',es:'de modo que',sentence:'Er hat sehr regelmäßig gelernt, ___ er seine Grammatik deutlich verbessert hat.',answer:'sodass',alternatives:['so dass'],kind:'Consecutivo subordinante: indica resultado.',source:'Conectores B2'},
 {id:'c_als',type:'connector',de:'als',es:'cuando (pasado único)',sentence:'___ ich gestern im Hotel ankam, war mein Zimmer noch nicht fertig.',answer:'als',kind:'Temporal: acontecimiento único en el pasado.',source:'Conectores B2'},
 {id:'p_beschweren',type:'preposition',de:'sich beschweren',es:'quejarse de algo',sentence:'Ich beschwere mich ___ den Lärm.',preposition:'über',case:'Akkusativ',source:'Verbos con preposiciones'},
 {id:'p_beschweren_bei',type:'preposition',de:'sich beschweren bei',es:'quejarse ante una persona o institución',sentence:'Ich beschwere mich ___ dem Kundenservice.',preposition:'bei',case:'Dativ',source:'Dos preposiciones de sich beschweren'},
 {id:'p_bewerben_bei',type:'preposition',de:'sich bewerben bei',es:'presentar candidatura en una empresa',sentence:'Ich bewerbe mich ___ einer Firma.',preposition:'bei',case:'Dativ',source:'Dos preposiciones de sich bewerben'},
 {id:'p_freuen_ueber',type:'preposition',de:'sich freuen über',es:'alegrarse por algo actual o ya sucedido',sentence:'Ich freue mich ___ dein Geschenk.',preposition:'über',case:'Akkusativ',source:'Dos preposiciones de sich freuen'},
 {id:'p_erholen',type:'preposition',de:'sich erholen',es:'recuperarse de algo',sentence:'Ich erhole mich ___ der Arbeit.',preposition:'von',case:'Dativ',source:'Verbos con preposiciones'},
 {id:'p_bitten',type:'preposition',de:'bitten',es:'pedir algo',sentence:'Ich bitte Sie ___ eine Antwort.',preposition:'um',case:'Akkusativ',source:'Verbos con preposiciones'},
 {id:'p_teilnehmen',type:'preposition',de:'teilnehmen',es:'participar en algo',sentence:'Wir nehmen ___ dem Kurs teil.',preposition:'an',case:'Dativ',source:'Verbos con preposiciones'},
 {id:'p_verzichten',type:'preposition',de:'verzichten',es:'prescindir de algo',sentence:'Er verzichtet ___ Zucker.',preposition:'auf',case:'Akkusativ',source:'Verbos con preposiciones'},
 {id:'p_zweifeln',type:'preposition',de:'zweifeln',es:'dudar de algo',sentence:'Ich zweifle ___ seiner Aussage.',preposition:'an',case:'Dativ',source:'Verbos con preposiciones'},
 {id:'p_beziehen',type:'preposition',de:'sich beziehen',es:'referirse a algo',sentence:'Ich beziehe mich ___ Ihre E-Mail.',preposition:'auf',case:'Akkusativ',source:'Verbos con preposiciones'},
 {id:'p_bestehen',type:'preposition',de:'bestehen',es:'insistir en algo',sentence:'Sie besteht ___ einer schriftlichen Antwort.',preposition:'auf',case:'Dativ',source:'Verbos con preposiciones'},
 {id:'p_wenden',type:'preposition',de:'sich wenden',es:'dirigirse a alguien',sentence:'Bitte wenden Sie sich ___ den Kundenservice.',preposition:'an',case:'Akkusativ',source:'Verbos con preposiciones'},
 {id:'p_aergern',type:'preposition',de:'sich ärgern',es:'enfadarse por algo',sentence:'Wir ärgern uns ___ den Fehler.',preposition:'über',case:'Akkusativ',source:'Verbos con preposiciones'},
 {id:'pending_erholung',type:'pending',de:'die Erholung',es:'el descanso / la recuperación',source:'Vocabulario consultado'},
 {id:'pending_nachspeise',type:'pending',de:'die Nachspeise',es:'el postre',source:'Vocabulario consultado'},
 {id:'pending_komfort',type:'pending',de:'der Komfort',es:'la comodidad',source:'Vocabulario consultado'},
 {id:'pending_fehler',type:'pending',de:'der Fehler',es:'el error',source:'Vocabulario consultado'}
];
const REQUIRED_PREPS=[{"id":"p_sicher_001","type":"preposition","de":"abhängen","es":"depender","prepositions":[{"preposition":"von","case":"Dativ","usage":"algo de lo que depende"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_002","type":"preposition","de":"abstimmen","es":"votar sobre","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"tema de la votación"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_003","type":"preposition","de":"achten","es":"prestar atención","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"objeto de atención"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_004","type":"preposition","de":"anfangen","es":"empezar","prepositions":[{"preposition":"mit","case":"Dativ","usage":"actividad con la que se empieza"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_005","type":"preposition","de":"ankommen","es":"depender de algo","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"lo decisivo"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_006","type":"preposition","de":"antworten","es":"responder","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"mensaje o pregunta"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_007","type":"preposition","de":"arbeiten","es":"trabajar en","prepositions":[{"preposition":"an","case":"Dativ","usage":"trabajo o proyecto"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_008","type":"preposition","de":"sich ärgern","es":"enfadarse / molestarse","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"motivo del enfado"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_009","type":"preposition","de":"auffordern","es":"instar / invitar a hacer algo","prepositions":[{"preposition":"zu","case":"Dativ","usage":"acción solicitada"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_010","type":"preposition","de":"aufhören","es":"dejar de hacer algo","prepositions":[{"preposition":"mit","case":"Dativ","usage":"actividad que se abandona"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_011","type":"preposition","de":"aufklären","es":"informar / esclarecer","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"tema de la explicación"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_012","type":"preposition","de":"aufpassen","es":"vigilar / prestar atención","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"persona o cosa vigilada"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_013","type":"preposition","de":"sich aufregen","es":"alterarse / enfadarse","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"motivo"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_014","type":"preposition","de":"ausgeben","es":"gastar dinero","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"en qué se gasta"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_015","type":"preposition","de":"sich bedanken","es":"agradecer","prepositions":[{"preposition":"bei","case":"Dativ","usage":"persona a la que se agradece"},{"preposition":"für","case":"Akkusativ","usage":"motivo del agradecimiento"}],"source":"Sicher! B1+, p. 112","example":"Ich bedanke mich bei dir für deine Hilfe.","sentence":"___"},{"id":"p_sicher_016","type":"preposition","de":"beginnen","es":"comenzar","prepositions":[{"preposition":"mit","case":"Dativ","usage":"actividad inicial"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_017","type":"preposition","de":"sich bemühen","es":"esforzarse por conseguir","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"objetivo"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_018","type":"preposition","de":"berichten","es":"informar / relatar","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"tema de la noticia"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_019","type":"preposition","de":"sich beschäftigen","es":"ocuparse de algo","prepositions":[{"preposition":"mit","case":"Dativ","usage":"asunto del que se ocupa"}],"source":"Sicher! B1+, p. 112","sentence":"___"},{"id":"p_sicher_020","type":"preposition","de":"sich beschweren","es":"quejarse","prepositions":[{"preposition":"bei","case":"Dativ","usage":"persona ante la que se presenta la queja"},{"preposition":"über","case":"Akkusativ","usage":"motivo de la queja"}],"source":"Sicher! B1+, p. 112","example":"Ich beschwere mich beim Kundenservice über die Rechnung.","sentence":"___"},{"id":"p_sicher_021","type":"preposition","de":"bestehen","es":"consistir / componerse","prepositions":[{"preposition":"aus","case":"Dativ","usage":"componentes"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_022","type":"preposition","de":"sich beteiligen","es":"participar","prepositions":[{"preposition":"an","case":"Dativ","usage":"actividad"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_023","type":"preposition","de":"sich bewerben","es":"postularse / solicitar","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"puesto solicitado"}],"source":"Sicher! B1+, p. 113","example":"Ich bewerbe mich um eine Stelle.","sentence":"___"},{"id":"p_sicher_024","type":"preposition","de":"sich beziehen","es":"referirse","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"asunto mencionado"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_025","type":"preposition","de":"bitten","es":"pedir / solicitar","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"petición"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_026","type":"preposition","de":"danken","es":"agradecer","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"motivo del agradecimiento"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_027","type":"preposition","de":"denken","es":"pensar","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"persona o cosa pensada"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_028","type":"preposition","de":"diskutieren","es":"debatir","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona con quien se debate"},{"preposition":"über","case":"Akkusativ","usage":"tema del debate"}],"source":"Sicher! B1+, p. 113","example":"Wir diskutieren mit den Kollegen über das Projekt.","sentence":"___"},{"id":"p_sicher_029","type":"preposition","de":"sich drehen","es":"girar / tratarse de","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"tema central"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_030","type":"preposition","de":"einladen","es":"invitar","prepositions":[{"preposition":"zu","case":"Dativ","usage":"evento o actividad"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_031","type":"preposition","de":"sich einigen","es":"ponerse de acuerdo","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"acuerdo alcanzado"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_032","type":"preposition","de":"sich einsetzen","es":"comprometerse / defender","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"causa defendida"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_033","type":"preposition","de":"sich entscheiden","es":"decidirse","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"opción elegida"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_034","type":"preposition","de":"sich entschuldigen","es":"disculparse","prepositions":[{"preposition":"bei","case":"Dativ","usage":"persona ante la que se disculpa"},{"preposition":"für","case":"Akkusativ","usage":"motivo de la disculpa"}],"source":"Sicher! B1+, p. 113","example":"Ich entschuldige mich bei meiner Nachbarin für den Lärm.","sentence":"___"},{"id":"p_sicher_035","type":"preposition","de":"erfahren","es":"enterarse / saber de","prepositions":[{"preposition":"von","case":"Dativ","usage":"información recibida"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_036","type":"preposition","de":"sich erholen","es":"recuperarse / descansar","prepositions":[{"preposition":"von","case":"Dativ","usage":"aquello de lo que se recupera"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_037","type":"preposition","de":"sich erinnern","es":"acordarse / recordar","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"recuerdo"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_038","type":"preposition","de":"erkennen","es":"reconocer por algo","prepositions":[{"preposition":"an","case":"Dativ","usage":"característica que permite reconocer"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_039","type":"preposition","de":"sich erkundigen","es":"informarse / preguntar","prepositions":[{"preposition":"bei","case":"Dativ","usage":"persona consultada"},{"preposition":"nach","case":"Dativ","usage":"información solicitada"}],"source":"Sicher! B1+, p. 113","example":"Ich erkundige mich bei der Schule nach dem Kurs.","sentence":"___"},{"id":"p_sicher_040","type":"preposition","de":"erschrecken","es":"asustarse / sobresaltarse","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"causa de la sorpresa"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_041","type":"preposition","de":"erzählen","es":"contar / hablar","prepositions":[{"preposition":"von","case":"Dativ","usage":"asunto de que se habla"},{"preposition":"über","case":"Akkusativ","usage":"tema del relato"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_042","type":"preposition","de":"fehlen","es":"faltar / carecer","prepositions":[{"preposition":"an","case":"Dativ","usage":"cosa que falta"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_043","type":"preposition","de":"fragen","es":"preguntar","prepositions":[{"preposition":"nach","case":"Dativ","usage":"información buscada"}],"source":"Sicher! B1+, p. 113","sentence":"___"},{"id":"p_sicher_044","type":"preposition","de":"sich freuen","es":"alegrarse / esperar con ilusión","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"acontecimiento futuro"},{"preposition":"über","case":"Akkusativ","usage":"hecho presente o pasado"}],"source":"Sicher! B1+, p. 114","example":"Ich freue mich auf das Wochenende und über deine Nachricht.","sentence":"___"},{"id":"p_sicher_045","type":"preposition","de":"führen","es":"conducir / llevar a","prepositions":[{"preposition":"zu","case":"Dativ","usage":"resultado"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_046","type":"preposition","de":"sich fürchten","es":"tener miedo","prepositions":[{"preposition":"vor","case":"Dativ","usage":"objeto del miedo"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_047","type":"preposition","de":"gehen","es":"tratarse de","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"tema: es geht um"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_048","type":"preposition","de":"gehören","es":"pertenecer","prepositions":[{"preposition":"zu","case":"Dativ","usage":"grupo o categoría"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_049","type":"preposition","de":"gelten","es":"considerarse como","prepositions":[{"preposition":"als","case":"Nominativ","usage":"rol o categoría"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_050","type":"preposition","de":"sich gewöhnen","es":"acostumbrarse","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"nueva situación"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_051","type":"preposition","de":"glauben","es":"creer","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"idea o persona"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_052","type":"preposition","de":"gratulieren","es":"felicitar","prepositions":[{"preposition":"zu","case":"Dativ","usage":"ocasión o logro"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_053","type":"preposition","de":"halten","es":"considerar / creer que es","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"consideración u opinión"},{"preposition":"von","case":"Dativ","usage":"valoración"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_054","type":"preposition","de":"sich halten","es":"atenerse / cumplir","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"regla o acuerdo"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_055","type":"preposition","de":"es handelt sich","es":"tratarse de","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"tema del que se trata"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_056","type":"preposition","de":"handeln","es":"tratar sobre","prepositions":[{"preposition":"von","case":"Dativ","usage":"tema de una narración"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_057","type":"preposition","de":"helfen","es":"ayudar","prepositions":[{"preposition":"bei","case":"Dativ","usage":"actividad en la que se ayuda"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_058","type":"preposition","de":"hindern","es":"impedir / obstaculizar","prepositions":[{"preposition":"an","case":"Dativ","usage":"actividad impedida"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_059","type":"preposition","de":"hinweisen","es":"señalar / advertir","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"asunto indicado"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_060","type":"preposition","de":"hoffen","es":"tener esperanza","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"lo que se espera"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_061","type":"preposition","de":"hören","es":"tener noticias / oír hablar","prepositions":[{"preposition":"von","case":"Dativ","usage":"persona o asunto"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_062","type":"preposition","de":"impfen","es":"vacunar","prepositions":[{"preposition":"gegen","case":"Akkusativ","usage":"enfermedad"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_063","type":"preposition","de":"sich informieren","es":"informarse","prepositions":[{"preposition":"bei","case":"Dativ","usage":"fuente consultada"},{"preposition":"über","case":"Akkusativ","usage":"tema de información"}],"source":"Sicher! B1+, p. 114","example":"Ich informiere mich bei der Behörde über die Voraussetzungen.","sentence":"___"},{"id":"p_sicher_064","type":"preposition","de":"sich interessieren","es":"interesarse","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"objeto de interés"}],"source":"Sicher! B1+, p. 114","sentence":"___"},{"id":"p_sicher_065","type":"preposition","de":"kämpfen","es":"luchar","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"causa que se defiende"},{"preposition":"gegen","case":"Akkusativ","usage":"aquello contra lo que se lucha"}],"source":"Sicher! B1+, p. 114, 115","sentence":"___"},{"id":"p_sicher_066","type":"preposition","de":"klagen","es":"quejarse / lamentarse","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"motivo de queja"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_067","type":"preposition","de":"kommen","es":"llegar a una idea","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"idea"},{"preposition":"zu","case":"Dativ","usage":"resultado"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_068","type":"preposition","de":"sich konzentrieren","es":"concentrarse","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"objetivo de atención"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_069","type":"preposition","de":"sich kümmern","es":"ocuparse / cuidar","prepositions":[{"preposition":"um","case":"Akkusativ","usage":"persona o asunto"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_070","type":"preposition","de":"lachen","es":"reírse","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"motivo"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_071","type":"preposition","de":"leiden","es":"sufrir / padecer","prepositions":[{"preposition":"an","case":"Dativ","usage":"enfermedad"},{"preposition":"unter","case":"Dativ","usage":"situación o persona que perjudica"}],"source":"Sicher! B1+, p. 115","example":"Sie leidet unter dem Wetter.","sentence":"___"},{"id":"p_sicher_072","type":"preposition","de":"liegen","es":"deberse a / depender","prepositions":[{"preposition":"an","case":"Dativ","usage":"causa"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_073","type":"preposition","de":"nachdenken","es":"reflexionar","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"tema de reflexión"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_074","type":"preposition","de":"protestieren","es":"protestar","prepositions":[{"preposition":"gegen","case":"Akkusativ","usage":"objeto de la protesta"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_075","type":"preposition","de":"reagieren","es":"reaccionar","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"estímulo"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_076","type":"preposition","de":"rechnen","es":"contar / calcular con","prepositions":[{"preposition":"mit","case":"Dativ","usage":"hecho previsto"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_077","type":"preposition","de":"reden","es":"hablar","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"tema del que se habla"},{"preposition":"von","case":"Dativ","usage":"tema del que se habla"}],"source":"Sicher! B1+, p. 115","example":"Wir reden über die Prüfung und von unseren Plänen.","sentence":"___"},{"id":"p_sicher_078","type":"preposition","de":"riechen","es":"oler a","prepositions":[{"preposition":"nach","case":"Dativ","usage":"olor"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_079","type":"preposition","de":"schicken","es":"enviar","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"dirección o destinatario"},{"preposition":"zu","case":"Dativ","usage":"persona o destino"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_080","type":"preposition","de":"schimpfen","es":"reñir / protestar","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"objeto de la crítica"},{"preposition":"über","case":"Akkusativ","usage":"tema de la crítica"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_081","type":"preposition","de":"schmecken","es":"saber a","prepositions":[{"preposition":"nach","case":"Dativ","usage":"sabor"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_082","type":"preposition","de":"schreiben","es":"escribir","prepositions":[{"preposition":"an","case":"Akkusativ","usage":"destinatario"}],"source":"Sicher! B1+, p. 115","sentence":"___"},{"id":"p_sicher_083","type":"preposition","de":"schützen / sich schützen","es":"proteger(se)","prepositions":[{"preposition":"gegen","case":"Akkusativ","usage":"peligro del que se protege"},{"preposition":"vor","case":"Dativ","usage":"peligro del que se protege"}],"source":"Sicher! B1+, p. 116","example":"Wir schützen uns vor der Kälte.","sentence":"___"},{"id":"p_sicher_084","type":"preposition","de":"sehen","es":"mirar / comprobar","prepositions":[{"preposition":"nach","case":"Dativ","usage":"persona o cosa revisada"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_085","type":"preposition","de":"sein","es":"estar a favor","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"algo que se apoya"},{"preposition":"gegen","case":"Akkusativ","usage":"algo a lo que se opone"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_086","type":"preposition","de":"sorgen","es":"ocuparse / velar","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"persona o cosa por la que se vela"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_087","type":"preposition","de":"sprechen","es":"hablar","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona con quien se habla"},{"preposition":"über","case":"Akkusativ","usage":"tema de conversación"}],"source":"Sicher! B1+, p. 116","example":"Ich spreche mit meiner Lehrerin über die Prüfung.","sentence":"___"},{"id":"p_sicher_088","type":"preposition","de":"sterben","es":"morir de","prepositions":[{"preposition":"an","case":"Dativ","usage":"causa de muerte"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_089","type":"preposition","de":"stimmen","es":"votar a favor","prepositions":[{"preposition":"für","case":"Akkusativ","usage":"propuesta apoyada"},{"preposition":"gegen","case":"Akkusativ","usage":"propuesta rechazada"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_090","type":"preposition","de":"streiten","es":"discutir / pelear","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona con quien se discute"},{"preposition":"über","case":"Akkusativ","usage":"tema de la discusión"}],"source":"Sicher! B1+, p. 116","example":"Sie streiten mit ihrem Bruder über das Fahrrad.","sentence":"___"},{"id":"p_sicher_091","type":"preposition","de":"teilnehmen","es":"participar","prepositions":[{"preposition":"an","case":"Dativ","usage":"actividad"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_092","type":"preposition","de":"telefonieren","es":"hablar por teléfono","prepositions":[{"preposition":"mit","case":"Dativ","usage":"interlocutor"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_093","type":"preposition","de":"träumen","es":"soñar","prepositions":[{"preposition":"von","case":"Dativ","usage":"sueño"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_094","type":"preposition","de":"sich treffen","es":"quedar / encontrarse","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona con quien se queda"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_095","type":"preposition","de":"sich trennen","es":"separarse","prepositions":[{"preposition":"von","case":"Dativ","usage":"persona o cosa"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_096","type":"preposition","de":"überreden","es":"persuadir","prepositions":[{"preposition":"zu","case":"Dativ","usage":"acción propuesta"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_097","type":"preposition","de":"überzeugen","es":"convencer","prepositions":[{"preposition":"von","case":"Dativ","usage":"idea convincente"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_098","type":"preposition","de":"sich unterhalten","es":"conversar","prepositions":[{"preposition":"mit","case":"Dativ","usage":"interlocutor"},{"preposition":"über","case":"Akkusativ","usage":"tema"}],"source":"Sicher! B1+, p. 116","example":"Wir unterhalten uns mit Freunden über das Buch.","sentence":"___"},{"id":"p_sicher_099","type":"preposition","de":"sich unterscheiden","es":"diferenciarse","prepositions":[{"preposition":"von","case":"Dativ","usage":"punto de comparación"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_100","type":"preposition","de":"sich verabreden","es":"quedar con alguien","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_101","type":"preposition","de":"sich verabschieden","es":"despedirse","prepositions":[{"preposition":"von","case":"Dativ","usage":"persona"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_102","type":"preposition","de":"vergleichen","es":"comparar","prepositions":[{"preposition":"mit","case":"Dativ","usage":"objeto comparado"}],"source":"Sicher! B1+, p. 116","sentence":"___"},{"id":"p_sicher_103","type":"preposition","de":"sich verlassen","es":"confiar","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"persona o cosa en la que se confía"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_104","type":"preposition","de":"sich verlieben","es":"enamorarse","prepositions":[{"preposition":"in","case":"Akkusativ","usage":"persona de quien se enamora"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_105","type":"preposition","de":"sich verstehen","es":"llevarse bien","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_106","type":"preposition","de":"verstehen","es":"entender del tema","prepositions":[{"preposition":"von","case":"Dativ","usage":"ámbito de conocimiento"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_107","type":"preposition","de":"sich vorbereiten","es":"prepararse","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"examen o acontecimiento"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_108","type":"preposition","de":"warnen","es":"advertir","prepositions":[{"preposition":"vor","case":"Dativ","usage":"riesgo"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_109","type":"preposition","de":"warten","es":"esperar","prepositions":[{"preposition":"auf","case":"Akkusativ","usage":"persona o acontecimiento"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_110","type":"preposition","de":"werden","es":"convertirse","prepositions":[{"preposition":"zu","case":"Dativ","usage":"nueva condición"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_111","type":"preposition","de":"wissen","es":"saber / tener noticias","prepositions":[{"preposition":"von","case":"Dativ","usage":"asunto del que se sabe"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_112","type":"preposition","de":"sich wundern","es":"sorprenderse","prepositions":[{"preposition":"über","case":"Akkusativ","usage":"motivo de sorpresa"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_113","type":"preposition","de":"zurechtkommen","es":"arreglárselas","prepositions":[{"preposition":"mit","case":"Dativ","usage":"persona o situación"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_114","type":"preposition","de":"zuschauen / zusehen","es":"observar / mirar","prepositions":[{"preposition":"bei","case":"Dativ","usage":"actividad observada"}],"source":"Sicher! B1+, p. 117","sentence":"___"},{"id":"p_sicher_115","type":"preposition","de":"zweifeln","es":"dudar","prepositions":[{"preposition":"an","case":"Dativ","usage":"aquello de lo que se duda"}],"source":"Sicher! B1+, p. 117","sentence":"___"}];
const EXTRA_SEED=[
 {id:'sb_1',type:'satzbau',de:'Ordena la oración',es:'Antes de mudarme, le pedí ayuda a mi vecino.',words:'bevor / ich / umziehe / bitte / ich / meinen Nachbarn / um Hilfe',answer:'Bevor ich umziehe, bitte ich meinen Nachbarn um Hilfe.',kind:'Con bevor, el verbo de la subordinada va al final; en la principal hay inversión.'},
 {id:'sb_2',type:'satzbau',de:'Ordena la oración',es:'Aunque estaba cansado, me ayudó.',words:'obwohl / er / müde / war / hat / er / mir / geholfen',answer:'Obwohl er müde war, hat er mir geholfen.',kind:'En la principal que sigue a la subordinada, el verbo ocupa la segunda posición.'},
 {id:'sb_3',type:'satzbau',de:'Ordena la oración',es:'Ayer compré un armario nuevo.',words:'ich / habe / gestern / einen neuen Schrank / gekauft',answer:'Ich habe gestern einen neuen Schrank gekauft.',kind:'Perfekt: auxiliar en posición 2, participio al final.'},
 {id:'sb_4',type:'satzbau',de:'Ordena la oración',es:'Si lo hubiera sabido, habría tomado el ascensor.',words:'wenn / ich / das / gewusst / hätte / hätte / ich / den Aufzug / genommen',answer:'Wenn ich das gewusst hätte, hätte ich den Aufzug genommen.',kind:'Konjunktiv II del pasado con hätte + Partizip II.'},
 {id:'sb_5',type:'satzbau',de:'Ordena la oración',es:'A pesar del ruido, pude dormir.',words:'trotz / des Lärms / konnte / ich / schlafen',answer:'Trotz des Lärms konnte ich schlafen.',kind:'Trotz suele regir genitivo.'},
 {id:'sb_6',type:'satzbau',de:'Ordena la oración',es:'El hotel prometió que todas las habitaciones eran tranquilas.',words:'das Hotel / versprach / dass / alle Zimmer / ruhig / waren',answer:'Das Hotel versprach, dass alle Zimmer ruhig waren.',kind:'Dass introduce subordinada: verbo al final.'},
 {id:'sb_7',type:'satzbau',de:'Ordena la oración',es:'El cliente al que escribí no respondió.',words:'der Kunde / dem / ich / geschrieben / habe / hat / nicht / geantwortet',answer:'Der Kunde, dem ich geschrieben habe, hat nicht geantwortet.',kind:'Relativpronomen en dativo por schreiben + Dativ.'},
 {id:'sb_8',type:'satzbau',de:'Ordena la oración',es:'Estudio alemán para trabajar mejor.',words:'ich / lerne / Deutsch / um / besser / arbeiten / zu / können',answer:'Ich lerne Deutsch, um besser arbeiten zu können.',kind:'Um ... zu + Infinitiv, con können al final.'},
 {id:'sp_1',type:'bausteine',de:'Completar texto',es:'porque',sentence:'Ich habe mich beschwert, ___ das Zimmer laut war.',answer:'weil',alternatives:['da'],kind:'Weil / da introducen subordinada.'},
 {id:'sp_2',type:'bausteine',de:'Completar texto',es:'a pesar de',sentence:'___ des schlechten Wetters sind wir spazieren gegangen.',answer:'trotz',kind:'Trotz + Genitiv.'},
 {id:'sp_3',type:'bausteine',de:'Completar texto',es:'ante / en',sentence:'Ich habe mich ___ der Rezeption beschwert.',answer:'bei',kind:'Sich beschweren bei + Dativ.'},
 {id:'sp_4',type:'bausteine',de:'Completar texto',es:'el',sentence:'Das ist der Kollege, ___ ich gestern geholfen habe.',answer:'dem',kind:'Dativ masculino por helfen.'},
 {id:'sp_5',type:'bausteine',de:'Completar texto',es:'sería / habría',sentence:'Wenn ich mehr Zeit hätte, ___ ich öfter Deutsch lernen.',answer:'würde',kind:'Konjunktiv II: würde + Infinitiv.'},
 {id:'sp_6',type:'bausteine',de:'Completar texto',es:'para que',sentence:'Ich wiederhole die Regeln, ___ ich weniger Fehler mache.',answer:'damit',kind:'Finalidad, verbo al final.'},
 {id:'sp_7',type:'bausteine',de:'Completar texto',es:'con',sentence:'Sie interessiert sich ___ Politik.',answer:'für',kind:'Sich interessieren für + Akkusativ.'},
 {id:'sp_8',type:'bausteine',de:'Completar texto',es:'desde',sentence:'Ich lerne Deutsch, ___ ich in Berlin wohne.',answer:'seitdem',alternatives:['seit'],kind:'Seit / seitdem introducen el inicio de una duración.'},
 {id:'gr_1',type:'grammar',de:'Passiv Präsens',es:'La factura es revisada.',sentence:'Die Rechnung ___ geprüft.',answer:'wird',kind:'Vorgangspassiv: werden + Partizip II.'},
 {id:'gr_2',type:'grammar',de:'Konjunktiv II',es:'Si tuviera tiempo, viajaría más.',sentence:'Wenn ich Zeit hätte, ___ ich mehr reisen.',answer:'würde',kind:'Konjunktiv II de cortesía o hipótesis.'},
 {id:'gr_3',type:'grammar',de:'Relativsatz',es:'La señora a la que ayudo vive aquí.',sentence:'Die Frau, ___ ich helfe, wohnt hier.',answer:'der',kind:'Helfen rige dativo: der (femenino).'},
 {id:'gr_4',type:'grammar',de:'Genitiv',es:'Por el mal tiempo',sentence:'Wegen ___ schlechten Wetters blieb ich zu Hause.',answer:'des',kind:'Wegen + Genitiv, neutro.'},
 {id:'gr_5',type:'grammar',de:'N-Deklination',es:'Veo al colega.',sentence:'Ich sehe den ___. (Kollege)',answer:'Kollegen',kind:'N-Deklination: den Kollegen.'},
 {id:'gr_6',type:'grammar',de:'Passiv Perfekt',es:'El pedido ha sido enviado.',sentence:'Die Bestellung ist verschickt ___.',answer:'worden',kind:'Passiv Perfekt: ist + Partizip II + worden.'},
 {id:'gr_7',type:'grammar',de:'Infinitiv mit zu',es:'Intento aprender más.',sentence:'Ich versuche, mehr Deutsch ___ lernen.',answer:'zu',kind:'Versuchen + zu-Infinitiv.'},
 {id:'gr_8',type:'grammar',de:'Vergleich',es:'Cuanto más practico, mejor hablo.',sentence:'___ mehr ich übe, desto besser spreche ich.',answer:'je',kind:'Je ... desto ...'},
 {id:'gr_9',type:'grammar',de:'Dativ Possessiv',es:'Con mi vecino',sentence:'Ich spreche mit ___ Nachbarn.',answer:'meinem',kind:'Mit + Dativ (masculino).'},
 {id:'gr_10',type:'grammar',de:'Akkusativ Possessiv',es:'Veo a mi vecino.',sentence:'Ich sehe ___ Nachbarn.',answer:'meinen',kind:'Akkusativ masculino y N-Deklination.'},
 {id:'gr_11',type:'grammar',de:'Konjunktiv I',es:'Él dice que está enfermo.',sentence:'Er sagt, er ___ krank.',answer:'sei',kind:'Estilo indirecto con Konjunktiv I de sein.'},
 {id:'gr_12',type:'grammar',de:'Plusquamperfekt',es:'Yo ya había reservado.',sentence:'Ich ___ das Zimmer schon gebucht.',answer:'hatte',kind:'Plusquamperfekt: hatte + Partizip II.'}
];
const PREPOSITION_CHOICES=['ab','als','an','auf','aus','außer','bei','bis','durch','entlang','für','gegen','gegenüber','in','innerhalb','mit','nach','ohne','seit','trotz','über','um','unter','von','vor','während','wegen','zu','zwischen'];
const READING_HINTS=['En el primer párrafo se presenta…','La idea central es…','Según el texto…','Una conclusión que puedo extraer es…'];
const LETTER_TOPICS=[
 {title:'Hotel: Zimmer und WLAN',scenario:'Sie haben ein Wochenende im Hotel gebucht. In der Anzeige wurden ruhige Zimmer und kostenloses WLAN versprochen. Das Zimmer war laut und das WLAN funktionierte nicht. Schreiben Sie eine Beschwerde: Grund der Buchung, Probleme, Folgen, Forderung.'},
 {title:'Sprachkurs: ausgefallene Stunden',scenario:'Sie haben sich für einen B2-Sprachkurs angemeldet. Mehrere Unterrichtsstunden sind ausgefallen und die Gruppengröße ist größer als angekündigt. Schreiben Sie eine Beschwerde mit Erwartungen und Forderungen.'},
 {title:'Onlinekauf: beschädigter Schrank',scenario:'Sie haben einen Schrank online bestellt. Er ist beschädigt angekommen, und der Kundenservice hat seine Zusage nicht eingehalten. Beschreiben Sie die Situation, die Kontaktaufnahme und Ihre Forderung.'},
 {title:'Fitnessstudio: Leistung und Vertrag',scenario:'Sie haben einen Vertrag mit einem Fitnessstudio abgeschlossen. Bestimmte Kurse finden nicht statt, und die Öffnungszeiten stimmen nicht mit der Werbung überein. Schreiben Sie eine Beschwerde.'},
 {title:'Reise: ausgefallene Leistungen',scenario:'Sie haben eine Reise gebucht. Einige zugesagte Leistungen wurden nicht angeboten. Schreiben Sie eine Beschwerde mit Beispielen und konkreten Forderungen.'},
 {title:'Restaurant: Reservierung und Service',scenario:'Sie hatten einen Tisch reserviert. Das Restaurant war nicht vorbereitet und es gab Probleme mit der Bedienung. Beschweren Sie sich und erklären Sie Ihre Erwartungen.'}
];
const HEARING=[
 {title:'Eine Beschwerde im Hotel',text:'Guten Abend. Ich habe für zwei Nächte ein ruhiges Zimmer reserviert. Leider liegt mein Zimmer direkt an einer Baustelle. Außerdem funktioniert das WLAN nicht. Können Sie mir bitte ein anderes Zimmer anbieten?',question:'Welche zwei Probleme nennt der Gast?',answer:'Baustelle und WLAN',keywords:['baustelle','wlan']},
 {title:'Termin beim Arzt',text:'Guten Tag. Ihr Termin am Donnerstag muss leider verschoben werden. Wir können Ihnen stattdessen Dienstag um vierzehn Uhr dreißig anbieten. Bitte rufen Sie uns bis Montag zurück.',question:'Auf welchen Tag wird der Termin verschoben?',answer:'Dienstag',keywords:['dienstag']},
 {title:'Anmeldung zum Sprachkurs',text:'Der neue B2-Kurs beginnt am ersten Oktober. Der Unterricht findet von Montag bis Donnerstag jeweils um siebzehn Uhr statt. Bitte bringen Sie zur Anmeldung Ihr B1-Zertifikat mit.',question:'Um wie viel Uhr beginnt der Unterricht?',answer:'17 Uhr',keywords:['17','siebzehn']},
 {title:'Lieferung einer Bestellung',text:'Guten Tag. Wir haben Ihre Bestellung bereits verschickt. Sie soll am Freitag bei Ihnen ankommen. Wenn Sie nicht zu Hause sind, wird das Paket bei Ihrem Nachbarn abgegeben.',question:'Wann soll das Paket ankommen?',answer:'Freitag',keywords:['freitag']}
];
const SPEAK_TOPICS=[
 {title:'Meine Erfahrungen beim Deutschlernen',task:'Berichten Sie über Ihre Lernmethoden. Welche Methode hilft Ihnen am meisten? Nennen Sie Beispiele.'},
 {title:'Arbeiten und Weiterbildung',task:'Welche Vor- und Nachteile hat es, neben der Arbeit eine Weiterbildung zu machen? Begründen Sie Ihre Meinung.'},
 {title:'Gemeinsam einen Ausflug planen',task:'Sie planen mit einem Freund einen Ausflug. Sprechen Sie über Termin, Verkehrsmittel, Kosten und Aktivitäten.'},
 {title:'Online-Shopping',task:'Sollten Menschen häufiger online einkaufen? Nennen Sie Vor- und Nachteile und ein Beispiel aus Ihrem Alltag.'}
];
/* v0.8 — cuatro verbos con flexión verificada: ampliamos el banco a >=10 fichas. */
const EXTRA_VERBS=[
 {id:'v_erinnern',type:'verb',de:'sich erinnern',es:'recordar / acordarse de',infinitive:'sich erinnern',present:['erinnere mich','erinnerst dich','erinnert sich','erinnern uns','erinnert euch','erinnern sich'],reflexive:'Sí',auxiliary:'haben',participle:'erinnert',prepositions:[{preposition:'an',case:'Akkusativ',usage:'recuerdo'}],source:'Sicher! B1+; conjugación revisada'},
 {id:'v_bedanken',type:'verb',de:'sich bedanken',es:'agradecer / dar las gracias',infinitive:'sich bedanken',present:['bedanke mich','bedankst dich','bedankt sich','bedanken uns','bedankt euch','bedanken sich'],reflexive:'Sí',auxiliary:'haben',participle:'bedankt',prepositions:[{preposition:'bei',case:'Dativ',usage:'persona'},{preposition:'für',case:'Akkusativ',usage:'motivo'}],source:'Sicher! B1+; conjugación revisada'},
 {id:'v_sprechen',type:'verb',de:'sprechen',es:'hablar / conversar',infinitive:'sprechen',present:['spreche','sprichst','spricht','sprechen','sprecht','sprechen'],reflexive:'No',auxiliary:'haben',participle:'gesprochen',prepositions:[{preposition:'mit',case:'Dativ',usage:'interlocutor'},{preposition:'über',case:'Akkusativ',usage:'tema'}],source:'Sicher! B1+; conjugación revisada'},
 {id:'v_informieren',type:'verb',de:'sich informieren',es:'informarse',infinitive:'sich informieren',present:['informiere mich','informierst dich','informiert sich','informieren uns','informiert euch','informieren sich'],reflexive:'Sí',auxiliary:'haben',participle:'informiert',prepositions:[{preposition:'bei',case:'Dativ',usage:'fuente'},{preposition:'über',case:'Akkusativ',usage:'tema'}],source:'Sicher! B1+; conjugación revisada'}
];
const EXTRA_NOUNS=[
 {id:'n_rechnung',type:'noun',de:'die Rechnung',es:'la factura',singular:'Rechnung',gender:'f',plural:'Rechnungen',genitive:'Rechnung',dativePlural:'Rechnungen',adjective:'gut',source:'Vocabulario trabajado'},
 {id:'n_aufenthalt',type:'noun',de:'der Aufenthalt',es:'la estancia',singular:'Aufenthalt',gender:'m',plural:'Aufenthalte',genitive:'Aufenthaltes',genitiveAlternatives:['Aufenthalts'],dativePlural:'Aufenthalten',adjective:'gut',source:'Vocabulario trabajado'},
 {id:'n_zimmer',type:'noun',de:'das Zimmer',es:'la habitación',singular:'Zimmer',gender:'n',plural:'Zimmer',genitive:'Zimmers',dativePlural:'Zimmern',adjective:'schön',source:'Vocabulario trabajado'}
];
const PRIME_POSITIONS=[2,3,5,7,11,13,17,19,23,29];
const POSSESSIVE_STEMS={mein:'mein',dein:'dein',sein:'sein',ihr:'ihr',unser:'unser',euer:'eur',Ihr:'Ihr'};
const CONNECTOR_PATTERNS=[
 {s:['Ich bleibe heute zu Hause, ___ ich krank bin.','Sie hat den Termin abgesagt, ___ sie Fieber hatte.','Wir nehmen den Bus, ___ unser Auto kaputt ist.'],a:'weil',alt:['da'],hint:'causa'},
 {s:['___ es regnet, gehen wir spazieren.','___ er müde war, hat er weitergelernt.','___ die Fahrt teuer war, haben wir sie gebucht.'],a:'obwohl',hint:'contraste con subordinada'},
 {s:['Ich lerne viel, ___ ich die Prüfung bestehe.','Wir sprechen langsam, ___ alle uns verstehen.','Ich schicke eine E-Mail, ___ du alles schriftlich hast.'],a:'damit',hint:'finalidad con sujeto propio'},
 {s:['Sie arbeitet, ___ ich zu Hause lerne.','___ ich koche, hört er Musik.','___ es draußen schneit, lesen wir drinnen.'],a:'während',hint:'simultaneidad'},
 {s:['Er hat wenig Zeit. ___ hilft er uns.','Es ist sehr kalt. ___ gehen wir nach draußen.','Das Hotel war teuer. ___ haben wir es gebucht.'],a:'trotzdem',alt:['dennoch'],hint:'contraste entre oraciones'},
 {s:['Ich kontrolliere die Rechnung, ___ ich sie bezahle.','Ich lerne die Wörter, ___ ich den Text lese.','Wir trinken Wasser, ___ wir losfahren.'],a:'bevor',hint:'antes de'},
 {s:['___ ich Feierabend habe, rufe ich dich an.','Wir essen, ___ der Besuch angekommen ist.','Er macht Sport, ___ er aufgestanden ist.'],a:'nachdem',hint:'después de'},
 {s:['Ich habe viel gelernt, ___ ich die Prüfung bestanden habe.','Er sprach sehr leise, ___ niemand ihn hören konnte.','Der Kurs wurde abgesagt, ___ wir nach Hause fahren mussten.'],a:'sodass',alt:['so dass'],hint:'consecuencia'},
 {s:['___ du möchtest, können wir uns morgen treffen.','___ das Wetter gut ist, gehen wir in den Park.','___ ich Zeit habe, lese ich das Buch.'],a:'wenn',alt:['falls'],hint:'condición'},
 {s:['___ ich in Berlin wohne, lerne ich täglich Deutsch.','___ sie in der Firma arbeitet, benutzt sie diese Maschine.','___ wir uns kennen, lernen wir zusammen.'],a:'seitdem',alt:['seit'],hint:'desde que'},
 {s:['Ich nehme einen Schirm mit, ___ es später regnet.','Wir gehen früher los, ___ der Verkehr stark ist.','Nimm eine Jacke mit, ___ es kalt wird.'],a:'falls',alt:['wenn'],hint:'condición posible'},
 {s:['___ er mehr übt, desto sicherer spricht er.','___ mehr du liest, desto größer wird dein Wortschatz.','___ früher wir anfangen, desto schneller sind wir fertig.'],a:'je',hint:'comparación correlativa'},
 {s:['Er möchte wissen, ___ der Kurs morgen stattfindet.','Ich frage mich, ___ ich den Zug noch erreiche.','Sie weiß nicht, ___ die Prüfung schwierig ist.'],a:'ob',hint:'pregunta indirecta sí/no'},
 {s:['Ich bin zufrieden, ___ die Lehrerin alles erklärt hat.','Er freut sich, ___ seine Bewerbung erfolgreich war.','Sie sagt, ___ sie morgen kommt.'],a:'dass',hint:'subordinada declarativa'}
];
let previewPDF=null;

let state=loadState();
let view='home', currentModule=null, wordQuery='';
const main=document.getElementById('main');
function freshState(){return {bank:[...structuredClone(SEED),...structuredClone(REQUIRED_PREPS),...structuredClone(EXTRA_SEED),...structuredClone(EXTRA_VERBS),...structuredClone(EXTRA_NOUNS),...structuredClone(PDF_VOCAB_STARTER)],index:{verb:0,noun:0,connector:0,preposition:0,satzbau:0,bausteine:0,grammar:0},declensionFilter:'all',pdfCatalog:[],primePools:{},declensionMode:'classic',possessiveChoice:'mein',connectorBatch:{ids:[],drafts:{},checked:false,result:null,seen:[]},drafts:{},lastChecks:{},history:[],translationReveal:{},reading:{notes:'',pdfName:'',pdfId:''},writing:{topic:0,mode:'practice',customPrompt:'',drafts:{}},listening:{index:0,answers:{}},speaking:{index:0,notes:{}},createdAt:new Date().toISOString()};}
function loadState(){try{
 const raw=localStorage.getItem(STORAGE_KEY); if(!raw)return freshState();
 const d=JSON.parse(raw);if(!Array.isArray(d.bank)||!Array.isArray(d.history))return freshState();
 const restored={...freshState(),...d};
 // Migración 0.3: conserva tus respuestas, historial y fichas importadas.
 // Solo actualiza la información gramatical de los registros iniciales corregidos.
 for(const id of ['v_beschweren','v_bewerben','v_freuen']){
  const existing=restored.bank.find(item=>item.id===id);
  const updated=SEED.find(item=>item.id===id);
  if(existing&&updated){existing.prepositions=structuredClone(updated.prepositions);existing.example=updated.example;}
 }
 for(const id of ['p_beschweren_bei','p_bewerben_bei','p_freuen_ueber']){
  if(!restored.bank.some(item=>item.id===id))restored.bank.push(structuredClone(SEED.find(item=>item.id===id)));
 }
  // Migración 0.5: suma los verbos del libro sin borrar respuestas, estadísticas ni vocabulario anterior.
  const ids=new Set(restored.bank.map(x=>x.id));
  for(const entry of REQUIRED_PREPS){if(!ids.has(entry.id)){restored.bank.push(structuredClone(entry));ids.add(entry.id);}}
  // Migración 0.6: registra ejercicios nuevos; no modifica respuestas antiguas.
  restored.index={...freshState().index,...(restored.index||{})};
  for(const entry of EXTRA_SEED){if(!restored.bank.some(x=>x.id===entry.id))restored.bank.push(structuredClone(entry));}
  restored.translationReveal??={};restored.reading??={notes:'',pdfName:'',pdfId:''};
  restored.writing??={topic:0,mode:'practice',customPrompt:'',drafts:{}};restored.writing.drafts??={};
  restored.listening??={index:0,answers:{}};restored.listening.answers??={};
  restored.speaking??={index:0,notes:{}};restored.speaking.notes??={};
  // 0.7 añade dos fichas verificadas sin afectar los resultados anteriores.
  for(const entry of PDF_VOCAB_STARTER){if(!restored.bank.some(x=>x.id===entry.id))restored.bank.push(structuredClone(entry));}
  for(const entry of [...EXTRA_VERBS,...EXTRA_NOUNS]){if(!restored.bank.some(x=>x.id===entry.id))restored.bank.push(structuredClone(entry));}
  restored.pdfCatalog??=[];restored.declensionFilter??='all';
  restored.primePools??={};restored.declensionMode??='classic';restored.possessiveChoice??='mein';
  restored.connectorBatch??={ids:[],drafts:{},checked:false,result:null,seen:[]};
  return restored;
 }catch(e){return freshState();}}
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(e){showToast('No se puede guardar. Libera almacenamiento y exporta una copia.');}}
function html(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function normalize(s){return String(s??'').trim().toLocaleLowerCase('de-DE').replace(/[.!,;:]+$/g,'').replace(/\s+/g,' ').replace(/’/g,"'");}
function itemBank(type){
 if(type==='errors'){
   const source=[...state.bank,...connectorExercises().filter(x=>x.id.startsWith('cx_')).map(x=>({...x,type:'connector',de:'Completar el conector',es:x.kind||'Conector'}))];
   const failed=state.history.filter(h=>h.total>h.correct&&source.some(i=>i.id===h.id));
   const ids=[...new Set(failed.reverse().map(h=>h.id))];
   return ids.map(id=>source.find(i=>i.id===id)).filter(Boolean);
 }
 if(['reading','writing','listening','speaking'].includes(type))return [];
 let list=state.bank.filter(i=>type==='noun'?(i.type==='noun'||i.type==='adjective'):i.type===type);
 if(type==='noun'&&state.declensionFilter!=='all')list=list.filter(i=>i.type===state.declensionFilter);
 return type==='preposition'?[...list.filter(i=>i.id.startsWith('p_sicher_')),...list.filter(i=>!i.id.startsWith('p_sicher_'))]:list;
}
function currentItem(type){if(type==='verb'||type==='noun'){const d=primeCurrent();if(d)return d.item;}const bank=itemBank(type); if(!bank.length)return null;const index=Math.max(0,Math.min((state.index[type]||0),bank.length-1));state.index[type]=index;return bank[index];}
function qid(item){return item.type+'::'+item.id;}
function draftFor(item){return state.drafts[qid(item)]||{};}
function checkedFor(item){return state.lastChecks[qid(item)]||null;}
function moduleCount(){return ['verb','connector','preposition','satzbau','bausteine','grammar'].reduce((a,k)=>a+itemBank(k).length,0)+state.bank.filter(i=>i.type==='noun'||i.type==='adjective').length;}
function accuracy(){const total=state.history.reduce((n,r)=>n+(r.total||0),0);const right=state.history.reduce((n,r)=>n+(r.correct||0),0);return total?Math.round(right/total*100):0;}
function feedbackHTML(key,expected,check){if(!check)return '';const match=check.fields?.[key];if(match)return '<div class="feedback good">✓ Correcto</div>';
 const hint=currentModule==='verb'?(key==='inf'?'Escribe el infinitivo completo, con sich cuando corresponda.':key.startsWith('p')&&!key.startsWith('prep')?'Comprueba la persona del Präsens y el pronombre reflexivo si lo necesita.':key==='aux'?'Comprueba si este Perfekt se forma con haben o sein.':key==='part'?'Revisa la forma del Partizip II.':'Cada preposición se aprende junto con el caso que rige.'):
 currentModule==='noun'?'Comprueba el caso gramatical, género, número y terminación del adjetivo o posesivo.':currentModule==='preposition'?'Comprueba la preposición fija y el caso de su complemento.':'';
 return `<div class="feedback bad">✕ Revisa esta respuesta.<span class="correct-text">Respuesta: ${html(expected)}</span>${hint?`<span>${html(hint)}</span>`:''}</div>`;}
function optionsField(key, label, options, answer, item, check){let val=draftFor(item)[key]??'';let cls=check?(check.fields?.[key]?' correct':' error'):'';
 return `<div class="field"><label for="f_${html(key)}">${html(label)}</label><select id="f_${html(key)}" class="select-answer${cls}" data-key="${html(key)}" ${check?'disabled':''}><option value="">Selecciona...</option>${options.map(x=>`<option value="${html(x)}" ${x===val?'selected':''}>${html(x)}</option>`).join('')}</select>${feedbackHTML(key,answer,check)}</div>`;}
function textField(key,label,answer,item,check,placeholder='Escribe tu respuesta'){let val=draftFor(item)[key]??'';let cls=check?(check.fields?.[key]?' correct':' error'):'';
 return `<div class="field"><label for="f_${html(key)}">${html(label)}</label><input id="f_${html(key)}" class="answer${cls}" type="text" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="next" spellcheck="false" data-key="${html(key)}" value="${html(val)}" placeholder="${html(placeholder)}" ${check?'readonly':''}>${feedbackHTML(key,answer,check)}</div>`;}
function nounForm(item,caseKey,group){const g=item.gender;const sg=item.singular;const base=(caseKey==='Gen')?item.genitive:sg;const pl=(caseKey==='Dat')?item.dativePlural:item.plural;
 const art={
 def:{m:{Nom:'der',Akk:'den',Dat:'dem',Gen:'des'},f:{Nom:'die',Akk:'die',Dat:'der',Gen:'der'},n:{Nom:'das',Akk:'das',Dat:'dem',Gen:'des'}},
 indef:{m:{Nom:'ein',Akk:'einen',Dat:'einem',Gen:'eines'},f:{Nom:'eine',Akk:'eine',Dat:'einer',Gen:'einer'},n:{Nom:'ein',Akk:'ein',Dat:'einem',Gen:'eines'}}
 };
 const endings={
 def:{m:{Nom:'e',Akk:'en',Dat:'en',Gen:'en'},f:{Nom:'e',Akk:'e',Dat:'en',Gen:'en'},n:{Nom:'e',Akk:'e',Dat:'en',Gen:'en'}},
 indef:{m:{Nom:'er',Akk:'en',Dat:'en',Gen:'en'},f:{Nom:'e',Akk:'e',Dat:'en',Gen:'en'},n:{Nom:'es',Akk:'es',Dat:'en',Gen:'en'}},
 bare:{m:{Nom:'er',Akk:'en',Dat:'em',Gen:'en'},f:{Nom:'e',Akk:'e',Dat:'er',Gen:'er'},n:{Nom:'es',Akk:'es',Dat:'em',Gen:'en'}},
 plDef:{Nom:'en',Akk:'en',Dat:'en',Gen:'en'},plBare:{Nom:'e',Akk:'e',Dat:'en',Gen:'er'}
 };
 if(group.startsWith('pos_')){
   const stemName=group.slice(4).replace(/_plural$/,''),stem=POSSESSIVE_STEMS[stemName]||'mein';
   const formEnding={m:{Nom:'',Akk:'en',Dat:'em',Gen:'es'},f:{Nom:'e',Akk:'e',Dat:'er',Gen:'er'},n:{Nom:'',Akk:'',Dat:'em',Gen:'es'},pl:{Nom:'e',Akk:'e',Dat:'en',Gen:'er'}};
   const singularGender=g, pluralMode=Boolean(group.endsWith('_plural'));
   const end=formEnding[pluralMode?'pl':singularGender][caseKey];
   const poss=(stemName==='euer'&&!end?'euer':stem+end);
   const adjEnd=pluralMode?'en':(g==='f'&&(caseKey==='Nom'||caseKey==='Akk'))?'e':end?'en':(g==='m'?'er':g==='n'?'es':'e');
   const word=pluralMode?(caseKey==='Dat'?item.dativePlural:item.plural):(caseKey==='Gen'?item.genitive:item.singular);
   return `${poss} ${item.adjective+adjEnd} ${word}`;
  }
 let article='',suffix='',noun='';
 if(group==='plDef'){article={Nom:'die',Akk:'die',Dat:'den',Gen:'der'}[caseKey];suffix=endings.plDef[caseKey];noun=pl;}
 else if(group==='plBare'){suffix=endings.plBare[caseKey];noun=pl;}
 else {article=art[group]?.[g]?.[caseKey]||'';suffix=endings[group]?.[g]?.[caseKey]||'';noun=base;}
 return `${article?article+' ':''}${item.adjective+suffix} ${noun}`;
}
function nounAlternativeForms(item,caseKey,group){
 if(!['def','indef','bare'].includes(group))return [];
 const base=nounForm(item,caseKey,group);
 const source=caseKey==='Gen'?item.genitive:caseKey==='Dat'?item.singular:null;
 const variants=caseKey==='Gen'?item.genitiveAlternatives:caseKey==='Dat'?item.dativeSingularAlternatives:[];
 return !source||!Array.isArray(variants)?[]:variants.filter(isStr).map(x=>base.slice(0,-source.length)+x);
}
function adjectiveFields(item){
 const forms=item.forms||{}, names={strong:'Fuerte · sin artículo',weak:'Débil · artículo definido',mixed:'Mixta · ein/kein'};
 const dims=[['m','Masculino'],['n','Neutro'],['f','Femenino'],['pl','Plural']];
 return Object.entries(names).flatMap(([group,title])=>CASES.map(([c,caseTitle])=>dims.map(([g,gender])=>({
  key:'adj_'+group+'_'+c+'_'+g,label:caseTitle+' · '+gender,group,answer:forms[group]?.[c]?.[g]||''
 }))).flat());
}
function possessiveAdjectiveFields(item){
 const gend=['m','n','f','pl'], titles={m:'Masculino',n:'Neutro',f:'Femenino',pl:'Plural'},p=state.possessiveChoice,stem=POSSESSIVE_STEMS[p]||'mein';
 const possEnd={m:{Nom:'',Akk:'en',Dat:'em',Gen:'es'},n:{Nom:'',Akk:'',Dat:'em',Gen:'es'},f:{Nom:'e',Akk:'e',Dat:'er',Gen:'er'},pl:{Nom:'e',Akk:'e',Dat:'en',Gen:'er'}};
 const strong=item.forms?.strong||{},weak=item.forms?.weak||{};
 return CASES.flatMap(([c,cname])=>gend.map(g=>{
  const end=possEnd[g][c],poss=p==='euer'&&!end?'euer':stem+end;
  const adjective=(end?(weak[c]?.[g]||'').split(' ').at(-1):(strong[c]?.[g]||''));
  return {key:'poss_adj_'+c+'_'+g,label:cname+' · '+titles[g],group:'possessive',answer:`${poss} ${adjective}`};
 }));
}
function verbPrepFields(item){
 const alternatives=Array.isArray(item.prepositions)&&item.prepositions.length?item.prepositions:[{preposition:item.preposition,case:item.case,usage:''}];
 const choices=[...new Set(['—',...PREPOSITION_CHOICES,...alternatives.map(x=>x.preposition)])];
 const cases=['Ninguno','Nominativ','Akkusativ','Dativ','Genitiv'];
 return alternatives.flatMap((entry,i)=>{
  const suffix=i?String(i+1):'';
  const title=alternatives.length>1?` ${i+1}`:'';
  const detail=entry.usage?` · ${entry.usage}`:'';
  return [
   {key:'prep'+suffix,label:'Preposición'+title+detail,answer:entry.preposition,options:choices},
   {key:'case'+suffix,label:'Caso de la preposición'+title,answer:entry.case,options:cases}
  ];
 });
}
function questionFields(item){if(item.type==='verb')return [
 {key:'inf',label:'Infinitivo en alemán',answer:item.infinitive},
 ...PRONOUNS.map((p,i)=>({key:'p'+i,label:p,answer:item.present[i]})),
 {key:'aux',label:'Auxiliar Perfekt',answer:item.auxiliary,options:['haben','sein']},
 {key:'part',label:'Partizip II',answer:item.participle},
 ...verbPrepFields(item)
 ];
 if(item.type==='adjective'){
  if(state.declensionMode==='possessive')return possessiveAdjectiveFields(item);
  return adjectiveFields(item);
 }
 if(item.type==='noun'){
  if(state.declensionMode==='possessive')return ['pos_'+state.possessiveChoice,'pos_'+state.possessiveChoice+'_plural'].flatMap(group=>CASES.map(([c,label])=>({key:group+c,label:label,answer:nounForm(item,c,group),group})));
  return ['def','indef','bare','plDef','plBare'].flatMap(group=>CASES.map(([c,label])=>({key:group+c,label:label,answer:nounForm(item,c,group),alternatives:nounAlternativeForms(item,c,group),group})));
 }
 if(item.type==='connector')return [{key:'connector',label:'Conector que falta',answer:item.answer,alternatives:item.alternatives||[]}];
 if(['satzbau','bausteine','grammar'].includes(item.type)){return [{key:'answer',label:item.type==='satzbau'?'Oración completa en alemán':'Palabra que falta',answer:item.answer,alternatives:item.alternatives||[]}];}
 if(item.type==='preposition'){
  if(Array.isArray(item.prepositions)&&item.prepositions.length){
   return item.prepositions.flatMap((entry,i)=>{
    const suffix=i?String(i+1):'';
    const text='Construcción '+(i+1)+(entry.usage?' · '+entry.usage:'');
    return [
     {key:'prep'+suffix,label:'Preposición · '+text,answer:entry.preposition,options:[...new Set([...PREPOSITION_CHOICES,...item.prepositions.map(x=>x.preposition)])]},
     {key:'case'+suffix,label:'Caso · construcción '+(i+1),answer:entry.case,options:['Nominativ','Akkusativ','Dativ','Genitiv']}
    ];
   });
  }
  return [
   {key:'prep',label:'Preposición que falta',answer:item.preposition},
   {key:'case',label:'Caso gramatical',answer:item.case,options:['Nominativ','Akkusativ','Dativ','Genitiv']}
  ];
 }
 return [];
}

/* v0.8 — bloques de 29, posiciones primas y progreso separado por tipo. */
function primeKind(module){
 if(module==='verb')return 'verb';
 if(module==='noun')return state.declensionFilter==='all'?(state.activeDeclensionPrime||'noun'):state.declensionFilter;
 return null;
}
function primeCandidates(kind){return state.bank.filter(x=>x.type===kind);}
function getPrimePool(kind){
 state.primePools??={};let p=state.primePools[kind];
 if(!p||!Array.isArray(p.order))p=state.primePools[kind]={order:[],block:0,seen:{},session:[],results:[],cursor:0,finished:false,last:[],round:0,completed:0};
 const ids=new Set(primeCandidates(kind).map(x=>x.id));p.order=p.order.filter(id=>ids.has(id));
 for(const id of ids)if(!p.order.includes(id))p.order.push(id);
 const blockCount=Math.max(1,Math.ceil(p.order.length/29));p.block=Math.max(0,Math.min(p.block||0,blockCount-1));
 p.session=p.session.filter(id=>ids.has(id));p.cursor=Math.min(p.cursor||0,Math.max(0,p.session.length-1));
 return p;
}
function primeNewGroup(kind,repeat=false){
 const p=getPrimePool(kind),ids=p.order,blockCount=Math.ceil(ids.length/29);
 if(!ids.length)return p;
 let chosen=[];
 if(repeat&&p.last?.length)chosen=p.last.filter(id=>ids.includes(id));
 else{
  const begin=p.block*29,block=ids.slice(begin,begin+29);
  if(block.length>=29)chosen=PRIME_POSITIONS.map(i=>block[i-1]);
  else{
   // Bloques incompletos: sin duplicaciones; recorrido circular para abarcar todo el bloque.
   const unseen=block.filter(id=>!(p.seen[p.block]||[]).includes(id));
   const indices=PRIME_POSITIONS.filter(i=>i<=block.length).map(i=>i-1);
   // Priorizar los no estudiados; después, completar con posiciones primas.
   chosen=unseen.slice(0,10);
   for(const i of indices){const id=block[i];if(chosen.length>=Math.min(10,block.length))break;if(!chosen.includes(id))chosen.push(id);}
   for(const id of block){if(chosen.length>=Math.min(10,block.length))break;if(!chosen.includes(id))chosen.push(id);}
  }
 }
 for(const id of chosen){const item=state.bank.find(x=>x.id===id);if(item){delete state.lastChecks[qid(item)];delete state.drafts[qid(item)];}}
 p.session=chosen;p.cursor=0;p.finished=false;p.results=[];p.last=chosen.slice();save();return p;
}
function primeCurrent(){const k=primeKind(currentModule);if(!k)return null;
 const p=getPrimePool(k);if(!p.session.length&&!p.finished)primeNewGroup(k);return {kind:k,p,item:state.bank.find(x=>x.id===p.session[p.cursor])||null};}
function primeFinish(){const data=primeCurrent();if(!data)return;
 const {kind,p}=data;const ids=p.order;const blockIdx=p.block,from=blockIdx*29,block=ids.slice(from,from+29);
 const selected=p.session.filter(id=>block.includes(id));const ordered=[...selected,...block.filter(id=>!selected.includes(id))];
 ids.splice(from,block.length,...ordered);
 p.seen[blockIdx]=[...new Set([...(p.seen[blockIdx]||[]),...selected])];p.finished=true;p.completed=(p.completed||0)+1;
 // Cambiar de bloque solo cuando se hayan trabajado TODAS las palabras del bloque.
 if(p.seen[blockIdx].length>=block.length){p.seen[blockIdx]=[];p.block=(p.block+1)%Math.max(1,Math.ceil(ids.length/29));}
 save();
}
function primeScore(p){const done=p.results.filter(Boolean),total=done.reduce((a,x)=>a+x.total,0),right=done.reduce((a,x)=>a+x.correct,0);return {done:done.length,total,right,pct:total?Math.round(right*100/total):0};}
function renderPrimeSummary(){const d=primeCurrent();if(!d)return;const {kind,p}=d,score=primeScore(p);
 main.innerHTML=`<div class="card prime-finish"><button class="btn ghost small" data-action="open-modules">‹ Volver</button><span class="pill">Sesión terminada · ${html(kind==='verb'?'Verbos':kind==='noun'?'Sustantivos':'Adjetivos')}</span><h1>Tu resultado</h1><div class="big-score">${score.pct}%</div><p>${score.right} de ${score.total} casillas correctas en ${score.done} ejercicios.</p><div class="toolbar"><button class="btn secondary" data-action="prime-repeat">Repetir estos ejercicios</button><button class="btn" data-action="prime-next">Otro grupo de palabras →</button></div><p class="muted-sm">Selección: posiciones primas en bloques de 29. Las palabras importadas se incorporan a su categoría sin perder resultados.</p></div>`;
}
function clearQuestion(onlyErrors){const item=currentItem(currentModule);if(!item)return;const id=qid(item),draft=state.drafts[id]||{},check=state.lastChecks[id];
 if(onlyErrors){if(!check){showToast('Primero pulsa Comprobar respuestas.');return;}for(const f of questionFields(item)){if(!check.fields?.[f.key])delete draft[f.key];}}
 else state.drafts[id]={};
 if(check){const i=state.history.findLastIndex(h=>h.id===item.id&&h.at===check.at);if(i>=0)state.history.splice(i,1);}
 delete state.lastChecks[id];
 const d=primeCurrent();if(d&&d.p.session[d.p.cursor]===item.id)d.p.results[d.p.cursor]=null;
 save();renderQuestion();
}
function launchPrimeOther(repeat){let kind=primeKind(currentModule);if(!kind)return;
 if(!repeat&&currentModule==='noun'&&state.declensionFilter==='all'){
  kind=kind==='noun'?'adjective':'noun';state.activeDeclensionPrime=kind;
 }
 primeNewGroup(kind,repeat);renderQuestion();}

function skipPrimeGroup(){const kind=primeKind(currentModule);if(!kind)return;
 if(!window.confirm('¿Cambiar de grupo? Los ejercicios aún no corregidos se omitirán.'))return;
 primeFinish();if(currentModule==='noun'&&state.declensionFilter==='all'){const next=kind==='noun'?'adjective':'noun';state.activeDeclensionPrime=next;primeNewGroup(next,false);}else primeNewGroup(kind,false);renderQuestion();window.scrollTo({top:0,behavior:'instant'});
}
function renderAnswerToolbar(check){return `<div class="toolbar">${check?'<button class="btn secondary" data-action="retry">Volver a intentar</button>':'<button class="btn" data-action="check">Comprobar respuestas</button>'}<button class="btn secondary" data-action="clear-all">Borrar todo</button><button class="btn secondary" data-action="clear-errors">Borrar solo errores</button><button class="btn ${check?'':'secondary'}" data-action="next">Siguiente ejercicio →</button><button class="btn ghost" data-action="prime-skip">Elegir otro grupo ↻</button></div>`;}

function setView(next,module){view=next;currentModule=module||null;render();window.scrollTo({top:0,behavior:'instant'});}
function renderNav(){document.querySelectorAll('[data-nav]').forEach(b=>{const on=b.dataset.nav===view;b.classList.toggle('active',on);b.setAttribute('aria-current',on?'page':'false');});}
function render(){renderNav(); if(view==='home')return renderHome();if(view==='practice')return currentModule?renderQuestion():renderModules();if(view==='words')return renderWords();if(view==='progress')return renderProgress();}
function renderHome(){const s=accuracy(),tries=state.history.length;
 main.innerHTML=`<section class="hero"><span class="eyebrow">DEUTSCH TRAINER · B1–B2+</span><h1>Un poco de alemán.<br>Todos los días.</h1><p>Practica con palabras de tus consultas, aprende de tus errores y continúa sin internet después de instalar la aplicación.</p><button class="btn primary-light" data-action="open-modules">Empezar a practicar <span>↗</span></button></section>
 <div class="section-heading"><div><h2>Tu espacio de estudio</h2><p>Elige qué quieres reforzar hoy</p></div><span class="pill warm">Versión 0.8</span></div>${moduleGroups()}
 <div class="section-heading"><div><h2>Tu progreso</h2><p>Los datos se guardan en este dispositivo</p></div></div>
 <div class="stat-grid"><div class="stat"><strong>${moduleCount()}</strong><small>Ejercicios disponibles</small></div><div class="stat"><strong>${tries}</strong><small>Fichas corregidas</small></div><div class="stat"><strong>${s}%</strong><small>Respuestas correctas</small></div></div>
 <div class="card" style="margin-top:16px"><strong>Tu biblioteca crece contigo</strong><p class="muted-sm">Puedes añadir palabras, convertir PDF de Verbformen en fichas de práctica y ampliar tu vocabulario sin publicar una nueva versión. El PDF no se conserva.</p><button class="btn secondary small" data-action="words">Abrir mi vocabulario</button></div>
 <p class="app-version">Deutsch Trainer B2+ · v0.8 · Funciona offline tras su primera instalación online</p>`;
}
function moduleGroups(){const groups=[
 ['Gramática',['verb','noun','connector','preposition','satzbau','grammar']],
 ['Comprensión',['bausteine','reading','listening']],
 ['Expresión',['writing','speaking']],
 ['Mi progreso y refuerzo',['errors']]
 ];return groups.map(([name,keys])=>`<section class="module-group"><h3>${name}</h3><div class="modules">${moduleCards(keys)}</div></section>`).join('');}
function moduleCards(keys=null){return Object.entries(MODULES).filter(([k])=>!keys||keys.includes(k)).map(([k,m])=>{
 const amount=['reading','writing','listening','speaking'].includes(k)?{reading:'PDF personal',writing:LETTER_TOPICS.length+' temas',listening:HEARING.length+' audios',speaking:SPEAK_TOPICS.length+' temas'}[k]:k==='errors'?itemBank(k).length+' errores':itemBank(k).length+' fichas';
 return `<button type="button" class="module" data-module="${k}"><div class="module-icon">${m.icon}</div><div><h3>${m.label}</h3><p>${m.description}</p></div><span class="pill">${amount}</span></button>`;
 }).join('');}
function renderModules(){main.innerHTML=`<h1 class="page-title">Elige tu entrenador</h1><p class="page-subtitle">No verás las soluciones hasta pulsar «Comprobar respuestas». Puedes cambiar de pantalla sin perder lo que escribes.</p>${moduleGroups()}`;}
function renderQuestion(){if(currentModule==='connector')return renderConnectorBatch();if(['verb','noun'].includes(currentModule)&&primeCurrent()?.p.finished)return renderPrimeSummary();if(currentModule==='reading')return renderReading();if(currentModule==='writing')return renderWriting();if(currentModule==='listening')return renderListening();if(currentModule==='speaking')return renderSpeaking();const item=currentItem(currentModule);if(!item){main.innerHTML=`<h1 class="page-title">${MODULES[currentModule].label}</h1><div class="empty">${currentModule==='errors'?'Todavía no hay respuestas incorrectas registradas. ¡Practica y comprueba tus ejercicios!':'Todavía no hay ejercicios en este módulo. Importa fichas desde «Mi vocabulario».'}</div><button class="btn secondary" data-action="open-modules">Volver</button>`;return;}
 const prime=(['verb','noun'].includes(currentModule)?primeCurrent():null);const list=prime?prime.p.session.map(id=>state.bank.find(x=>x.id===id)).filter(Boolean):itemBank(currentModule),index=prime?prime.p.cursor:(state.index[currentModule]||0),check=checkedFor(item),fields=questionFields(item);
 let content='';
 if(item.type==='verb'){
   content=`<div class="exercise-grid">${fields.slice(0,1).map(f=>renderField(f,item,check)).join('')}</div><h3 class="minor-title">Presente · todas las personas</h3><div class="exercise-grid">${fields.slice(1,7).map(f=>renderField(f,item,check)).join('')}</div><h3 class="minor-title">Propiedades y Perfekt</h3><div class="exercise-grid">${fields.slice(7).map(f=>renderField(f,item,check)).join('')}</div>`;
 }else if(item.type==='adjective'){
  const groups=state.declensionMode==='possessive'?[['possessive','Posesivos con adjetivo']]:[['strong','Declinación fuerte · sin artículo'],['weak','Declinación débil · artículo definido'],['mixed','Declinación mixta · ein/kein']];
  content=`<p class="notice">Completa las formas de los cuatro casos en masculino, neutro, femenino y plural. Positivo: ${html(item.positive)} · Comparativo: ${html(item.comparative)} · Superlativo: ${html(item.superlative)}.</p>`+groups.map(([g,title])=>`<section class="case-group"><h3>${title}</h3><div class="exercise-grid">${fields.filter(f=>f.group===g).map(f=>renderField(f,item,check)).join('')}</div></section>`).join('');
 }else if(item.type==='noun'){
  const groups=state.declensionMode==='possessive'?[['pos_'+state.possessiveChoice,'Posesivo · singular'],['pos_'+state.possessiveChoice+'_plural','Posesivo · plural']]:[['def','Singular · artículo definido (der/die/das)'],['indef','Singular · artículo indefinido (ein/eine)'],['bare','Singular · sin artículo'],['plDef','Plural · artículo definido'],['plBare','Plural · sin artículo']];
  content=groups.map(([g,l])=>`<section class="case-group"><h3>${l}</h3><div class="exercise-grid">${fields.filter(f=>f.group===g).map(f=>renderField(f,item,check)).join('')}</div></section>`).join('');
 }else if(['satzbau','bausteine','grammar'].includes(item.type)){
  content=`<div class="card" style="background:#f7f9fc"><p class="muted-sm">${item.type==='satzbau'?'Ordena estas palabras. Incluye mayúsculas y puntuación.':item.type==='grammar'?'Completa la estructura gramatical.':'Completa el hueco del texto.'}</p><p style="font-size:18px;line-height:1.75">${html(item.words||item.sentence||'').replace('___','<strong style="color:#a76b21">________</strong>')}</p></div><div class="exercise-grid">${fields.map(f=>renderField(f,item,check)).join('')}</div>`;
 }else if(item.type==='connector'){
  content=`<div class="card" style="background:#f7f9fc"><p style="line-height:1.9;font-size:18px;margin:0">${html(item.sentence).replace('___','<strong style="color:#a76b21">________</strong>')}</p></div><div class="exercise-grid">${fields.map(f=>renderField(f,item,check)).join('')}</div>`;
 }else if(item.type==='preposition'){
  const grouped=Array.isArray(item.prepositions)&&item.prepositions.length>0;
  content=grouped
   ? `<div class="card" style="background:#f7f9fc"><p class="muted-sm">Completa las ${item.prepositions.length} construcciones que debes aprender. Cada preposición debe ir con su caso. El orden no afecta a la corrección si ambos forman una pareja correcta.</p></div><div class="exercise-grid">${fields.map(f=>renderField(f,item,check)).join('')}</div>`
   : `<div class="card" style="background:#f7f9fc"><p style="line-height:1.9;font-size:18px;margin:0">${html(item.sentence).replace('___','<strong style="color:#a76b21">________</strong>')}</p></div><div class="exercise-grid">${fields.map(f=>renderField(f,item,check)).join('')}</div>`;
 }
 const declensionBar=currentModule==='noun'?`<div class="declension-tabs" role="group" aria-label="Tipo de declinación">${[['all','Todos'],['noun','Sustantivos'],['adjective','Adjetivos']].map(([value,label])=>`<button type="button" class="btn ${state.declensionFilter===value?'':'secondary'} small" data-declension-filter="${value}">${label}</button>`).join('')}</div><div class="declension-tabs"><button type="button" class="btn ${state.declensionMode==='classic'?'':'secondary'} small" data-declension-mode="classic">Artículos</button><button type="button" class="btn ${state.declensionMode==='possessive'?'':'secondary'} small" data-declension-mode="possessive">Posesivos</button>${state.declensionMode==='possessive'?`<select id="possessiveSelect" class="select-answer select-compact" aria-label="Elige posesivo">${Object.keys(POSSESSIVE_STEMS).map(x=>`<option value="${html(x)}" ${state.possessiveChoice===x?'selected':''}>${html(x)}</option>`).join('')}</select>`:''}</div>`:'';
 main.innerHTML=`<div class="practice-head"><button class="btn ghost small" data-action="open-modules">‹ Todos los entrenadores</button><div class="progress-track" aria-label="Posición en la lista"><div class="progress-fill" style="width:${Math.round((index+1)/list.length*100)}%"></div></div><span class="muted-sm">${index+1} de ${list.length} · bloque de 29</span></div>
 ${declensionBar}<div class="card"><div class="row between"><span class="pill">${MODULES[currentModule].label}</span><span class="muted-sm">${html(item.source||'Mi biblioteca')}</span></div>
 <h1 class="problem-title">${item.type==='connector'?'Conector':item.type==='verb'?html(item.es):item.type==='noun'?html(item.de+' + '+item.adjective):item.type==='adjective'?html(item.de):item.type==='preposition'?html(item.preposition&&item.de.endsWith(' '+item.preposition)?item.de.slice(0,-item.preposition.length-1):item.de):html(item.de)}</h1>
 <div class="meaning-toggle"><button type="button" class="btn secondary small" data-action="toggle-translation" aria-expanded="${Boolean(state.translationReveal[qid(item)])}">${state.translationReveal[qid(item)]?(item.type==='verb'?'Ocultar alemán':'Ocultar traducción'):(item.type==='verb'?'👁 Ver verbo en alemán':'👁 Ver significado en español')}</button>${state.translationReveal[qid(item)]?`<span class="meaning">${html(item.type==='verb'?item.de:item.es)}</span>`:''}</div>
 <p class="problem-desc">${item.type==='noun'?'Declina con el adjetivo, en singular y plural.':item.type==='adjective'?'Completa la declinación fuerte, débil y mixta.':item.type==='verb'?'Completa la conjugación, el Perfekt y las preposiciones.':item.type==='connector'?'Escribe el conector que corresponde al contexto.':item.type==='preposition'?'Completa las construcciones y sus casos.':['satzbau','bausteine','grammar'].includes(item.type)?'Responde en alemán.':'Completa la ficha.'}</p>
 ${content}
 ${check?`<div class="score"><h3>${check.correct} de ${check.total} respuestas correctas (${Math.round(check.correct/check.total*100)}%)</h3><p>${item.kind?html(item.kind):'Los errores están en rojo y sus soluciones aparecen bajo cada campo.'}${item.example?' Ejemplo: '+html(item.example):''}</p></div>`:''}
 ${['verb','noun'].includes(currentModule)?renderAnswerToolbar(check):`<div class="toolbar">${check?'<button class="btn secondary" data-action="retry">Intentar de nuevo</button>':'<button class="btn" data-action="check">Comprobar respuestas</button>'}<button class="btn ${check?'':'secondary'}" data-action="next">Siguiente ejercicio →</button></div>`}</div>
 <p class="muted-sm" style="text-align:center">Las respuestas se conservan al escribir y cambiar de pantalla.</p>`;
}
function renderField(field,item,check){return field.options?optionsField(field.key,field.label,field.options,field.answer,item,check):textField(field.key,field.label,field.answer,item,check,item.type==='noun'?'Artículo + adjetivo + sustantivo':item.type==='adjective'?'Forma del adjetivo':'Tu respuesta');}
function handleCheck(){const item=currentItem(currentModule);if(!item||checkedFor(item))return;const fields=questionFields(item),draft=draftFor(item);let correct=0;const map={};fields.forEach(f=>{const vals=[f.answer,...(f.alternatives||[])];const isRight=vals.some(v=>normalize(v)===normalize(draft[f.key]));map[f.key]=isRight;});
 // Reconoce parejas (preposición + caso) en cualquier orden sin duplicar una misma solución.
 if((item.type==='verb'||item.type==='preposition')&&Array.isArray(item.prepositions)&&item.prepositions.length>1){
  const used=new Set();
  item.prepositions.forEach((_,i)=>{
   const suffix=i?String(i+1):'';
   const pk='prep'+suffix,ck='case'+suffix;
   const found=item.prepositions.findIndex((p,j)=>!used.has(j)&&normalize(p.preposition)===normalize(draft[pk])&&normalize(p.case)===normalize(draft[ck]));
   if(found>=0){used.add(found);map[pk]=true;map[ck]=true;}
  });
 }
 correct=fields.reduce((total,f)=>total+(map[f.key]?1:0),0);
 const result={at:new Date().toISOString(),type:item.type,id:item.id,total:fields.length,correct};state.history.push(result);state.lastChecks[qid(item)]={fields:map,correct,total:fields.length,at:result.at};const d=primeCurrent();if(d&&d.p.session[d.p.cursor]===item.id)d.p.results[d.p.cursor]={correct,total:fields.length};save();renderQuestion();}
function nextQuestion(){if(['verb','noun'].includes(currentModule)){
 const d=primeCurrent();if(!d)return;const item=d.item;if(!checkedFor(item)){showToast('Comprueba primero este ejercicio.');return;}
 if(d.p.cursor+1>=d.p.session.length)primeFinish();else d.p.cursor++;
 save();renderQuestion();window.scrollTo({top:0,behavior:'instant'});return;
 }const item=currentItem(currentModule);if(item&&checkedFor(item)){delete state.drafts[qid(item)];delete state.lastChecks[qid(item)];}const bank=itemBank(currentModule);if(bank.length)state.index[currentModule]=((state.index[currentModule]||0)+1)%bank.length;save();renderQuestion();window.scrollTo({top:0,behavior:'instant'});}
function retryQuestion(){const item=currentItem(currentModule);if(item){clearQuestion(false);}}
function renderWords(){const list=state.bank.filter(i=>`${i.de} ${i.es} ${i.source||''}`.toLocaleLowerCase().includes(wordQuery.toLocaleLowerCase()));
 main.innerHTML=`<div class="row between" style="margin-bottom:16px"><div><h1 class="page-title">Mi vocabulario</h1><p class="page-subtitle" style="margin-bottom:0">${state.bank.length} registros · ${moduleCount()} fichas practicables</p></div><button class="btn secondary small" data-action="export">↓ Copia de seguridad</button></div>
 <div class="card"><h2 style="margin:0 0 10px;color:var(--navy);font-size:19px">Añadir una palabra pendiente</h2><p class="muted-sm">Puedes anotarla ahora y preparar más tarde su ficha completa en ChatGPT. Una palabra pendiente aún no genera ejercicios.</p><form id="addWord" class="form-grid"><div class="field"><label for="newde">Palabra en alemán</label><input class="text-input" id="newde" name="de" required placeholder="z. B. der Vertrag"></div><div class="field"><label for="newes">Significado en español</label><input class="text-input" id="newes" name="es" required placeholder="el contrato"></div><button class="btn" type="submit">+ Guardar palabra</button></form></div>
 <div class="card"><h2 style="margin:0 0 10px;color:var(--navy);font-size:19px">Importar vocabulario o restaurar copia</h2><p class="muted-sm">Acepta archivos .json preparados en nuestros chats. Un archivo de copia de seguridad también puede restaurar el progreso en este dispositivo.</p><label class="btn secondary" for="fileImport">↑ Elegir archivo JSON</label><input id="fileImport" type="file" accept=".json,application/json" style="display:none"><details class="collapse"><summary>Formato de importación</summary><p class="muted-sm">Admite un objeto con <code>"items"</code> o una lista de fichas. Las fichas completas deben incluir los campos gramaticales exigidos por su módulo. También puedes importar pendientes.</p></details></div>
 <div class="card"><h2 style="margin:0 0 10px;color:var(--navy);font-size:19px">Importar PDF → ejercicios (sin guardar PDF)</h2>
 <p class="muted-sm">Selecciona archivos de declinación de <strong>Verbformen / Netzverb</strong>. Extraemos sus tablas, revisas la ficha y guardamos solo los datos. Necesitas internet para cargar el lector PDF la primera vez; la práctica funciona sin internet. Los PDF escaneados u otros diseños quizá no sean compatibles.</p>
 <label for="vocabPDFImport" class="btn secondary">↑ Seleccionar PDF de adjetivo o sustantivo</label><input id="vocabPDFImport" type="file" accept=".pdf,application/pdf" class="visually-hidden">
 <div id="pdfImportStatus" class="muted-sm" role="status" style="margin-top:12px"></div>
 ${state.pdfCatalog?.length?`<p class="notice warn">Tienes ${state.pdfCatalog.length} PDF antiguos guardados por v0.7. No los eliminaremos sin tu autorización.</p><button class="btn danger small" data-action="clear-old-pdfs">Eliminar PDF antiguos (liberar espacio)</button>`:''}
 <div id="pdfReviewPanel"></div>
 <details class="collapse"><summary>¿Y si un PDF no se reconoce?</summary><p class="muted-sm">Puedes añadir la palabra manualmente o importar su ficha JSON. El sistema no guardará el PDF original ni inventará formas que no haya podido identificar.</p></details></div>
  <div class="search-row"><input id="wordSearch" class="text-input" placeholder="Buscar en mi vocabulario…" value="${html(wordQuery)}" aria-label="Buscar palabras"><span class="pill">${list.length} resultados</span></div>
 <div class="word-list" id="wordResults">${list.map(wordHTML).join('')||'<div class="empty">Sin resultados.</div>'}</div><p class="app-version">Los archivos importados y el progreso se guardan en este dispositivo; no hay sincronización automática todavía.</p>`;
}
function wordHTML(i){const tags={verb:'Verbo',noun:'Sustantivo',adjective:'Adjetivo',connector:'Conector',preposition:'Preposición',satzbau:'Satzbau',bausteine:'Sprachbausteine',grammar:'Gramática',pending:'Pendiente'};
 return `<article class="word"><strong>${html(i.de)}</strong><p>${html(i.es)}${Array.isArray(i.prepositions)?' · '+i.prepositions.length+' construcción(es)':''}</p><footer><span>${html(tags[i.type]||'Palabra')}</span>${i.type==='pending'?`<button data-remove="${html(i.id)}" type="button">Eliminar</button>`:'<span>✓ Practicable</span>'}</footer></article>`;}
function renderProgress(){const byType=Object.entries(MODULES).filter(([k])=>!['reading','writing','listening','speaking','errors'].includes(k)).map(([k,m])=>{const h=state.history.filter(r=>r.type===k);const total=h.reduce((a,r)=>a+r.total,0);const correct=h.reduce((a,r)=>a+r.correct,0);return {k,m,n:h.length,pct:total?Math.round(correct/total*100):null};});
 const recent=state.history.slice(-8).reverse();main.innerHTML=`<h1 class="page-title">Mi progreso</h1><p class="page-subtitle">Tus resultados permanecen en este dispositivo. Exporta una copia periódicamente, especialmente antes de cambiarlo.</p>
 <div class="stat-grid"><div class="stat"><strong>${state.history.length}</strong><small>Fichas completadas</small></div><div class="stat"><strong>${accuracy()}%</strong><small>Acierto global</small></div><div class="stat"><strong>${state.bank.length}</strong><small>Palabras y fichas</small></div></div>
 <div class="section-heading"><h2>Por entrenador</h2></div><div class="block-list">${byType.map(({k,m,n,pct})=>`<div class="line-card"><div><strong>${m.label}</strong><small>${n} fichas completadas</small></div><span class="pill">${pct===null?'Sin datos':pct+'% aciertos'}</span></div>`).join('')}</div>
 <div class="section-heading"><h2>Comprensión y expresión</h2></div><div class="block-list">
 <div class="line-card"><div><strong>Leseverstehen</strong><small>${state.reading?.pdfName?'PDF: '+html(state.reading.pdfName):'Ningún PDF guardado'}</small></div><span class="pill">${(state.reading?.notes||'').trim()?'Resumen escrito':'Sin resumen'}</span></div>
 <div class="line-card"><div><strong>Schreiben</strong><small>Cartas redactadas</small></div><span class="pill">${Object.values(state.writing?.drafts||{}).filter(x=>x.trim()).length}</span></div>
 <div class="line-card"><div><strong>Hörverstehen</strong><small>Respuestas comprobadas</small></div><span class="pill">${state.history.filter(h=>h.type==='listening').length}</span></div>
 <div class="line-card"><div><strong>Sprechen</strong><small>Temas con notas</small></div><span class="pill">${Object.values(state.speaking?.notes||{}).filter(x=>x.trim()).length}</span></div>
 </div><div class="section-heading"><h2>Últimos intentos</h2></div>${recent.length?`<div class="block-list">${recent.map(r=>{const i=state.bank.find(i=>i.id===r.id);return `<div class="line-card"><div><strong>${html(i?.de||r.type)}</strong><small>${new Date(r.at).toLocaleString('es-ES')}</small></div><span class="pill">${r.correct}/${r.total}</span></div>`;}).join('')}</div>`:'<div class="empty">Todavía no hay intentos corregidos. ¡Empieza por el entrenador que prefieras!</div>'}
 <div class="card" style="margin-top:20px"><h2 style="margin-top:0">Protege tu progreso</h2><p class="muted-sm">Una copia JSON guarda vocabulario, respuestas pendientes y estadísticas. Podrás restaurarla en otro dispositivo manualmente.</p><button class="btn" data-action="export">Descargar copia de seguridad</button></div>`;
}
function showToast(message){const old=document.getElementById('noticeToast');if(old)old.remove();const node=document.createElement('div');node.id='noticeToast';node.textContent=message;node.setAttribute('role','status');node.style.cssText='position:fixed;z-index:20;bottom:85px;left:50%;transform:translateX(-50%);max-width:95%;padding:13px 19px;border-radius:13px;color:white;background:#17294b;box-shadow:0 5px 20px #0003;font-size:13px';document.body.appendChild(node);setTimeout(()=>node.remove(),4300);}
function exportData(){const backup={app:'Deutsch Trainer B2+',format:'backup',version:1,exportedAt:new Date().toISOString(),data:state};const file=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download='deutsch-trainer-copia-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);showToast('Copia descargada. Guárdala en Archivos.');}
function isStr(v){return typeof v==='string'&&v.trim()!==''&&v.length<1000;}
function validRecord(r){if(!r||typeof r!=='object'||!['verb','noun','adjective','connector','preposition','satzbau','bausteine','grammar','pending'].includes(r.type)||!isStr(r.de)||!isStr(r.es))return false;
 if(r.type==='verb')return isStr(r.infinitive)&&Array.isArray(r.present)&&r.present.length===6&&r.present.every(isStr)&&['Sí','No'].includes(r.reflexive)&&['haben','sein'].includes(r.auxiliary)&&isStr(r.participle)&&(Array.isArray(r.prepositions)&&r.prepositions.length?r.prepositions.every(p=>isStr(p.preposition)&&isStr(p.case)):isStr(r.preposition)&&isStr(r.case));
 if(['satzbau','bausteine','grammar'].includes(r.type))return isStr(r.answer)&&(r.type==='satzbau'?isStr(r.words):isStr(r.sentence));
 if(r.type==='adjective')return isStr(r.positive)&&isStr(r.comparative)&&isStr(r.superlative)&&['strong','weak','mixed'].every(g=>CASES.every(([c])=>['m','n','f','pl'].every(n=>isStr(r.forms?.[g]?.[c]?.[n]))));
 if(r.type==='noun')return isStr(r.singular)&&['m','f','n'].includes(r.gender)&&['plural','genitive','dativePlural','adjective'].every(f=>isStr(r[f]));
 if(r.type==='connector')return isStr(r.sentence)&&r.sentence.includes('___')&&isStr(r.answer);
 if(r.type==='preposition'){
  if(Array.isArray(r.prepositions)&&r.prepositions.length){return r.prepositions.every(p=>isStr(p.preposition)&&['Nominativ','Akkusativ','Dativ','Genitiv'].includes(p.case));}
  return isStr(r.sentence)&&r.sentence.includes('___')&&isStr(r.preposition)&&['Nominativ','Akkusativ','Dativ','Genitiv'].includes(r.case);
 }
 return true;
}
function addRecords(list){let added=0,skipped=0;list.forEach((x,i)=>{if(!validRecord(x)){skipped++;return;}if(state.bank.some(item=>item.type===x.type&&normalize(item.de)===normalize(x.de)&&normalize(item.es)===normalize(x.es))){skipped++;return;}const type=x.type;const item={...x,id:'import_'+Date.now()+'_'+i,source:x.source||'Archivo importado'};state.bank.push(item);added++;});save();renderWords();showToast(`${added} fichas añadidas. ${skipped} omitidas o duplicadas.`);}
async function importFile(file){if(!file)return;try{if(file.size>3_000_000)throw Error('El archivo supera 3 MB.');const parsed=JSON.parse(await file.text());if(parsed?.format==='backup'&&parsed?.data){if(!Array.isArray(parsed.data.bank)||!parsed.data.bank.every(validRecord)||!Array.isArray(parsed.data.history))throw Error('Copia no válida.');if(!window.confirm('¿Restaurar esta copia? Sustituirá el vocabulario y los resultados actuales de ESTE dispositivo.'))return;state={...freshState(),...parsed.data};save();renderWords();showToast('Copia restaurada correctamente.');return;}
 const list=Array.isArray(parsed)?parsed:parsed?.items;if(!Array.isArray(list))throw Error('Formato incompatible. Usa una lista de fichas o {"items":[...]}');addRecords(list);
 }catch(err){showToast('No se pudo importar: '+err.message);}finally{const input=document.getElementById('fileImport');if(input)input.value='';}}
function updateStatus(){const online=navigator.onLine;const lbl=document.getElementById('connectionLabel');const dot=document.getElementById('connectionDot');dot.classList.toggle('off',!online);lbl.textContent=online?'En línea':'Sin internet';}
/* Módulos adicionales: todo se conserva localmente. Las peticiones de IA se copian
   para usarse con ChatGPT; no hay claves ni llamadas a servicios externos aquí. */
function writingKey(){return String(state.writing.topic);}
function updateWordCount(value){const node=document.getElementById('wordCount');if(node)node.textContent=(value.trim()?value.trim().split(/\s+/).length:0)+' palabras';}
const INFO_AI='<p class="notice-ai">La corrección con IA requiere internet. Esta versión prepara la solicitud para ChatGPT; debes pegarla allí y, en lectura, adjuntar el PDF. No se envía automáticamente.</p>';
function renderReading(){
 const d=state.reading||{};
 main.innerHTML=`<div class="practice-head"><button class="btn ghost small" data-action="open-modules">‹ Todos los entrenadores</button><span class="pill">Comprensión lectora · PDF</span></div>
 <div class="card"><h1 class="page-title">Leseverstehen</h1><p class="page-subtitle">Lee un PDF que tú elijas y escribe en alemán lo que entendiste. El documento permanece en este dispositivo.</p>
 <div class="subpanel"><h3>1. Elegir un documento</h3><label for="readingPDF" class="btn secondary small">↑ Seleccionar PDF</label><input type="file" id="readingPDF" accept=".pdf,application/pdf" class="visually-hidden"><p class="muted-sm">${d.pdfName?'Documento guardado: <strong>'+html(d.pdfName)+'</strong>':'Todavía no hay PDF guardado.'}</p>${d.pdfId?'<div class="toolbar"><button class="btn secondary small" data-action="pdf-open">Ver PDF guardado</button><button class="btn ghost small" data-action="pdf-clear">Eliminar PDF local</button></div>':''}<div id="pdfHolder"></div><p class="muted-sm">Máximo 15 MB. El PDF se guarda en el navegador (IndexedDB), NO en GitHub ni en la copia JSON.</p></div>
 <div class="subpanel"><h3>2. Was hast du verstanden?</h3><p class="muted-sm">Resume la idea principal y los detalles en tus propias palabras. No hace falta traducir literalmente.</p><label for="readingNotes">Dein Text auf Deutsch</label><textarea id="readingNotes" class="work-textarea" rows="11" spellcheck="true" placeholder="In dem Text geht es um…">${html(d.notes||'')}</textarea><details class="collapse"><summary>Ayudas para empezar a escribir</summary><p>${READING_HINTS.map(html).join('<br>')}</p></details></div>
 <div class="subpanel"><h3>3. Corrección de comprensión y alemán</h3>${INFO_AI}<button class="btn" data-action="reading-ai">Preparar corrección con IA</button></div></div>`;
}
function renderWriting(){
 const w=state.writing, selected=Number(w.topic||0), topic=LETTER_TOPICS[selected]||LETTER_TOPICS[0], custom=Boolean(w.customPrompt?.trim()), body=w.drafts[writingKey()]||'';
 main.innerHTML=`<div class="practice-head"><button class="btn ghost small" data-action="open-modules">‹ Todos los entrenadores</button><span class="pill">Escritura · TELC B2</span></div><div class="card"><h1 class="page-title">Schreiben – Beschwerdebrief</h1><p class="page-subtitle">Escribe una carta, guárdala sin conexión y prepara una evaluación orientativa sobre 45 puntos con IA cuando estés conectado.</p>
 <div class="subpanel"><div class="field"><label for="writingTopic">Situación</label><select id="writingTopic" class="select-answer">${LETTER_TOPICS.map((t,i)=>`<option value="${i}" ${selected===i?'selected':''}>${html(t.title)}</option>`).join('')}</select></div><div class="field"><label for="writingMode">Modalidad</label><select id="writingMode" class="select-answer"><option value="practice" ${w.mode==='practice'?'selected':''}>Práctica libre</option><option value="mock" ${w.mode==='mock'?'selected':''}>Simulacro (sin ayudas)</option></select></div><h3>Aufgabe</h3><p class="reading-question">${html(topic.scenario)}</p></div>
 <div class="subpanel"><h3>Mi carta en alemán</h3><textarea id="writingDraft" class="work-textarea" rows="13" spellcheck="true" placeholder="Sehr geehrte Damen und Herren,">${html(body)}</textarea><p class="muted-sm" id="wordCount">${body.trim()?body.trim().split(/\s+/).length:0} palabras</p>${w.mode==='practice'?'<details class="collapse"><summary>Ver estructura sugerida</summary><p>Betreff → motivo → expectativas → problemas concretos → consecuencias → petición → despedida.</p></details>':''}</div>
 <div class="subpanel"><h3>Generar una situación nueva con IA</h3>${INFO_AI}<button class="btn secondary small" data-action="writing-new-ai">Preparar petición de nuevo tema</button><p class="muted-sm">Puedes pegar abajo el enunciado generado por ChatGPT; quedará guardado para referencia.</p><textarea id="writingCustom" class="work-textarea" rows="3" placeholder="Pega aquí un nuevo enunciado (opcional)">${html(w.customPrompt||'')}</textarea></div>
 <div class="subpanel"><h3>Evaluación</h3><p class="muted-sm">Usaremos tres criterios de práctica (contenido, organización y lengua: 15 puntos cada uno). La nota es orientativa, no oficial.</p>${INFO_AI}<button class="btn" data-action="writing-ai">Preparar evaluación de mi carta</button></div></div>`;
}
function renderListening(){const h=HEARING[state.listening.index]||HEARING[0], answer=state.listening.answers[state.listening.index]||'';
 main.innerHTML=`<div class="practice-head"><button class="btn ghost small" data-action="open-modules">‹ Todos los entrenadores</button><span class="pill">${state.listening.index+1} de ${HEARING.length}</span></div><div class="card"><h1 class="page-title">Hörverstehen</h1><p class="page-subtitle">Escucha el texto en alemán y responde. La voz del dispositivo puede necesitar descarga previa para funcionar sin internet.</p><div class="subpanel"><h3>${html(h.title)}</h3><div class="toolbar"><button class="btn" data-action="listen-play">▶ Escuchar en alemán</button><button class="btn secondary" data-action="listen-transcript">Mostrar / ocultar transcripción</button></div><p id="listenTranscript" class="reading-question" hidden>${html(h.text)}</p></div><div class="subpanel"><h3>Frage</h3><p class="reading-question">${html(h.question)}</p><label for="listenAnswer">Deine Antwort</label><input class="text-input" id="listenAnswer" value="${html(answer)}" placeholder="Antworte auf Deutsch"><div id="listenFeedback"></div><div class="toolbar"><button class="btn" data-action="listen-check">Comprobar respuesta</button><button class="btn secondary" data-action="listen-next">Siguiente audio →</button></div></div>
 <div class="subpanel"><h3>Audio propio (opcional)</h3><p class="muted-sm">Puedes guardar una grabación en este dispositivo y escucharla sin internet. No será evaluada automáticamente.</p><label class="btn secondary small" for="localAudio">↑ Subir audio</label><input id="localAudio" class="visually-hidden" type="file" accept="audio/*"><div class="toolbar"><button class="btn secondary small" data-action="audio-open">Reproducir audio guardado</button><button class="btn ghost small" data-action="audio-clear">Borrar audio</button></div><div id="localAudioHolder"></div></div></div>`;
}
function renderSpeaking(){const s=SPEAK_TOPICS[state.speaking.index], note=state.speaking.notes[state.speaking.index]||'';
 main.innerHTML=`<div class="practice-head"><button class="btn ghost small" data-action="open-modules">‹ Todos los entrenadores</button><span class="pill">${state.speaking.index+1} de ${SPEAK_TOPICS.length}</span></div><div class="card"><h1 class="page-title">Sprechen</h1><p class="page-subtitle">Entrena tu expresión oral: planifica una respuesta, grábala y escucha el resultado.</p><div class="subpanel"><h3>${html(s.title)}</h3><p class="reading-question">${html(s.task)}</p><p class="muted-sm">Unos minutos para preparar tus ideas; intenta responder sin leerlas.</p><textarea class="work-textarea" id="speakingNotes" rows="5" placeholder="Stichpunkte…">${html(note)}</textarea></div>
 <div class="subpanel"><h3>Mi grabación</h3><p class="muted-sm">El navegador pedirá permiso para usar el micrófono. Se guarda en el dispositivo, nunca en GitHub.</p><div class="toolbar"><button class="btn" data-action="speak-start">● Empezar a grabar</button><button class="btn secondary" data-action="speak-stop" id="stopRecord" disabled>■ Detener</button><button class="btn secondary" data-action="speak-play">▶ Escuchar última grabación</button></div><p id="recordStatus" class="muted-sm">Sin grabación activa.</p><div id="playbackHolder"></div></div>
 <div class="subpanel"><h3>Corrección lingüística</h3><p class="muted-sm">Si escribes aquí una transcripción de lo que dijiste, podemos preparar su corrección con IA. Esta versión no transcribe el audio automáticamente.</p>${INFO_AI}<div class="toolbar"><button class="btn" data-action="speaking-ai">Preparar corrección</button><button class="btn secondary" data-action="speak-next">Siguiente tema →</button></div></div></div>`;
}
async function mediaDB(){return new Promise((resolve,reject)=>{if(!('indexedDB' in window))return reject(Error('Almacenamiento de archivos no disponible.'));
 const req=indexedDB.open('DeutschTrainerMedia',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('files'))req.result.createObjectStore('files');};req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result);});}
async function mediaPut(key,value){const db=await mediaDB();return new Promise((resolve,reject)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').put(value,key);tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error);};});}
async function mediaGet(key){const db=await mediaDB();return new Promise((resolve,reject)=>{const tx=db.transaction('files','readonly');const r=tx.objectStore('files').get(key);r.onsuccess=()=>{db.close();resolve(r.result)};r.onerror=()=>{db.close();reject(r.error)};});}
async function mediaRemove(key){const db=await mediaDB();return new Promise((resolve,reject)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').delete(key);tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error)};});}
async function saveReadingPDF(file){if(!file)return;try{if(file.size>15_000_000)throw Error('El PDF supera 15 MB.');if(!(/\.pdf$/i.test(file.name)||file.type==='application/pdf'))throw Error('Selecciona un PDF.');await mediaPut('reading_pdf',file);state.reading.pdfName=file.name;state.reading.pdfId='reading_pdf';save();renderReading();showToast('PDF guardado en tu dispositivo.');}catch(e){showToast('No se pudo guardar PDF: '+e.message)}}
async function openReadingPDF(){try{const file=await mediaGet('reading_pdf');if(!file){showToast('No hay PDF guardado.');return;}const url=URL.createObjectURL(file);const holder=document.getElementById('pdfHolder');if(holder)holder.innerHTML=`<div class="pdf-container"><a href="${url}" target="_blank" rel="noopener">Abrir PDF en una pestaña</a><iframe title="PDF de lectura" src="${url}"></iframe></div>`;}catch(e){showToast('No se pudo abrir el PDF.')}}
async function clearReadingPDF(){if(!confirm('¿Eliminar el PDF guardado? Tu resumen se conservará.'))return;await mediaRemove('reading_pdf');state.reading.pdfId='';state.reading.pdfName='';save();renderReading();}
async function saveLocalAudio(file){if(!file)return;try{if(file.size>15_000_000)throw Error('El audio supera 15 MB.');if(!file.type.startsWith('audio/'))throw Error('Selecciona audio.');await mediaPut('listening_audio',file);showToast('Audio guardado en el dispositivo.');}catch(e){showToast('No se pudo guardar audio: '+e.message)}}
async function openLocalAudio(){const file=await mediaGet('listening_audio');if(!file)return showToast('No tienes audio guardado.');const url=URL.createObjectURL(file),h=document.getElementById('localAudioHolder');if(h)h.innerHTML=`<audio controls src="${url}" aria-label="Audio importado"></audio>`;}
async function clearLocalAudio(){await mediaRemove('listening_audio');const h=document.getElementById('localAudioHolder');if(h)h.innerHTML='';showToast('Audio eliminado.');}
function playGerman(){if(!('speechSynthesis' in window)){showToast('La voz alemana no está disponible en este navegador.');return;}
 const h=HEARING[state.listening.index], voices=speechSynthesis.getVoices(),voice=voices.find(v=>v.lang.toLowerCase().startsWith('de'));const utter=new SpeechSynthesisUtterance(h.text);utter.lang='de-DE';utter.rate=.85;if(voice)utter.voice=voice;speechSynthesis.cancel();speechSynthesis.speak(utter);showToast('Si no escuchas nada, instala una voz alemana en el dispositivo.');}
function toggleTranscript(){const el=document.getElementById('listenTranscript');if(el)el.hidden=!el.hidden;}
function checkListening(){const answer=(state.listening.answers[state.listening.index]||'').toLocaleLowerCase('de-DE'),h=HEARING[state.listening.index];const correct=h.keywords.every(k=>answer.includes(k));const target=document.getElementById('listenFeedback');if(target)target.innerHTML=`<div class="feedback ${correct?'good':'bad'}">${correct?'✓ Respuesta clave identificada':'La respuesta no contiene todos los datos esperados.'}<span class="correct-text">Respuesta modelo: ${html(h.answer)}</span></div>`;
 state.history.push({at:new Date().toISOString(),type:'listening',id:'hear_'+state.listening.index,total:1,correct:correct?1:0});save();}
let activeRecorder=null,recordChunks=[],recordStream=null;
async function startSpeechRecording(){if(activeRecorder&&activeRecorder.state==='recording')return;try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('El micrófono no es compatible con este navegador.');recordStream=await navigator.mediaDevices.getUserMedia({audio:true});recordChunks=[];activeRecorder=new MediaRecorder(recordStream);activeRecorder.ondataavailable=e=>{if(e.data.size)recordChunks.push(e.data)};activeRecorder.onstop=async()=>{const recording=new Blob(recordChunks,{type:activeRecorder.mimeType||'audio/webm'});if(recording.size){try{await mediaPut('speaking_recording_'+state.speaking.index,recording);showToast('Grabación guardada localmente.');}catch(e){showToast('No se pudo guardar: '+e.message)}}recordStream?.getTracks().forEach(x=>x.stop());recordStream=null;const node=document.getElementById('recordStatus');if(node)node.textContent='Grabación detenida y guardada.';};activeRecorder.start();document.getElementById('stopRecord').disabled=false;document.getElementById('recordStatus').textContent='● Grabando…';}catch(e){showToast('Grabación no disponible: '+e.message)}}
function stopSpeechRecording(){if(activeRecorder?.state==='recording'){activeRecorder.stop();const node=document.getElementById('stopRecord');if(node)node.disabled=true;}}
async function playSpeechRecording(){const file=await mediaGet('speaking_recording_'+state.speaking.index);if(!file)return showToast('Graba primero una respuesta.');const url=URL.createObjectURL(file),h=document.getElementById('playbackHolder');if(h)h.innerHTML=`<audio controls autoplay src="${url}" aria-label="Mi grabación"></audio>`;}
function promptForAI(kind){if(kind==='reading')return `Eres un profesor de alemán B2. He leído un PDF y he escrito este resumen en alemán. Evaluación: (1) comprensión y fidelidad de las ideas, (2) información omitida, (3) gramática y vocabulario; marca errores en rojo si el formato lo permite, explica cada error en español, ofrece versión corregida y tres ejercicios de refuerzo. NO inventes lo que dice el PDF. Si no hay PDF adjunto, solicita que lo adjunte antes de valorar comprensión.\n\nMi resumen:\n${state.reading.notes||'(sin resumen todavía)'}\n\nVoy a adjuntar el PDF en ChatGPT.`;
 if(kind==='writing-prompt')return 'Crea un enunciado original para una carta de reclamación (Beschwerdebrief) tipo TELC Deutsch B2, completamente en alemán. Incluye contexto realista, anuncio o promesa original, cuatro puntos de contenido que debo tratar y el destinatario. No escribas la carta ni la solución. Nivel B2. Debe diferenciarse de hoteles, cursos y compras típicas.';
 if(kind==='writing'){const t=LETTER_TOPICS[state.writing.topic]||LETTER_TOPICS[0],draft=state.writing.drafts[writingKey()]||'';return `Evalúa mi Beschwerdebrief tipo TELC Deutsch B2. Usa nuestra escala de práctica orientativa de 45 puntos: contenido 0–15; organización/adecuación 0–15; corrección lingüística 0–15. No presentes esta escala como puntuación oficial TELC. Lista TODOS los errores con explicación en español, propón una versión corregida, distingue errores de estilo de errores gramaticales y dame recomendaciones de mejora.\n\nEnunciado del ejercicio: ${state.writing.customPrompt?.trim()||t.scenario}\n\nMi carta:\n${draft||'(sin carta todavía)'}`;}
 if(kind==='speaking'){const t=SPEAK_TOPICS[state.speaking.index],notes=state.speaking.notes[state.speaking.index]||'';return `Corrige en español mi preparación/transcripción de una respuesta oral TELC B2. Analiza gramática, vocabulario, cohesión y recursos para argumentar. No evalúes pronunciación si no adjunto audio. Tema: ${t.title}. Tarea: ${t.task}. Texto: ${notes||'(sin texto todavía)'}`;}
 return '';
}
function prepareAI(kind){const text=promptForAI(kind);const previous=document.getElementById('aiDialog');if(previous)previous.remove();const modal=document.createElement('div');modal.id='aiDialog';modal.className='ai-overlay';modal.innerHTML=`<div class="ai-modal"><h2>${kind==='writing-prompt'?'Generar un nuevo enunciado':'Preparar corrección con IA'}</h2><p>Con conexión: copia esta solicitud, abre ChatGPT y pégala allí. ${kind==='reading'?'Adjunta también el PDF.':''}</p><textarea id="aiPrompt" class="work-textarea" rows="9" readonly>${html(text)}</textarea><div class="toolbar"><button class="btn" data-action="ai-copy">Copiar solicitud</button><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" class="btn secondary">Abrir ChatGPT ↗</a><button class="btn ghost" data-action="ai-close">Cerrar</button></div></div>`;document.body.appendChild(modal);}
function copyAIPrompt(){const field=document.getElementById('aiPrompt');if(!field)return;const value=field.value;const fallback=()=>{field.focus();field.select();const ok=document.execCommand?.('copy');showToast(ok?'Solicitud copiada.':'Selecciona el texto y elige Copiar.');};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(value).then(()=>showToast('Solicitud copiada. Ábrela en ChatGPT.'),fallback);}else fallback();}


/* v0.8 — 10 conectores simultáneos con banco local y variaciones verificadas. */
function connectorExercises(){
 const core=state.bank.filter(x=>x.type==='connector'&&isStr(x.sentence)&&isStr(x.answer)).map(x=>({id:x.id,sentence:x.sentence,answer:x.answer,alternatives:x.alternatives||[],kind:x.kind||'Conector'}));
 const more=CONNECTOR_PATTERNS.flatMap((p,i)=>p.s.map((sentence,j)=>({id:`cx_${i}_${j}`,sentence,answer:p.a,alternatives:p.alt||[],kind:p.hint})));
 return [...core,...more];
}
function startConnectorBatch(){
 const b=state.connectorBatch??(state.connectorBatch={ids:[],drafts:{},checked:false,result:null,seen:[]});
 const pool=connectorExercises();const known=new Set(b.seen||[]);
 let available=pool.filter(x=>!known.has(x.id));
 // Reinicia el recorrido cuando quedan menos de diez ejercicios no vistos.
 if(available.length<10){b.seen=[];available=pool;}
 for(let i=available.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[available[i],available[j]]=[available[j],available[i]];}
 b.ids=available.slice(0,10).map(x=>x.id);b.seen.push(...b.ids);b.drafts={};b.checked=false;b.result=null;save();return b;
}
function newConnectorBatch(){startConnectorBatch();}
function renderConnectorBatch(){
 let b=state.connectorBatch??(state.connectorBatch={ids:[],drafts:{},checked:false,result:null,seen:[]});if(!b.ids.length)startConnectorBatch();b=state.connectorBatch;
 const pool=connectorExercises(),list=b.ids.map(id=>pool.find(x=>x.id===id)).filter(Boolean);
 main.innerHTML=`<div class="practice-head"><button class="btn ghost small" data-action="open-modules">‹ Todos los entrenadores</button><span class="pill">10 ejercicios por tanda</span></div>
 <div class="card"><div class="row between"><span class="pill">Konnektoren B2</span><span class="muted-sm">Banco local con variaciones</span></div><h1 class="problem-title">Completa las diez oraciones</h1><p class="muted-sm">Comprueba al final. Las respuestas se conservan mientras escribes.</p>
 ${list.map((x,i)=>{
  const value=b.drafts[x.id]||'',isCorrect=b.result?.[x.id];
  return `<section class="connector-row"><div class="row between"><strong>${i+1}.</strong><span class="muted-sm">${html(x.kind||'')}</span></div><p>${html(x.sentence).replace('___','<strong class="gap-emph">________</strong>')}</p><input class="answer${b.checked?(isCorrect?' correct':' error'):''}" data-connector-key="${html(x.id)}" value="${html(value)}" autocorrect="off" autocapitalize="off" autocomplete="off" spellcheck="false" enterkeyhint="next" placeholder="Escribe el conector" ${b.checked?'readonly':''}>${b.checked?`<div class="feedback ${isCorrect?'good':'bad'}">${isCorrect?'✓ Correcto':'✕ Solución: '+html([x.answer,...x.alternatives].join(' / '))}</div>`:''}</section>`;
 }).join('')}
 ${b.checked?`<div class="score"><h3>Resultado: ${b.score?.correct||0} de ${list.length} · ${Math.round((b.score?.correct||0)/Math.max(1,list.length)*100)}%</h3><p>Los errores se muestran debajo de cada oración.</p></div>`:''}
 <div class="toolbar"><button class="btn" data-action="connector-check" ${b.checked?'disabled':''}>Corregir los 10 ejercicios</button><button class="btn secondary" data-action="connector-next">Generar otros 10 ejercicios</button></div><p class="muted-sm">Sin IA: existen ${pool.length} oraciones revisadas y sus variaciones. Al agotarlas, comenzará otro recorrido.</p></div>`;
}
function checkConnectorBatch(){const b=state.connectorBatch;if(!b||b.checked)return;
 const pool=connectorExercises(),map={};let correct=0;
 for(const id of b.ids){const ex=pool.find(x=>x.id===id);if(!ex)continue;const guess=b.drafts[id]||'';const right=[ex.answer,...(ex.alternatives||[])].some(a=>normalize(a)===normalize(guess));map[id]=right;if(right)correct++;
  state.history.push({at:new Date().toISOString(),type:'connector',id,correct:right?1:0,total:1});}
 b.checked=true;b.result=map;b.score={correct,total:b.ids.length};save();renderConnectorBatch();
}

/* v0.8 — extracción de PDF por texto: el documento nunca se guarda. */
const PDFJS_URL='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
function setPDFStatus(message){const el=document.getElementById('pdfImportStatus');if(el)el.textContent=message;}
async function loadPDFReader(){if(window.pdfjsLib)return window.pdfjsLib;
 if(!navigator.onLine)throw Error('Conéctate una vez a internet para cargar el lector PDF.');
 await new Promise((resolve,reject)=>{
  const existing=document.querySelector('[data-pdfjs-reader]');if(existing){existing.addEventListener('load',resolve,{once:true});existing.addEventListener('error',()=>reject(Error('No se pudo cargar el lector PDF.')),{once:true});return;}
  const tag=document.createElement('script');tag.src=PDFJS_URL;tag.async=true;tag.dataset.pdfjsReader='1';tag.onload=resolve;tag.onerror=()=>reject(Error('No se pudo cargar PDF.js; comprueba la conexión.'));document.head.appendChild(tag);
 });
 if(!window.pdfjsLib)throw Error('PDF.js no está disponible.');
 window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_WORKER;return window.pdfjsLib;
}
function layoutFromPdfItems(items){
 const tokens=items.filter(o=>String(o.str||'').trim()).map(o=>({str:String(o.str||'').trim().replace(/\s+/g,' '),x:o.transform?.[4]??0,y:o.transform?.[5]??0})).sort((a,b)=>b.y-a.y||a.x-b.x);
 const groups=[];
 for(const t of tokens){let row=groups.find(g=>Math.abs(g.y-t.y)<3.2);if(!row){row={y:t.y,tokens:[]};groups.push(row);}row.tokens.push(t);}
 groups.sort((a,b)=>b.y-a.y);groups.forEach(r=>r.tokens.sort((a,b)=>a.x-b.x));
 return {tokens,rows:groups};
}
function caseRows(layout){const labels={Nom:'Nom',Gen:'Gen',Dat:'Dat',Acc:'Akk',Akk:'Akk'};
 return layout.rows.filter(r=>r.tokens.some(t=>t.x<60&&/^(Nom|Gen|Dat|Acc|Akk)\.?$/i.test(t.str))).map(r=>({ ...r,caseKey:labels[(r.tokens.find(t=>t.x<60&&/^(Nom|Gen|Dat|Acc|Akk)\.?$/i.test(t.str)).str.match(/^(Nom|Gen|Dat|Acc|Akk)/i)||[])[0].replace(/^acc$/i,'Acc').replace(/^akk$/i,'Akk').replace(/^nom$/i,'Nom').replace(/^gen$/i,'Gen').replace(/^dat$/i,'Dat')]||'Nom'}));
}
function pdfColumnValues(row){const out={m:[],n:[],f:[],pl:[]};for(const t of row.tokens){if(t.x<55)continue;const key=t.x>=410?'pl':t.x>=278?'f':t.x>=150?'n':'m';out[key].push(t.str);}return Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.join(' ').trim()]));}
function makeAdjectiveFromPDF(layout,filename){const txt=layout.tokens.map(t=>t.str).join(' '),m=filename.match(/^(.+?)\.pdf$/i);const name=(txt.match(/Declinaci[oó]n y aumento de\s+([\p{L}-]+)/iu)||[])[1]||(m?m[1]:'').trim();
 const matched=txt.match(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*·\\s*([\\p{L}-]+)\\s*·\\s*am\\s+([\\p{L}-]+)','iu'));
 const rows=caseRows(layout);if(rows.length!==12)throw Error('No encontré las 12 filas de declinación del formato Verbformen.');
 const forms={strong:{},weak:{},mixed:{}},keys=['Nom','Gen','Dat','Akk'];
 for(let i=0;i<12;i++){const group=['strong','weak','mixed'][Math.floor(i/4)],c=keys[i%4],cells=pdfColumnValues(rows[i]);if(Object.values(cells).some(v=>!v))throw Error('Hay casillas incompletas en la tabla.');forms[group][c]=cells;}
 const translated={gut:'bueno / buena',schön:'bonito / bonito',neu:'nuevo / nueva',alt:'viejo / vieja'};
 return {type:'adjective',de:name,es:translated[name.toLowerCase()]||'',positive:name,comparative:matched?.[1]||'',superlative:matched?'am '+matched[2]:'',forms,source:filename+' · Netzverb (CC BY-SA 4.0)',sourceURL:'https://www.verbformen.es/',license:'CC BY-SA 4.0'};
}
function makeNounFromPDF(layout,filename){const text=layout.tokens.map(t=>t.str).join(' '),rows=caseRows(layout);if(rows.length!==8)throw Error('No encontré las 8 filas de singular/plural del formato Verbformen.');
 const n=rows[0].tokens.filter(t=>t.x>=63).map(t=>t.str).join(' ').trim(),pl=rows[4].tokens.filter(t=>t.x>=63).map(t=>t.str).join(' ').trim();
 const m=n.match(/^(der|die|das)\s+([\p{L}ÄÖÜäöüß-]+)/u),p=pl.match(/^die\s+([\p{L}ÄÖÜäöüß-]+)/u);
 if(!m||!p)throw Error('No se pudo identificar el artículo, el sustantivo o su plural.');
 const gender={der:'m',die:'f',das:'n'}[m[1]],singular=m[2],plural=p[1];
 const gencase=rows[1], genstring=gencase.tokens.filter(t=>t.x>85).map(t=>t.str).join(' ');
 let genitive=''; const base=singular.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const genmatch=genstring.match(new RegExp(base+'(?:es|s|en|n)?','iu'));if(genmatch)genitive=genmatch[0].replace(/\/$/,'');
 const header=text.match(new RegExp(base+'\\(e\\)s','iu'));let alternatives=[];
 if(header){genitive=singular+'s';alternatives=[singular+'es'];}
 if(!genitive){genitive=gender==='f'?singular:'';}
 if(!genitive)throw Error('No pude extraer el genitivo; revisa el PDF o usa un JSON verificado.');
 const dativeLine=rows[6].tokens.filter(t=>t.x>=63).map(t=>t.str).join(' ').trim();
 const dativeMatch=dativeLine.match(/^den\s+([\p{L}ÄÖÜäöüß-]+)/u);
 if(!dativeMatch)throw Error('No pude comprobar el dativo plural del PDF.');
 const datPl=dativeMatch[1];
 const translation={Elektrofahrrad:'la bicicleta eléctrica'};
 return {type:'noun',de:m[1]+' '+singular,es:translation[singular]||'',singular,gender,plural,genitive,genitiveAlternatives:alternatives,dativePlural:datPl,adjective:'gut',source:filename+' · Netzverb (CC BY-SA 4.0)',sourceURL:'https://www.verbformen.es/',license:'CC BY-SA 4.0'};
}
async function preparePDFExtraction(file){if(!file)return;
 const node=document.getElementById('pdfReviewPanel');if(node)node.innerHTML='';previewPDF=null;
 try{
  if(file.size>5_000_000)throw Error('Máximo de 5 MB por PDF.');if(!/\.pdf$/i.test(file.name))throw Error('Selecciona un documento PDF.');
  setPDFStatus('Extrayendo las tablas de '+file.name+'…');const lib=await loadPDFReader();const task=lib.getDocument({data:new Uint8Array(await file.arrayBuffer())});const pdf=await task.promise;
  if(pdf.numPages!==1)throw Error('Por ahora se admiten fichas de una página, como las de Verbformen.');
  const page=await pdf.getPage(1), content=await page.getTextContent(),layout=layoutFromPdfItems(content.items);
  const all=layout.tokens.map(t=>t.str).join(' ');
  if(!/verbformen|netzverb|Declinaci[oó]n y/i.test(all))throw Error('Solo se reconoce con seguridad el formato de tablas Verbformen / Netzverb.');
  const type=/Declinaci[oó]n y aumento/i.test(all)?'adjective':/Declinaci[oó]n y plural/i.test(all)?'noun':null;
  if(!type)throw Error('No pude identificar si contiene adjetivo o sustantivo.');
  previewPDF=type==='adjective'?makeAdjectiveFromPDF(layout,file.name):makeNounFromPDF(layout,file.name);
  // El PDF original se descarta al salir de esta función: solo conservamos la ficha temporal.
  setPDFStatus('Tabla extraída. Revisa las formas y escribe el significado antes de guardar.');renderPDFReview();
 }catch(err){setPDFStatus('No se incorporó el archivo: '+err.message);}
}
function renderPDFReview(){const el=document.getElementById('pdfReviewPanel');if(!el||!previewPDF)return;
 const item=previewPDF,other=state.bank.find(x=>x.type===item.type&&normalize(x.de)===normalize(item.de));
 el.innerHTML=`<div class="review-panel"><h3>${other?'Actualizar ficha existente':'Confirmar nueva ficha'}</h3><p class="muted-sm">${html(item.type==='adjective'?'Adjetivo · 48 formas':'Sustantivo · singular y plural')} · ${html(item.de)}</p>
 <div class="field"><label for="pdfSpanish">Significado en español (obligatorio)</label><input id="pdfSpanish" class="text-input" value="${html(item.es||other?.es||'')}" placeholder="Escribe la traducción"></div>
 <details class="collapse"><summary>Revisar / editar todos los datos extraídos</summary><p class="muted-sm">Si alguna forma es incorrecta, puedes corregirla aquí antes de incorporarla.</p><textarea id="pdfReviewJSON" class="work-textarea code-textarea" spellcheck="false">${html(JSON.stringify(item,null,2))}</textarea></details>
 <div class="toolbar"><button class="btn" data-action="pdf-review-save">${other?'Actualizar ficha':'Guardar en entrenadores'}</button><button class="btn ghost" data-action="pdf-review-cancel">Cancelar</button></div>
 <p class="muted-sm">No se guarda el PDF. La información permanecerá únicamente en tu vocabulario local.</p></div>`;
}
function commitPDFReview(){if(!previewPDF)return;
 try{
  let entry=previewPDF;
  const edit=document.getElementById('pdfReviewJSON');if(edit)entry=JSON.parse(edit.value);
  entry.es=(document.getElementById('pdfSpanish')?.value||'').trim();
  if(!entry.es)throw Error('Escribe primero el significado en español.');
  if(!validRecord(entry))throw Error('Hay formas incompletas. Revisa los datos extraídos.');
  const existing=state.bank.find(x=>x.type===entry.type&&normalize(x.de)===normalize(entry.de));
  if(existing){if(!window.confirm('Esta palabra ya existe. ¿Actualizar sus datos gramaticales, conservando el progreso?'))return;
   const id=existing.id;Object.assign(existing,entry,{id});
  }else state.bank.push({...entry,id:'pdf_'+entry.type+'_'+Date.now()});
  previewPDF=null;save();renderWords();showToast('Ficha incorporada a los ejercicios. El PDF se ha descartado.');
 }catch(e){setPDFStatus('No se guardó: '+e.message);}
}
async function clearLegacyPDFs(){const old=state.pdfCatalog||[];if(!old.length)return;
 if(!window.confirm(`¿Eliminar ${old.length} PDF guardados por versiones anteriores? Las fichas gramaticales no se borrarán.`))return;
 for(const item of old){try{await mediaRemove(item.id);}catch(e){}}
 state.pdfCatalog=[];save();renderWords();showToast('PDF antiguos eliminados.');
}

/* Delegación de eventos: escribir nunca vuelve a dibujar campos anteriores. */
document.addEventListener('input',ev=>{
 if(ev.target.id==='readingNotes'){state.reading.notes=ev.target.value;save();}
 if(ev.target.id==='writingDraft'){state.writing.drafts[writingKey()]=ev.target.value;save();updateWordCount(ev.target.value);}
 if(ev.target.id==='writingCustom'){state.writing.customPrompt=ev.target.value;save();}
 if(ev.target.id==='speakingNotes'){state.speaking.notes[state.speaking.index]=ev.target.value;save();}
 if(ev.target.dataset.connectorKey){state.connectorBatch.drafts[ev.target.dataset.connectorKey]=ev.target.value;save();return;}
 if(ev.target.id==='listenAnswer'){state.listening.answers[state.listening.index]=ev.target.value;save();}
 if(ev.target.dataset.key&&currentModule){const item=currentItem(currentModule);if(item){const key=qid(item);state.drafts[key]??={};state.drafts[key][ev.target.dataset.key]=ev.target.value;save();}}
 if(ev.target.id==='wordSearch'){wordQuery=ev.target.value;const list=state.bank.filter(i=>`${i.de} ${i.es} ${i.source||''}`.toLocaleLowerCase().includes(wordQuery.toLocaleLowerCase()));document.getElementById('wordResults').innerHTML=list.map(wordHTML).join('')||'<div class="empty">Sin resultados.</div>';}
});
document.addEventListener('change',ev=>{
 if(ev.target.id==='readingPDF')saveReadingPDF(ev.target.files?.[0]);
 if(ev.target.id==='localAudio')saveLocalAudio(ev.target.files?.[0]);
 if(ev.target.id==='possessiveSelect'){state.possessiveChoice=ev.target.value;save();renderQuestion();return;}
 if(ev.target.id==='writingMode'){state.writing.mode=ev.target.value;save();renderWriting();}
 if(ev.target.id==='writingTopic'){state.writing.topic=Number(ev.target.value)||0;save();renderWriting();}
if(ev.target.dataset.key&&currentModule){const item=currentItem(currentModule);if(item){const key=qid(item);state.drafts[key]??={};state.drafts[key][ev.target.dataset.key]=ev.target.value;save();}}if(ev.target.id==='fileImport')importFile(ev.target.files?.[0]);
 if(ev.target.id==='vocabPDFImport'){preparePDFExtraction(ev.target.files?.[0]);ev.target.value='';}});
document.addEventListener('submit',ev=>{if(ev.target.id==='addWord'){ev.preventDefault();const fd=new FormData(ev.target);const de=String(fd.get('de')||'').trim();const es=String(fd.get('es')||'').trim();if(!de||!es)return;addRecords([{type:'pending',de,es,source:'Anotada por mí'}]);}});
/* Tab y Mayús+Tab usan el orden NATIVO del navegador, sin interceptar pulsaciones.
   Intro sigue avanzando desde campos de texto sin volver a dibujar la ficha. */
function focusAdjacentField(origin, direction){
 const fields=Array.from(main.querySelectorAll('input[data-key]:not([readonly]):not([disabled]),select[data-key]:not([disabled])'));
 const index=fields.indexOf(origin);
 if(index<0)return false;
 const target=fields[index+direction];
 if(target){target.focus();target.scrollIntoView({block:'nearest'});return true;}
 if(direction===1){const checkBtn=main.querySelector('[data-action="check"]');if(checkBtn){checkBtn.focus();checkBtn.scrollIntoView({block:'nearest'});return true;}}
 return false;
}
document.addEventListener('keydown',ev=>{
 if(!currentModule||!ev.target.matches('input[data-key],select[data-key]')||ev.isComposing)return;
 if(ev.key==='Enter'&&ev.target.matches('input[data-key]')){
  if(focusAdjacentField(ev.target,1))ev.preventDefault();
 }
});
document.addEventListener('click',ev=>{const nav=ev.target.closest('[data-nav]');if(nav){setView(nav.dataset.nav);return;}if(ev.target.closest('#brand')){setView('home');return;}const mod=ev.target.closest('[data-module]');if(mod){setView('practice',mod.dataset.module);return;}const decl=ev.target.closest('[data-declension-filter]');if(decl){state.declensionFilter=decl.dataset.declensionFilter;state.index.noun=0;save();renderQuestion();return;}const mode=ev.target.closest('[data-declension-mode]');if(mode){state.declensionMode=mode.dataset.declensionMode;save();renderQuestion();return;}
 const rm=ev.target.closest('[data-remove]');if(rm){const id=rm.dataset.remove;const item=state.bank.find(i=>i.id===id);if(item?.type==='pending'&&confirm(`¿Eliminar ${item.de} de tus palabras pendientes?`)){state.bank=state.bank.filter(i=>i.id!==id);save();renderWords();}return;}const a=ev.target.closest('[data-action]');if(!a)return;switch(a.dataset.action){case 'open-modules':setView('practice');break;case 'words':setView('words');break;case 'check':handleCheck();break;case 'next':nextQuestion();break;case 'retry':retryQuestion();break;case 'clear-all':clearQuestion(false);break;case 'clear-errors':clearQuestion(true);break;case 'prime-repeat':launchPrimeOther(true);break;case 'prime-next':launchPrimeOther(false);break;case 'prime-skip':skipPrimeGroup();break;case 'connector-check':checkConnectorBatch();break;case 'connector-next':newConnectorBatch();renderConnectorBatch();break;case 'pdf-review-save':commitPDFReview();break;case 'pdf-review-cancel':previewPDF=null;document.getElementById('pdfReviewPanel').innerHTML='';break;case 'clear-old-pdfs':clearLegacyPDFs();break;case 'ai-copy':copyAIPrompt();break;case 'ai-close':document.getElementById('aiDialog')?.remove();break;case 'export':exportData();break;case 'toggle-translation':{const item=currentItem(currentModule);if(item){const k=qid(item);state.translationReveal[k]=!state.translationReveal[k];save();renderQuestion();}break;}case 'pdf-open':openReadingPDF();break;case 'pdf-clear':clearReadingPDF();break;case 'reading-ai':prepareAI('reading');break;case 'writing-ai':prepareAI('writing');break;case 'writing-new-ai':prepareAI('writing-prompt');break;case 'listen-play':playGerman();break;case 'listen-transcript':toggleTranscript();break;case 'listen-check':checkListening();break;case 'listen-next':state.listening.index=(state.listening.index+1)%HEARING.length;save();renderListening();break;case 'audio-open':openLocalAudio();break;case 'audio-clear':clearLocalAudio();break;case 'speak-start':startSpeechRecording();break;case 'speak-stop':stopSpeechRecording();break;case 'speak-next':state.speaking.index=(state.speaking.index+1)%SPEAK_TOPICS.length;save();renderSpeaking();break;case 'speaking-ai':prepareAI('speaking');break;case 'speak-play':playSpeechRecording();break;}});
window.addEventListener('online',updateStatus);window.addEventListener('offline',updateStatus);
updateStatus();render();
if('serviceWorker' in navigator&&location.protocol==='https:'||('serviceWorker' in navigator&&location.hostname==='localhost')){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.info('No se pudo registrar el modo sin conexión:',err)));
}
