/* Cuarta ampliación: verbos, pronunciación y conversaciones. */

/* ======================= VERBOS =======================
   pr: presente (6 formas) · pp: participio · aux: auxiliar · fs: raíz del futuro
   sj: subjuntivo (si es irregular) · im: imperfecto (solo si es irregular) */
window.VERBS = [];
function VB(inf, es, pr, pp, aux, fs, sj, im) { window.VERBS.push({ inf, es, pr: pr.split(','), pp, aux, fs, sj: sj ? sj.split(',') : null, im: im ? im.split(',') : null }); }
VB('être', 'ser, estar', 'suis,es,est,sommes,êtes,sont', 'été', 'avoir', 'ser', 'sois,sois,soit,soyons,soyez,soient', 'étais,étais,était,étions,étiez,étaient');
VB('avoir', 'tener, haber', 'ai,as,a,avons,avez,ont', 'eu', 'avoir', 'aur', 'aie,aies,ait,ayons,ayez,aient');
VB('aller', 'ir', 'vais,vas,va,allons,allez,vont', 'allé', 'être', 'ir', 'aille,ailles,aille,allions,alliez,aillent');
VB('faire', 'hacer', 'fais,fais,fait,faisons,faites,font', 'fait', 'avoir', 'fer', 'fasse,fasses,fasse,fassions,fassiez,fassent');
VB('dire', 'decir', 'dis,dis,dit,disons,dites,disent', 'dit', 'avoir', 'dir');
VB('pouvoir', 'poder', 'peux,peux,peut,pouvons,pouvez,peuvent', 'pu', 'avoir', 'pourr', 'puisse,puisses,puisse,puissions,puissiez,puissent');
VB('vouloir', 'querer', 'veux,veux,veut,voulons,voulez,veulent', 'voulu', 'avoir', 'voudr', 'veuille,veuilles,veuille,voulions,vouliez,veuillent');
VB('savoir', 'saber', 'sais,sais,sait,savons,savez,savent', 'su', 'avoir', 'saur', 'sache,saches,sache,sachions,sachiez,sachent');
VB('venir', 'venir', 'viens,viens,vient,venons,venez,viennent', 'venu', 'être', 'viendr');
VB('voir', 'ver', 'vois,vois,voit,voyons,voyez,voient', 'vu', 'avoir', 'verr');
VB('prendre', 'coger, tomar', 'prends,prends,prend,prenons,prenez,prennent', 'pris', 'avoir', 'prendr');
VB('devoir', 'deber', 'dois,dois,doit,devons,devez,doivent', 'dû', 'avoir', 'devr');
VB('mettre', 'poner', 'mets,mets,met,mettons,mettez,mettent', 'mis', 'avoir', 'mettr');
VB('parler', 'hablar', 'parle,parles,parle,parlons,parlez,parlent', 'parlé', 'avoir', 'parler');
VB('aimer', 'amar, gustar', 'aime,aimes,aime,aimons,aimez,aiment', 'aimé', 'avoir', 'aimer');
VB('manger', 'comer', 'mange,manges,mange,mangeons,mangez,mangent', 'mangé', 'avoir', 'manger');
VB('finir', 'terminar', 'finis,finis,finit,finissons,finissez,finissent', 'fini', 'avoir', 'finir');
VB('choisir', 'elegir', 'choisis,choisis,choisit,choisissons,choisissez,choisissent', 'choisi', 'avoir', 'choisir');
VB('partir', 'irse', 'pars,pars,part,partons,partez,partent', 'parti', 'être', 'partir');
VB('sortir', 'salir', 'sors,sors,sort,sortons,sortez,sortent', 'sorti', 'être', 'sortir');
VB('dormir', 'dormir', 'dors,dors,dort,dormons,dormez,dorment', 'dormi', 'avoir', 'dormir');
VB('lire', 'leer', 'lis,lis,lit,lisons,lisez,lisent', 'lu', 'avoir', 'lir');
VB('écrire', 'escribir', 'écris,écris,écrit,écrivons,écrivez,écrivent', 'écrit', 'avoir', 'écrir');
VB('boire', 'beber', 'bois,bois,boit,buvons,buvez,boivent', 'bu', 'avoir', 'boir');
VB('connaître', 'conocer', 'connais,connais,connaît,connaissons,connaissez,connaissent', 'connu', 'avoir', 'connaîtr');
VB('croire', 'creer', 'crois,crois,croit,croyons,croyez,croient', 'cru', 'avoir', 'croir');
VB('attendre', 'esperar', 'attends,attends,attend,attendons,attendez,attendent', 'attendu', 'avoir', 'attendr');
VB('vendre', 'vender', 'vends,vends,vend,vendons,vendez,vendent', 'vendu', 'avoir', 'vendr');
VB('ouvrir', 'abrir', 'ouvre,ouvres,ouvre,ouvrons,ouvrez,ouvrent', 'ouvert', 'avoir', 'ouvrir');
VB('recevoir', 'recibir', 'reçois,reçois,reçoit,recevons,recevez,reçoivent', 'reçu', 'avoir', 'recevr');
VB('vivre', 'vivir', 'vis,vis,vit,vivons,vivez,vivent', 'vécu', 'avoir', 'vivr');
VB('comprendre', 'entender', 'comprends,comprends,comprend,comprenons,comprenez,comprennent', 'compris', 'avoir', 'comprendr');
VB('acheter', 'comprar', 'achète,achètes,achète,achetons,achetez,achètent', 'acheté', 'avoir', 'achèter');
VB('appeler', 'llamar', 'appelle,appelles,appelle,appelons,appelez,appellent', 'appelé', 'avoir', 'appeller');
VB('courir', 'correr', 'cours,cours,court,courons,courez,courent', 'couru', 'avoir', 'courr');
VB('tenir', 'sostener, tener', 'tiens,tiens,tient,tenons,tenez,tiennent', 'tenu', 'avoir', 'tiendr');

/* ======================= PRONUNCIACIÓN =======================
   Pares mínimos: «palabra|traducción» separadas por « / » */
window.PHON = [];
function PH(id, t, th, pairs) {
  const ln = s => s.trim().split('\n').map(x => x.trim()).filter(Boolean);
  window.PHON.push({ id, t, th, pairs: ln(pairs).map(x => x.split(' / ').map(p => { const [fr, es] = p.split('|'); return { fr, es }; })) });
}
PH('u-ou', 'La u y la ou', `
# El sonido u francés
El sonido más difícil para nosotros. Pon los labios redondos como para decir «u»… y di «i» sin moverlos.
> tu, vu, rue, bu | tú, visto, calle, bebido
# El sonido ou
**ou** se pronuncia como nuestra «u» de siempre.
> tout, vous, roue, bout | todo, vosotros, rueda, extremo
# ¿Por qué importa?
Si confundes los dos, cambias de palabra: **dessus** (encima) / **dessous** (debajo), **pur** (puro) / **pour** (para).
! El catalán no tiene este sonido, pero sí lo tiene el francés del Rosselló. Truco: di «i» con morritos de beso.
`, `
tu|tú / tout|todo
vu|visto / vous|vosotros
rue|calle / roue|rueda
dessus|encima / dessous|debajo
pur|puro / pour|para
bu|bebido / bout|extremo
`);
PH('nasales', 'Las vocales nasales', `
# Cuatro sonidos «por la nariz»
Cuando una vocal va seguida de **n** o **m** (y luego no hay otra vocal), la n no se pronuncia: la vocal se nasaliza.
* **an / en** → como una «a» nasal: enfant, temps, vent
* **on** → una «o» nasal: bon, son, nom
* **in / ain / ein** → una «e» abierta nasal: vin, pain, plein
* **un** → hoy casi igual que in: un, brun
# Cuando NO es nasal
Si detrás de la n viene vocal, se pronuncia normal: **bon** (nasal) / **bonne** (bo-ne).
> bon, bonne | bueno, buena
> plein, pleine | lleno, llena
! Escucha la diferencia entre «vent» (viento) y «vin» (vino): ¡en un restaurante importa!
`, `
vent|viento / vont|van
sans|sin / son|su, sonido
temps|tiempo / ton|tu, tono
blanc|blanco / blond|rubio
vin|vino / vent|viento
bain|baño / banc|banco
plein|lleno / plan|plano
`);
PH('le-les', 'Le / les: singular o plural', `
# El plural se oye en el artículo
La -s del plural no suena, así que la única pista es el artículo:
* **le** suena «le» (e muda, como la vocal neutra catalana)
* **les** suena «lé» (e cerrada)
> le livre, les livres | el libro, los libros
# Lo mismo con de, ce, je
* **de** / **des**: un peu de / des amis
* **ce** / **ces**: ce livre / ces livres
* **je** / **j'ai**: je mange / j'ai mangé (¡presente o pasado!)
! Tu vocal neutra catalana (la de «pare») es casi igual a la e de «le». ¡Ventaja catalana!
`, `
le|el / les|los
de|de / des|unos
ce|este / ces|estos
je fais|hago / j'ai fait|hice
le chat|el gato / les chats|los gatos
je dis|digo / j'ai dit|dije
`);
PH('eu-ou', 'eu, o y ou', `
# El sonido eu
Labios redondos y lengua como para «e»: **deux**, **peu**, **feu**.
Delante de consonante que suena, es más abierto: **peur**, **cœur**, **heure**.
# Compara
> deux, doux | dos, suave
> peur, pour | miedo, para
> cœur, cour | corazón, patio
! El catalán oriental no tiene «eu», pero tu «o» y «u» sí te sirven de punto de partida.
`, `
deux|dos / doux|suave
feu|fuego / fou|loco
peur|miedo / pour|para
cœur|corazón / cour|patio
jeu|juego / joue|mejilla
`);
PH('s-z', 'S sorda y Z sonora', `
# Una s entre vocales suena z
* **ss** = s sorda: poisson (pescado)
* **s** entre vocales = z: poison (veneno)
> poisson, poison | pescado, veneno
> dessert, désert | postre, desierto
# La liaison también hace z
**ils sont** (son) / **ils ont** (tienen, se oye «il-zon»).
! ¡Superventaja catalana! Tú ya distingues «cassa» y «casa», «fossa» y «fosa». Es exactamente lo mismo. Los castellanohablantes no lo oyen.
`, `
poisson|pescado / poison|veneno
dessert|postre / désert|desierto
ils sont|son / ils ont|tienen
cousin|primo / coussin|cojín
nous savons|sabemos / nous avons|tenemos
`);
PH('ch-j', 'ch, j y g', `
# ch y j
* **ch** = como la «x» catalana de «xai»: chat, chien
* **j** y **ge / gi** = como la «j» catalana de «jove»: je, jardin, rouge
> chou, joue | col, mejilla
> cache, cage | escondite, jaula
# gn
**gn** = «ny» catalana: montagne, Espagne, champignon.
! El castellano no tiene estos sonidos, pero el catalán sí: «xoc» y «joc». ¡Los tienes regalados!
`, `
chou|col / joue|mejilla
champ|campo / gens|gente
cache|escondite / cage|jaula
bouche|boca / bouge|se mueve
chère|querida / gère|gestiona
`);
PH('liaison', 'Letras mudas y liaison', `
# Las letras finales no suenan…
**petit, grand, vous, est, et** acaban en letras mudas.
# …excepto en la liaison
Si la palabra siguiente empieza por vocal, la consonante se une a ella:
> les amis | los amigos («lé-za-mi»)
> vous avez | tenéis («vu-za-vé»)
> un petit enfant | un niño pequeño («pe-ti-tan-fan»)
# Así distingues singular y plural
**il arrive** («i-la-riv») / **ils arrivent** («il-za-riv»).
! Como cuando en catalán dices «els_homes» uniendo la s: ¡ya lo haces sin pensar!
`, `
il arrive|llega / ils arrivent|llegan
elle aime|ella ama / elles aiment|ellas aman
un ami|un amigo / des amis|unos amigos
il a|él tiene / ils ont|ellos tienen
`);
PH('r', 'La R francesa', `
# La R de garganta
La **r** francesa se hace al fondo de la boca, como una «j» suave sin fuerza, casi como hacer gárgaras.
> Paris, rouge, merci, très | París, rojo, gracias, muy
# Truco para practicar
Di «ka-ga-ka-ga» y luego relaja: la r está en el mismo sitio que la «g».
Empieza con palabras donde va detrás de otra consonante: **très, gros, crème, France**.
# La r final
**-er** de los infinitivos NO suena: parler = «parlé». Pero **mer, fer, hiver** sí la pronuncian.
! La r catalana de «carro» es de lengua; aquí la lengua descansa abajo y trabaja la garganta.
`, `
roue|rueda / loue|alquila
rire|reír / lire|leer
rond|redondo / long|largo
rang|fila / lent|lento
`);

/* ======================= CONVERSACIONES =======================
   N|frase del personaje|traducción · U|respuesta correcta|falsa|falsa|traducción */
window.CONVS = [];
function CV(id, lv, t, who, txt) {
  const ln = txt.trim().split('\n').map(x => x.trim()).filter(Boolean).map(x => x.split('|'));
  window.CONVS.push({ id, lv, t, who, turns: ln.map(a => a[0] === 'N' ? { n: a[1], es: a[2] } : { ok: a[1], bad: [a[2], a[3]], es: a[4] }) });
}
CV('c-boulangerie', 'A1', 'En la panadería', 'La boulangère', `
N|Bonjour ! Qu'est-ce que je vous sers ?|¡Hola! ¿Qué le pongo?
U|Bonjour ! Une baguette, s'il vous plaît.|Bonsoir, je suis une baguette.|Au revoir, madame !|¡Hola! Una baguette, por favor.
N|Bien cuite ou pas trop cuite ?|¿Bien hecha o no muy hecha?
U|Pas trop cuite, s'il vous plaît.|J'ai vingt ans.|Je m'appelle Paul.|No muy hecha, por favor.
N|Et avec ceci ?|¿Algo más?
U|Deux croissants aussi.|Il fait beau.|Je suis fatigué.|También dos cruasanes.
N|Ça fait trois euros cinquante.|Son tres euros cincuenta.
U|Voilà. Merci, bonne journée !|Enchanté, madame.|Je ne mange pas de pain.|Aquí tiene. Gracias, ¡buen día!
N|Merci, à vous aussi !|¡Gracias, igualmente!
`);
CV('c-fete', 'A1', 'Conocer a alguien en una fiesta', 'Julien', `
N|Salut ! Je m'appelle Julien. Et toi ?|¡Hola! Me llamo Julien. ¿Y tú?
U|Salut ! Moi, c'est Marc. Enchanté !|J'ai trois sœurs.|Il est huit heures.|¡Hola! Yo soy Marc. ¡Encantado!
N|Tu n'es pas français, non ?|No eres francés, ¿no?
U|Non, je suis espagnol, de Barcelone.|Oui, j'aime le fromage.|Non, j'ai faim.|No, soy español, de Barcelona.
N|Ah, super ! Tu parles très bien français !|¡Ah, genial! ¡Hablas muy bien francés!
U|Merci ! J'apprends depuis quelques mois.|Je suis malade.|C'est combien ?|¡Gracias! Aprendo desde hace unos meses.
N|Tu veux boire quelque chose ?|¿Quieres beber algo?
U|Oui, je veux bien un jus d'orange.|Non, je m'appelle Julien.|Oui, je vais à la gare.|Sí, un zumo de naranja, gracias.
`);
CV('c-chemin', 'A2', 'Preguntar el camino', 'Un passant', `
U|Excusez-moi, monsieur, je cherche la gare.|Salut, tu es la gare ?|Je voudrais un café.|Perdone, señor, busco la estación.
N|La gare ? C'est assez loin. Vous êtes à pied ?|¿La estación? Está bastante lejos. ¿Va a pie?
U|Oui, je suis à pied.|Oui, j'ai dix ans.|Non, je suis triste.|Sí, voy a pie.
N|Alors, allez tout droit, puis prenez la deuxième rue à gauche.|Entonces siga recto y luego coja la segunda calle a la izquierda.
U|La deuxième à gauche… C'est à combien de minutes ?|J'aime le football.|Je n'ai pas de frère.|La segunda a la izquierda… ¿A cuántos minutos está?
N|À peu près quinze minutes. Sinon, il y a le bus numéro trois.|Unos quince minutos. Si no, está el autobús número tres.
U|Merci beaucoup, vous êtes très gentil !|Je déteste les bus.|Bonne nuit !|¡Muchas gracias, es usted muy amable!
`);
CV('c-hotel', 'A2', 'Llegar al hotel', 'Le réceptionniste', `
N|Bonsoir, bienvenue à l'hôtel du Parc.|Buenas noches, bienvenido al hotel du Parc.
U|Bonsoir, j'ai une réservation au nom de García.|Bonsoir, je voudrais une pizza.|Bonsoir, il pleut beaucoup.|Buenas noches, tengo una reserva a nombre de García.
N|Oui, une chambre double pour deux nuits. Vous avez une pièce d'identité ?|Sí, una habitación doble para dos noches. ¿Tiene un documento de identidad?
U|Oui, voici mon passeport.|Non, je n'ai pas faim.|Oui, j'adore les chats.|Sí, aquí tiene mi pasaporte.
N|Merci. Le petit-déjeuner est servi de sept heures à dix heures.|Gracias. El desayuno se sirve de siete a diez.
U|Parfait. Le wifi est gratuit ?|Je me lève à midi.|Où est la plage ?|Perfecto. ¿El wifi es gratis?
N|Oui, le mot de passe est sur la carte. Voici votre clé, chambre 214.|Sí, la contraseña está en la tarjeta. Aquí tiene su llave, habitación 214.
U|Merci beaucoup, bonne soirée !|Je n'aime pas cette chambre.|Au revoir, je pars.|¡Muchas gracias, buenas noches!
`);
CV('c-pharmacie', 'A2', 'En la farmacia', 'La pharmacienne', `
N|Bonjour, je peux vous aider ?|Hola, ¿puedo ayudarle?
U|Bonjour, j'ai mal à la gorge et je tousse.|Bonjour, je voudrais un pantalon.|Bonjour, il fait chaud.|Hola, me duele la garganta y toso.
N|Depuis quand ?|¿Desde cuándo?
U|Depuis deux jours.|Pour deux personnes.|À huit heures.|Desde hace dos días.
N|Vous avez de la fièvre ?|¿Tiene fiebre?
U|Non, je n'ai pas de fièvre.|Non, je n'ai pas de voiture.|Oui, j'ai un chien.|No, no tengo fiebre.
N|Alors je vous conseille ce sirop. Trois fois par jour.|Entonces le aconsejo este jarabe. Tres veces al día.
U|D'accord. Je dois le prendre avant ou après les repas ?|D'accord, je prends le train.|Non merci, je préfère le vin.|De acuerdo. ¿Tengo que tomarlo antes o después de las comidas?
N|Après les repas. Et buvez beaucoup d'eau !|Después de las comidas. ¡Y beba mucha agua!
`);
CV('c-boutique', 'A2', 'Comprar ropa', 'Le vendeur', `
N|Bonjour ! Vous cherchez quelque chose ?|¡Hola! ¿Busca algo?
U|Oui, je cherche un pull pour l'hiver.|Oui, je cherche mon frère.|Non, je suis professeur.|Sí, busco un jersey para el invierno.
N|Quelle taille faites-vous ?|¿Qué talla usa?
U|Je fais du M, je crois.|Je fais du sport.|Je fais la cuisine.|Uso la M, creo.
N|Celui-ci est très joli, en bleu ou en gris.|Este es muy bonito, en azul o en gris.
U|Je peux essayer le bleu ?|Je peux manger le bleu ?|Le bleu est un animal ?|¿Puedo probarme el azul?
N|Bien sûr, les cabines sont au fond. … Alors, ça vous va ?|Claro, los probadores están al fondo. … ¿Qué tal le queda?
U|Il me va très bien. Je le prends !|Il est malade.|Il pleut dehors.|Me queda muy bien. ¡Me lo llevo!
`);
CV('c-resto', 'B1', 'Reservar por teléfono', 'Le restaurant', `
N|Restaurant La Petite Maison, bonjour !|Restaurante La Petite Maison, ¡buenos días!
U|Bonjour, je voudrais réserver une table pour samedi soir.|Bonjour, je suis fatigué ce soir.|Bonjour, vous avez un chien ?|Hola, querría reservar una mesa para el sábado por la noche.
N|Pour combien de personnes ?|¿Para cuántas personas?
U|Pour quatre personnes, vers vingt heures.|Pour quatre euros, s'il vous plaît.|Pour mon anniversaire, hier.|Para cuatro personas, hacia las ocho.
N|Désolé, à vingt heures c'est complet. Vingt et une heures, ça vous irait ?|Lo siento, a las ocho está completo. ¿Le iría bien a las nueve?
U|Oui, ça nous convient. Ce serait possible d'avoir une table en terrasse ?|Non, je n'aime pas les heures.|Oui, j'ai vingt et un ans.|Sí, nos va bien. ¿Sería posible tener una mesa en la terraza?
N|Je vais voir ce que je peux faire. C'est à quel nom ?|Voy a ver qué puedo hacer. ¿A qué nombre?
U|Au nom de Ferrer. F-E-R-R-E-R.|Au nom du père.|Au revoir et merci.|A nombre de Ferrer. F-E-R-R-E-R.
N|C'est noté, monsieur Ferrer. À samedi !|Apuntado, señor Ferrer. ¡Hasta el sábado!
`);
CV('c-entretien', 'B1', 'Entrevista de trabajo', 'La recruteuse', `
N|Bonjour, asseyez-vous. Pouvez-vous vous présenter ?|Buenos días, siéntese. ¿Puede presentarse?
U|Bien sûr. Je m'appelle Laura, j'ai vingt-six ans et je suis ingénieure.|Oui, je suis assise.|Non, je préfère rester debout toute la journée.|Claro. Me llamo Laura, tengo veintiséis años y soy ingeniera.
N|Pourquoi voulez-vous travailler chez nous ?|¿Por qué quiere trabajar con nosotros?
U|Parce que votre entreprise est innovante et que je voudrais relever de nouveaux défis.|Parce que j'ai faim.|Parce qu'il pleut aujourd'hui.|Porque su empresa es innovadora y me gustaría afrontar nuevos retos.
N|Quel est votre principal défaut ?|¿Cuál es su principal defecto?
U|Je suis parfois trop perfectionniste, mais j'apprends à déléguer.|Je n'ai aucun défaut, je suis parfaite.|Mon défaut, c'est le lundi.|A veces soy demasiado perfeccionista, pero estoy aprendiendo a delegar.
N|Très bien. Avez-vous des questions ?|Muy bien. ¿Tiene alguna pregunta?
U|Oui : comment se passe une journée type dans l'équipe ?|Non, au revoir.|Oui : quelle heure est-il ?|Sí: ¿cómo es un día típico en el equipo?
N|Excellente question ! Je vais vous expliquer.|¡Excelente pregunta! Se lo voy a explicar.
`);
CV('c-voisin', 'B2', 'Una queja al vecino', 'Le voisin', `
U|Bonsoir, excusez-moi de vous déranger. Je suis votre voisin du dessous.|Bonsoir, vous êtes trop bruyant, c'est nul !|Salut, tu as du pain ?|Buenas noches, perdone que le moleste. Soy su vecino de abajo.
N|Ah, bonsoir. Il y a un problème ?|Ah, buenas noches. ¿Hay algún problema?
U|Eh bien, la musique est un peu forte et je dois me lever tôt demain.|Oui, votre chat est bleu.|Non, tout va bien, au revoir.|Pues la música está un poco alta y mañana tengo que levantarme temprano.
N|Oh, je suis désolé, je ne m'en étais pas rendu compte !|¡Oh, lo siento, no me había dado cuenta!
U|Ce n'est pas grave. Est-ce que vous pourriez baisser un peu le son ?|C'est scandaleux, j'appelle la police !|Vous pourriez monter le son ?|No pasa nada. ¿Podría bajar un poco el volumen?
N|Bien sûr, tout de suite. Et désolé encore.|Claro, ahora mismo. Y perdone otra vez.
U|Merci beaucoup, c'est très gentil. Bonne soirée !|Il n'en reste pas moins que je vous déteste.|Pourvu qu'il pleuve !|Muchas gracias, es muy amable. ¡Buenas noches!
`);
CV('c-debat', 'B2', 'Debate entre amigos', 'Camille', `
N|Franchement, je pense que les réseaux sociaux sont dangereux pour les jeunes.|Sinceramente, creo que las redes sociales son peligrosas para los jóvenes.
U|Je comprends ton point de vue, mais ils ont aussi des avantages.|Oui, le chat est sur la table.|Je ne sais pas nager.|Entiendo tu punto de vista, pero también tienen ventajas.
N|Ah bon ? Lesquels ?|¿Ah, sí? ¿Cuáles?
U|Par exemple, ils permettent de rester en contact avec des amis à l'étranger.|Par exemple, j'ai mal à la tête.|Par exemple, il fait beau.|Por ejemplo, permiten estar en contacto con amigos en el extranjero.
N|C'est vrai, mais ils créent aussi de la dépendance.|Es verdad, pero también crean dependencia.
U|Certes, c'est pourquoi il faudrait apprendre à les utiliser avec modération.|Certes, je voudrais un café.|Donc, je vais à la plage.|Es cierto, por eso habría que aprender a usarlas con moderación.
N|Là-dessus, je suis tout à fait d'accord avec toi !|¡En eso estoy totalmente de acuerdo contigo!
`);
CV('c-negociation', 'C1', 'Negociar con un cliente', 'Monsieur Lambert', `
N|Votre proposition est intéressante, mais le prix nous paraît quelque peu élevé.|Su propuesta es interesante, pero el precio nos parece algo elevado.
U|Je comprends tout à fait. Qu'est-ce qui vous semblerait raisonnable ?|C'est votre problème, pas le mien.|Le prix ? Quel prix ?|Lo entiendo perfectamente. ¿Qué le parecería razonable?
N|Une réduction de quinze pour cent nous permettrait de signer rapidement.|Una reducción del quince por ciento nos permitiría firmar rápidamente.
U|Quinze pour cent, c'est difficile. En revanche, nous pourrions vous accorder dix pour cent.|D'accord, cinquante pour cent alors.|Je ne dirais pas non à un café.|El quince por ciento es difícil. En cambio, podríamos concederle un diez por ciento.
N|Dix pour cent… à condition que la livraison soit gratuite ?|Diez por ciento… ¿siempre que la entrega sea gratuita?
U|Ce serait envisageable, pourvu que la commande soit passée avant la fin du mois.|Je m'en doutais, au revoir.|La livraison ? Je n'aime pas.|Sería posible, siempre que el pedido se haga antes de final de mes.
N|Marché conclu ! Je vous envoie le bon de commande dès demain.|¡Trato hecho! Le envío la orden de pedido mañana mismo.
`);
CV('c-cafe-amis', 'C1', 'Charla informal', 'Léo', `
N|T'as vu le match hier soir ? C'était ouf !|¿Viste el partido anoche? ¡Fue una locura!
U|Grave ! J'en revenais pas quand ils ont marqué à la dernière minute.|Veuillez agréer mes salutations distinguées.|Je vous prie de m'excuser, monsieur.|¡Total! No me lo podía creer cuando marcaron en el último minuto.
N|Bon, on se fait un resto ce soir avec les potes ?|Bueno, ¿vamos a un restaurante esta noche con los colegas?
U|Carrément ! Mais pas trop cher, je suis un peu à sec ce mois-ci.|Je vous remercie de votre aimable invitation.|Le restaurant est un lieu de restauration.|¡Por supuesto! Pero no muy caro, que este mes voy un poco justo.
N|T'inquiète, je connais un petit italien sympa et pas cher.|Tranqui, conozco un italiano pequeño, majo y barato.
U|Top ! Envoie-moi l'adresse, j'arrive vers huit heures.|Cordialement, Marc.|Je doute qu'il soit italien.|¡Genial! Mándame la dirección, llego hacia las ocho.
`);
