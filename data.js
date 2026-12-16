/* Contenido del curso. Formato de la teoría:
   "# Título" inicia una tarjeta · "> francés | español" ejemplo con audio
   "= verbo: forma, forma, ..." tabla de conjugación · "* " viñeta
   "! " pista catalana · otra línea = párrafo · **negrita** · ~~tachado~~
   Vocabulario: francés|español|català  ·  Frases: francés|español */
window.LESSONS = [];
function L(id, lv, t, th, v, s) { window.LESSONS.push({ id, lv, t, th, v, s }); }

/* ======================= A1 ======================= */

L('a1-saludos', 'A1', 'Bonjour : saludar', `
# Saludar en francés
El francés y el catalán son primos: los dos vienen del latín y comparten muchísimo. Ya sabes más francés del que crees.
> Bonjour ! | ¡Hola! / ¡Buenos días!
> Bonsoir ! | ¡Buenas tardes / noches!
> Salut ! | ¡Hola! (informal)
> Au revoir ! | ¡Adiós!
# Tu o vous
* **tu**: amigos, familia, niños. Como el «tú».
* **vous**: desconocidos, trabajo, gente mayor… y también el plural «vosotros». Como «usted / vosotros».
> Comment tu t'appelles ? | ¿Cómo te llamas?
> Comment vous appelez-vous ? | ¿Cómo se llama usted?
# La regla de oro de la pronunciación
Las consonantes finales casi nunca suenan: **petit** suena «petí», **Paris** suena «parí».
Excepción: las palabras acabadas en C, R, F, L suelen sonar (piensa en la palabra inglesa **CaReFuL**).
La **u** francesa: pon los labios como para decir «u» y di «i».
! En catalán dices «bon dia»; «bonjour» es literalmente «bon jorn». Y «merci» se parece a «mercès».
`, `
bonjour|hola, buenos días|bon dia
bonsoir|buenas tardes / noches|bona nit, bon vespre
salut|hola (informal)|hola, ei
au revoir|adiós|adéu
merci|gracias|gràcies, mercès
s'il vous plaît|por favor (usted)|si us plau
oui|sí|sí
non|no|no
je m'appelle|me llamo|em dic
enchanté|encantado|encantat
excusez-moi|perdone|perdoni
à bientôt|hasta pronto|fins aviat
`, `
Bonjour, je m'appelle Marie.|Hola, me llamo Marie.
Salut, comment tu t'appelles ?|Hola, ¿cómo te llamas?
Merci beaucoup, madame.|Muchas gracias, señora.
Enchanté, je m'appelle Paul.|Encantado, me llamo Paul.
Au revoir et à bientôt !|¡Adiós y hasta pronto!
Excusez-moi, vous êtes Sophie ?|Perdone, ¿es usted Sophie?
Comment allez-vous ?|¿Cómo está usted?
`);

L('a1-etre', 'A1', 'Être : ser y estar', `
# El verbo être
En francés **être** vale a la vez para «ser» y «estar». ¡Un verbo menos que aprender!
= être: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont
> Je suis espagnol. | Soy español.
> Elle est fatiguée. | Ella está cansada.
# El sujeto es obligatorio
En español dices «soy»; en francés siempre **je suis**. Un verbo sin sujeto no existe.
**on** = «uno / nosotros» (coloquial): **On est contents.** = Estamos contentos.
# Masculino y femenino
Normalmente el femenino añade **-e**: espagnol → espagnol**e**, content → content**e**.
Esa -e hace sonar la consonante final: **petit** («petí») → **petite** («petít»).
> Il est grand. Elle est grande. | Él es alto. Ella es alta.
! «Sóc català / Sóc catalana» → «Je suis catalan / catalane». Como en catalán, el femenino hace sonar la consonante: petit / petita ≈ petit / petite.
`, `
espagnol|español|espanyol
français|francés|francès
catalan|catalán|català
content|contento|content
fatigué|cansado|cansat
grand|alto, grande|gran, alt
petit|pequeño, bajo|petit
étudiant|estudiante|estudiant
professeur|profesor|professor
ami|amigo|amic
malade|enfermo|malalt
heureux|feliz|feliç
`, `
Je suis catalan et je suis étudiant.|Soy catalán y soy estudiante.
Tu es fatigué ?|¿Estás cansado?
Elle est professeur à Barcelone.|Ella es profesora en Barcelona.
Nous sommes amis.|Somos amigos.
Vous êtes français ?|¿Es usted francés?
Ils sont très contents.|Están muy contentos.
Marie est petite mais Paul est grand.|Marie es baja pero Paul es alto.
`);

L('a1-articulos', 'A1', 'Le, la, les : artículos', `
# Le, la, les
= artículo definido: le (masculino), la (femenino), l' (ante vocal o h), les (plural)
> le livre, la maison | el libro, la casa
> l'ami, l'école | el amigo, la escuela
> les livres, les maisons | los libros, las casas
# Un, une, des
> un chat, une voiture | un gato, un coche
> des enfants | (unos) niños
**des** es obligatorio: en español dices «tengo hermanos», en francés **j'ai des frères**.
# El plural no suena
Se añade -s (o -x), pero no se pronuncia. ¿Cómo se sabe si es plural? Por el artículo: **le chat / les chats** suenan «le sha / le sha»: solo cambia «le / lé».
! El género a veces coincide con el catalán y no con el castellano: **la dent** (la dent / el diente). Pero ojo: **le lait** es masculino (la llet / la leche).
`, `
la maison|la casa|la casa
le livre|el libro|el llibre
le chat|el gato|el gat
le chien|el perro|el gos
la voiture|el coche|el cotxe
la table|la mesa|la taula
la femme|la mujer|la dona
l'homme|el hombre|l'home
l'enfant|el niño, la niña|el nen, la nena
la pomme|la manzana|la poma
la clé|la llave|la clau
le lit|la cama|el llit
`, `
Le chat est sur la table.|El gato está sobre la mesa.
J'ai un chien et deux chats.|Tengo un perro y dos gatos.
La maison est très grande.|La casa es muy grande.
Les enfants sont dans la voiture.|Los niños están en el coche.
C'est une pomme.|Es una manzana.
L'homme et la femme sont amis.|El hombre y la mujer son amigos.
Où sont les clés ?|¿Dónde están las llaves?
`);

L('a1-avoir', 'A1', 'Avoir y la negación', `
# El verbo avoir (tener / haber)
= avoir: j'ai, tu as, il / elle / on a, nous avons, vous avez, ils / elles ont
**je** se convierte en **j'** delante de vocal: j'ai.
# La edad y las sensaciones se «tienen»
> J'ai vingt ans. | Tengo veinte años.
> J'ai faim. J'ai soif. | Tengo hambre. Tengo sed.
> J'ai froid. J'ai chaud. | Tengo frío. Tengo calor.
**il y a** = hay: **Il y a un problème.** (Hay un problema.)
# La negación: ne … pas
El verbo va en medio de **ne** y **pas**:
> Je ne suis pas fatigué. | No estoy cansado.
> Je n'ai pas faim. | No tengo hambre.
Tras la negación, **un / une / des → de (d')**: J'ai un chat → Je n'ai **pas de** chat.
! ¡El catalán te ayuda! «No tinc **pas** gana» usa el mismo «pas». Y «il y a» es tu «hi ha». Hablando, los franceses se comen el «ne»: «J'ai pas faim».
`, `
l'an|el año|l'any
le frère|el hermano|el germà
la sœur|la hermana|la germana
la faim|el hambre|la gana
la soif|la sed|la set
le froid|el frío|el fred
le chaud|el calor|la calor
l'argent|el dinero|els diners
le temps|el tiempo|el temps
le travail|el trabajo|la feina
le problème|el problema|el problema
il y a|hay|hi ha
`, `
J'ai vingt ans.|Tengo veinte años.
Tu as faim ?|¿Tienes hambre?
Je n'ai pas de frère.|No tengo hermanos.
Nous avons froid.|Tenemos frío.
Elle n'est pas malade.|Ella no está enferma.
Ils ont deux sœurs.|Tienen dos hermanas.
Il n'y a pas de problème.|No hay problema.
`);

L('a1-er', 'A1', 'Verbos en -er', `
# Verbos en -ER (el 90 % de los verbos)
Quita -er y añade: -e, -es, -e, -ons, -ez, -ent.
= parler: je parle, tu parles, il / elle parle, nous parlons, vous parlez, ils / elles parlent
# El truco del sonido
**parle, parles, parle, parlent** ¡suenan igual! («parl»). Solo **nous** (-on) y **vous** (-é) cambian. En la práctica aprendes 3 sonidos, no 6.
> Nous habitons à Barcelone. | Vivimos en Barcelona.
Ojo: manger → nous **mangeons** (la e se queda para que suene «j»).
# Aimer = gustar y querer
«Me gusta» se dice al revés: **j'aime** (yo amo), y siempre con artículo.
> J'aime le chocolat. | Me gusta el chocolate.
! Los verbos en -er franceses son tus verbos en -ar: parler = parlar, chanter = cantar, danser = dansar. Si un verbo catalán acaba en -ar, prueba a cambiarlo por -er: acertarás muchas veces.
`, `
parler|hablar|parlar
aimer|gustar, querer|estimar, agradar
manger|comer|menjar
habiter|vivir (residir)|viure
travailler|trabajar|treballar
écouter|escuchar|escoltar
regarder|mirar|mirar
chercher|buscar|cercar, buscar
jouer|jugar; tocar (instrumento)|jugar; tocar
chanter|cantar|cantar
danser|bailar|ballar
étudier|estudiar|estudiar
`, `
Je parle français et catalan.|Hablo francés y catalán.
Tu habites à Paris ?|¿Vives en París?
Nous mangeons une pomme.|Comemos una manzana.
Elle aime la musique.|A ella le gusta la música.
Vous travaillez ici ?|¿Trabajáis aquí?
Ils regardent la télé.|Miran la tele.
Je cherche mes clés.|Busco mis llaves.
`);

L('a1-numeros', 'A1', 'Números y la hora', `
# Contar hasta 20
un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt.
> un, deux, trois, quatre, cinq | uno, dos, tres, cuatro, cinco
# Hasta 100: el francés cuenta de 20 en 20
trente (30), quarante (40), cinquante (50), soixante (60). Luego:
* **70 = soixante-dix** (60 + 10)
* **80 = quatre-vingts** (4 × 20)
* **90 = quatre-vingt-dix** (4 × 20 + 10)
> soixante-quinze | setenta y cinco (60 + 15)
> quatre-vingt-trois | ochenta y tres (4 × 20 + 3)
# La hora
> Quelle heure est-il ? | ¿Qué hora es?
> Il est trois heures. | Son las tres.
> Il est huit heures et demie. | Son las ocho y media.
> Il est midi. Il est minuit. | Es mediodía. Es medianoche.
! «Quina hora és?» ≈ «Quelle heure est-il ?». En Bélgica y Suiza dicen septante (70) y nonante (90): ¡mucho más lógico!
`, `
un|uno|un
deux|dos|dos
trois|tres|tres
quatre|cuatro|quatre
cinq|cinco|cinc
six|seis|sis
sept|siete|set
huit|ocho|vuit
neuf|nueve|nou
dix|diez|deu
vingt|veinte|vint
cent|cien|cent
l'heure|la hora|l'hora
midi|mediodía|migdia
`, `
Il est trois heures.|Son las tres.
J'ai deux frères et une sœur.|Tengo dos hermanos y una hermana.
Quelle heure est-il ?|¿Qué hora es?
Il est huit heures et demie.|Son las ocho y media.
Nous avons cent livres.|Tenemos cien libros.
On mange à midi.|Comemos a mediodía.
`);

L('a1-preguntas', 'A1', 'Hacer preguntas', `
# Tres formas de preguntar
* Entonación (informal): **Tu parles français ?**
* Est-ce que (neutra): **Est-ce que tu parles français ?**
* Inversión (formal): **Parles-tu français ?**
# Palabras interrogativas
> Où habites-tu ? | ¿Dónde vives?
> Quand est-ce que tu manges ? | ¿Cuándo comes?
> Comment ça va ? | ¿Qué tal?
> Pourquoi ? Parce que… | ¿Por qué? Porque…
> Qu'est-ce que c'est ? | ¿Qué es esto?
# Quel, quelle, quels, quelles
«Qué / cuál» delante de un nombre; concuerda con él:
> Quel âge as-tu ? | ¿Cuántos años tienes?
> Quelle heure est-il ? | ¿Qué hora es?
! «Qu'est-ce que» parece un trabalenguas: piénsalo como «¿qué es lo que…?». Qu'est-ce que tu manges ? = ¿Qué es lo que comes? Y «quel / quelle» es tu «quin / quina».
`, `
où|dónde|on
quand|cuándo|quan
comment|cómo|com
pourquoi|por qué|per què
parce que|porque|perquè
qui|quién|qui
combien|cuánto|quant
quel, quelle|qué, cuál|quin, quina
qu'est-ce que|qué (es lo que)|què
ça va|qué tal; va bien|què tal; va bé
`, `
Où est-ce que tu habites ?|¿Dónde vives?
Comment ça va ?|¿Qué tal?
Quel âge as-tu ?|¿Cuántos años tienes?
Pourquoi tu es fatigué ?|¿Por qué estás cansado?
Qu'est-ce que tu regardes ?|¿Qué miras?
Combien ça coûte ?|¿Cuánto cuesta?
Qui est-ce ?|¿Quién es?
`);

L('a1-familia', 'A1', 'La familia y los posesivos', `
# Los posesivos
Concuerdan con la cosa poseída, no con el dueño:
* **mon** (masc.) / **ma** (fem.) / **mes** (plural) → mi / mis
* **ton / ta / tes** → tu / tus
* **son / sa / ses** → su / sus (de él o de ella)
* **notre / nos** → nuestro(s)
* **votre / vos** → vuestro(s), su (de usted)
* **leur / leurs** → su / sus (de ellos)
> mon père, ma mère, mes parents | mi padre, mi madre, mis padres
# Mon delante de vocal
Si la palabra femenina empieza por vocal se usa **mon**, para que suene bien: **mon amie** (mi amiga), **mon école**.
# Son / sa: ¿de quién?
**sa maison** = su casa (de él o de ella). Depende de «maison» (femenino), no del dueño.
! Como en catalán, pero sin artículo: «el meu pare, la meva mare» → «mon père, ma mère».
`, `
le père|el padre|el pare
la mère|la madre|la mare
les parents|los padres; los parientes|els pares
le fils|el hijo|el fill
la fille|la hija; la chica|la filla; la noia
la grand-mère|la abuela|l'àvia
le grand-père|el abuelo|l'avi
l'oncle|el tío|l'oncle
la tante|la tía|la tia
le cousin|el primo|el cosí
le mari|el marido|el marit
la famille|la familia|la família
`, `
Mon père est professeur.|Mi padre es profesor.
Ma sœur a dix ans.|Mi hermana tiene diez años.
Ce sont mes parents.|Son mis padres.
Ton oncle habite à Paris ?|¿Tu tío vive en París?
Sa fille s'appelle Léa.|Su hija se llama Léa.
Nous aimons notre famille.|Queremos a nuestra familia.
Leurs enfants sont petits.|Sus hijos son pequeños.
`);

L('a1-ropa', 'A1', 'Colores y ropa', `
# Los colores concuerdan
blanc / blanche, noir / noire, bleu / bleue, vert / verte, gris / grise. **rouge** y **jaune** ya acaban en -e. **marron** y **orange** no cambian nunca.
Van **detrás** del nombre:
> un pantalon noir, une chemise blanche | un pantalón negro, una camisa blanca
# Llevar ropa: porter y mettre
> Je porte une robe rouge. | Llevo un vestido rojo.
> Il met son manteau. | Se pone el abrigo.
# En la tienda
> C'est combien ? | ¿Cuánto es?
> Je fais du 40. | Uso la talla 40.
> Je peux l'essayer ? | ¿Puedo probármelo?
! «Blanc / blanca, negre / negra, verd / verda» → «blanc / blanche, noir / noire, vert / verte». Mismo patrón. Y «porter» es tu «portar» (portar roba).
`, `
blanc, blanche|blanco|blanc
noir|negro|negre
rouge|rojo|vermell
bleu|azul|blau
vert|verde|verd
jaune|amarillo|groc
le pantalon|el pantalón|els pantalons
la chemise|la camisa|la camisa
le pull|el jersey|el jersei
le manteau|el abrigo|l'abric
porter|llevar (ropa)|portar
essayer|probar(se)|emprovar-se
`, `
Je porte un pull bleu.|Llevo un jersey azul.
Elle a une robe rouge et des chaussures noires.|Tiene un vestido rojo y zapatos negros.
C'est combien, ce pantalon ?|¿Cuánto cuesta este pantalón?
Je peux essayer cette chemise ?|¿Puedo probarme esta camisa?
Mon manteau est vert.|Mi abrigo es verde.
La chemise blanche est très belle.|La camisa blanca es muy bonita.
`);

L('a1-comida', 'A1', 'La comida y el partitivo', `
# El partitivo: du, de la, des
Para cantidades indeterminadas («algo de»):
* **du** (masc.) → du pain
* **de la** (fem.) → de la viande
* **de l'** (ante vocal) → de l'eau
* **des** (plural) → des légumes
> Je mange du pain. | Como pan.
> Tu bois de l'eau ? | ¿Bebes agua?
# Con los gustos, artículo definido
> J'aime le fromage. | Me gusta el queso.
> Je mange du fromage. | Como queso.
# Pedir con educación
> Je voudrais un café, s'il vous plaît. | Querría un café, por favor.
> L'addition, s'il vous plaît. | La cuenta, por favor.
! En francés el partitivo es obligatorio: nunca «je mange pain». Tras la negación, **pas de**: Je ne mange pas de viande. El «en» catalán te sonará: «En vols?» = «Tu en veux ?».
`, `
le pain|el pan|el pa
le fromage|el queso|el formatge
l'eau|el agua|l'aigua
le vin|el vino|el vi
le café|el café|el cafè
le lait|la leche|la llet
la viande|la carne|la carn
le poisson|el pescado|el peix
les légumes|las verduras|les verdures
le fruit|la fruta|la fruita
boire|beber|beure
je voudrais|querría, quisiera|voldria
`, `
Je voudrais un café, s'il vous plaît.|Querría un café, por favor.
Je mange du pain avec du fromage.|Como pan con queso.
Tu bois de l'eau ?|¿Bebes agua?
Elle ne mange pas de viande.|Ella no come carne.
J'aime beaucoup le poisson.|Me gusta mucho el pescado.
L'addition, s'il vous plaît.|La cuenta, por favor.
Nous voudrions du vin rouge.|Querríamos vino tinto.
`);

L('a1-aller', 'A1', 'Aller y venir', `
# Aller (ir) y venir
= aller: je vais, tu vas, il / elle va, nous allons, vous allez, ils / elles vont
= venir: je viens, tu viens, il / elle vient, nous venons, vous venez, ils / elles viennent
# à + le = au
* à + le = **au**: Je vais au cinéma.
* à + la = **à la**: Je vais à la plage.
* à + les = **aux**: aux toilettes
* de + le = **du**: Je viens du marché. de + les = **des**.
# Ciudades y países
* ciudad: **à** Paris, **à** Barcelone
* país femenino (acaba en -e): **en** France, **en** Espagne
* país masculino: **au** Portugal, **au** Japon
! FALSO AMIGO GORDO: «**Je vais manger**» NO es «vaig menjar» (pasado). Es FUTURO: «voy a comer». El francés usa aller + infinitivo como el castellano «ir a».
`, `
aller|ir|anar
venir|venir|venir
la gare|la estación de tren|l'estació
la plage|la playa|la platja
l'école|la escuela|l'escola
la ville|la ciudad|la ciutat
le magasin|la tienda|la botiga
le marché|el mercado|el mercat
le cinéma|el cine|el cinema
la rue|la calle|el carrer
le pays|el país|el país
demain|mañana|demà
`, `
Je vais à la plage.|Voy a la playa.
Tu viens au cinéma ce soir ?|¿Vienes al cine esta noche?
Nous allons en France demain.|Vamos a Francia mañana.
Elle vient de Barcelone.|Ella viene de Barcelona.
Ils vont au marché.|Van al mercado.
Je vais manger avec mes amis.|Voy a comer con mis amigos.
La gare est dans cette rue.|La estación está en esta calle.
`);

/* ======================= A2 ======================= */

L('a2-ir-re', 'A2', 'Verbos en -ir y -re', `
# Verbos en -IR tipo finir
= finir: je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent
Igual: **choisir** (elegir), **réussir** (lograr), **grandir** (crecer), **réfléchir** (reflexionar).
# -IR cortos: partir, dormir, sortir
= partir: je pars, tu pars, il part, nous partons, vous partez, ils partent
# Verbos en -RE: attendre, vendre, répondre
= attendre: j'attends, tu attends, il attend, nous attendons, vous attendez, ils attendent
# Savoir y connaître
* **savoir** = saber un dato o saber hacer algo: **Je sais nager.**
* **connaître** = conocer personas o lugares: **Je connais Paris.**
! El -iss- de «finissons» es tu -eix- catalán: serv-eix-o, acab-eix… Y «savoir / connaître» funciona exactamente como «saber / conèixer».
`, `
choisir|elegir|triar, escollir
réfléchir|reflexionar|reflexionar
attendre|esperar|esperar
vendre|vender|vendre
perdre|perder|perdre
savoir|saber|saber
connaître|conocer|conèixer
nager|nadar|nedar
la chambre|la habitación|l'habitació
le jardin|el jardín|el jardí
le menu|el menú|el menú
répondre|responder|respondre
`, `
Je finis à six heures.|Termino a las seis.
Tu choisis le menu ?|¿Eliges el menú?
Nous attendons le bus.|Esperamos el autobús.
Je sais nager.|Sé nadar.
Tu connais Paris ?|¿Conoces París?
Ils vendent leur maison.|Venden su casa.
Il dort dans sa chambre.|Duerme en su habitación.
`);

L('a2-irregulares', 'A2', 'Faire, prendre, vouloir…', `
# Los 5 irregulares que más usarás
= faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font
= prendre: je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent
= vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent
= pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent
= devoir: je dois, tu dois, il doit, nous devons, vous devez, ils doivent
# Faire = hacer… y mucho más
> Je fais du sport. | Hago deporte.
> Il fait beau. | Hace buen tiempo.
> Je fais les courses. | Hago la compra.
# Verbo + infinitivo
> Je veux partir. | Quiero irme.
> Tu peux m'aider ? | ¿Puedes ayudarme?
> Nous devons travailler. | Tenemos que trabajar.
! «Prendre» es tu «prendre»: prendre el bus → **prendre le bus**, prendre un cafè → **prendre un café**. ¡Idéntico!
`, `
faire|hacer|fer
prendre|coger, tomar|prendre, agafar
vouloir|querer|voler
pouvoir|poder|poder
devoir|deber, tener que|haver de
les courses|la compra|la compra
le sport|el deporte|l'esport
le bus|el autobús|el bus
le train|el tren|el tren
les devoirs|los deberes|els deures
le ménage|la limpieza de casa|la neteja
partir|irse, marcharse|marxar
`, `
Je fais du sport le samedi.|Hago deporte los sábados.
Tu veux un café ?|¿Quieres un café?
Nous prenons le train à huit heures.|Cogemos el tren a las ocho.
Vous pouvez parler plus lentement ?|¿Puede hablar más despacio?
Je dois faire mes devoirs.|Tengo que hacer mis deberes.
Ils font les courses au marché.|Hacen la compra en el mercado.
Elle ne peut pas venir.|Ella no puede venir.
`);

L('a2-rutina', 'A2', 'La rutina diaria', `
# Verbos pronominales
Como «levantarse»: el pronombre va delante del verbo.
= se lever: je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent
> Je me réveille à sept heures. | Me despierto a las siete.
> Je ne me lève pas tôt. | No me levanto temprano.
# Ordenar el día
**d'abord** (primero) → **ensuite / puis** (luego) → **enfin** (por último).
> D'abord je me douche, ensuite je prends le petit-déjeuner. | Primero me ducho, luego desayuno.
# Los días de la semana
lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.
**le lundi** = los lunes (cada lunes). **lundi** = este lunes.
! Catalán «dilluns, dimarts, dimecres»: el francés pone el «di» al final: lun-di, mar-di, mercre-di.
`, `
se réveiller|despertarse|despertar-se
se lever|levantarse|llevar-se
se doucher|ducharse|dutxar-se
s'habiller|vestirse|vestir-se
se coucher|acostarse|anar a dormir
le matin|la mañana|el matí
le soir|la tarde-noche|el vespre
le petit-déjeuner|el desayuno|l'esmorzar
d'abord|primero|primer
ensuite|luego, después|després
tôt|temprano|d'hora
tard|tarde|tard
`, `
Je me lève à sept heures.|Me levanto a las siete.
D'abord je me douche.|Primero me ducho.
Ensuite je prends le petit-déjeuner.|Luego desayuno.
Tu te couches tard ?|¿Te acuestas tarde?
Nous nous habillons vite.|Nos vestimos rápido.
Le dimanche, je ne me lève pas tôt.|Los domingos no me levanto temprano.
`);

L('a2-cuerpo', 'A2', 'El cuerpo y la salud', `
# Avoir mal à…
> J'ai mal à la tête. | Me duele la cabeza.
> J'ai mal au ventre. | Me duele la barriga. (à + le = au)
> J'ai mal aux dents. | Me duelen las muelas.
# En el médico o la farmacia
> Je ne me sens pas bien. | No me encuentro bien.
> J'ai de la fièvre. | Tengo fiebre.
> Prenez ce médicament trois fois par jour. | Tome este medicamento tres veces al día.
# Il faut + infinitivo
**il faut** = hay que: **Il faut dormir.** **Il ne faut pas fumer.**
! «Il faut» es tu «cal»: «Cal dormir» → «Il faut dormir». Uso idéntico. Y «la gorge» suena a tu «gola».
`, `
la tête|la cabeza|el cap
le ventre|la barriga|la panxa
la main|la mano|la mà
le pied|el pie|el peu
le bras|el brazo|el braç
la jambe|la pierna|la cama
les dents|los dientes|les dents
le dos|la espalda|l'esquena
la gorge|la garganta|la gola
la fièvre|la fiebre|la febre
le médicament|el medicamento|el medicament
la pharmacie|la farmacia|la farmàcia
`, `
J'ai mal à la tête.|Me duele la cabeza.
Elle a mal au dos.|Le duele la espalda.
Je ne me sens pas bien.|No me encuentro bien.
Il faut aller chez le médecin.|Hay que ir al médico.
Tu as de la fièvre ?|¿Tienes fiebre?
Où est la pharmacie la plus proche ?|¿Dónde está la farmacia más cercana?
`);

L('a2-futuro-proximo', 'A2', 'Planes y el tiempo', `
# Futuro próximo: aller + infinitivo
> Je vais voyager. | Voy a viajar.
> Il va pleuvoir. | Va a llover.
> Nous n'allons pas sortir. | No vamos a salir.
La negación rodea a **aller**.
# El tiempo (la météo)
> Il fait beau. Il fait mauvais. | Hace bueno. Hace malo.
> Il fait chaud. Il fait froid. | Hace calor. Hace frío.
> Il pleut. Il neige. | Llueve. Nieva.
> Il y a du vent. Il y a du soleil. | Hace viento. Hace sol.
# Marcadores de futuro
**ce soir** (esta noche), **demain** (mañana), **ce week-end**, **la semaine prochaine** (la semana que viene), **l'année prochaine** (el año que viene).
! Recuerda: «Je vais partir» = «me'n vaig a anar» → futuro, NO «vaig marxar». Para tu pasado perifràstic el francés usa el passé composé (siguiente lección).
`, `
la météo|el tiempo (meteorológico)|el temps (meteo)
le soleil|el sol|el sol
la pluie|la lluvia|la pluja
il pleut|llueve|plou
la neige|la nieve|la neu
le vent|el viento|el vent
le nuage|la nube|el núvol
ce soir|esta noche|aquest vespre
la semaine prochaine|la semana que viene|la setmana que ve
voyager|viajar|viatjar
sortir|salir|sortir
le week-end|el fin de semana|el cap de setmana
`, `
Il va pleuvoir demain.|Mañana va a llover.
Il fait très beau aujourd'hui.|Hoy hace muy buen tiempo.
Je vais voyager la semaine prochaine.|Voy a viajar la semana que viene.
Nous n'allons pas sortir ce soir.|No vamos a salir esta noche.
Il y a beaucoup de vent.|Hace mucho viento.
Qu'est-ce que tu vas faire ce week-end ?|¿Qué vas a hacer este fin de semana?
`);

L('a2-pc-avoir', 'A2', 'Passé composé (avoir)', `
# El pasado más usado
**passé composé** = avoir en presente + participio. Equivale a «he comido» y también a «comí».
> J'ai mangé. | He comido. / Comí.
> Hier, nous avons regardé un film. | Ayer vimos una película.
# Los participios
* -er → **-é**: parler → parlé, manger → mangé
* -ir → **-i**: finir → fini, dormir → dormi
* irregulares: faire → **fait**, prendre → **pris**, voir → **vu**, boire → **bu**, avoir → **eu**, être → **été**, dire → **dit**, écrire → **écrit**, lire → **lu**
# La negación
Rodea al auxiliar: **Je n'ai pas mangé.** (No he comido.)
! ¡Aquí está tu «vaig menjar»! «Ahir vaig menjar paella» → «Hier, j'ai mangé une paella». En la conversación, el passé composé es tu passat perifràstic.
`, `
hier|ayer|ahir
déjà|ya|ja
la semaine dernière|la semana pasada|la setmana passada
acheter|comprar|comprar
finir|terminar|acabar
dormir|dormir|dormir
voir|ver|veure
lire|leer|llegir
écrire|escribir|escriure
oublier|olvidar|oblidar
le film|la película|la pel·lícula
la lettre|la carta|la carta
`, `
Hier, j'ai mangé une paella.|Ayer comí una paella.
Tu as vu le film ?|¿Has visto la película?
Nous avons acheté une voiture.|Hemos comprado un coche.
Elle a déjà fini ses devoirs.|Ella ya ha terminado sus deberes.
Je n'ai pas bien dormi.|No he dormido bien.
Ils ont pris le train la semaine dernière.|Cogieron el tren la semana pasada.
J'ai oublié mes clés !|¡He olvidado mis llaves!
`);

L('a2-pc-etre', 'A2', 'Passé composé (être)', `
# Verbos de movimiento con être
Unos 15 verbos usan **être**: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir, revenir. Y **todos** los pronominales.
Imagina una casa: naces, entras, subes, bajas, te caes, sales, te vas… y mueres.
# Concordancia
Con être, el participio concuerda con el sujeto como un adjetivo:
> Il est allé. Elle est allée. | Él fue. Ella fue.
> Nous sommes arrivés. Elles sont parties. | Llegamos. Ellas se fueron.
> Je me suis levée tôt. | Me levanté temprano (lo dice una mujer).
! Lo nuevo para ti: con estos verbos, «he anat» se dice «soy ido»: **je suis allé**. El italiano y el catalán antiguo («som arribats») hacían lo mismo.
`, `
arriver|llegar|arribar
naître|nacer|néixer
mourir|morir|morir
rester|quedarse|quedar-se
tomber|caer(se)|caure
monter|subir|pujar
descendre|bajar|baixar
entrer|entrar|entrar
retourner|volver|tornar
devenir|convertirse en|esdevenir
l'année dernière|el año pasado|l'any passat
né|nacido|nascut
`, `
Je suis né à Barcelone.|Nací en Barcelona.
Elle est arrivée hier.|Ella llegó ayer.
Nous sommes allés à la plage.|Fuimos a la playa.
Ils sont restés à la maison.|Se quedaron en casa.
Marie est tombée dans la rue.|Marie se cayó en la calle.
Tu es sorti samedi soir ?|¿Saliste el sábado por la noche?
Je me suis couché très tard.|Me acosté muy tarde.
`);

L('a2-viajes', 'A2', 'De viaje: el imperativo', `
# El imperativo
Tres formas, sin sujeto: (tu) **Parle !** (nous) **Parlons !** (vous) **Parlez !**
Los verbos en -er pierden la -s con tu: tu manges → **Mange !**
Irregulares: **Sois** sage ! (¡Sé bueno!) **Aie** confiance. (Ten confianza.) **Va** ! (¡Ve!)
# Pedir y dar direcciones
> Pour aller à la gare, s'il vous plaît ? | ¿Para ir a la estación, por favor?
> Allez tout droit, puis tournez à gauche. | Siga recto y luego gire a la izquierda.
> C'est à droite, à côté de la banque. | Está a la derecha, al lado del banco.
# Pronombres con el imperativo
Afirmativo: detrás, con guion: **Aide-moi !** **Regarde-le !**
Negativo: delante: **Ne me regarde pas !**
! «Tout droit» = «tot recte». «À gauche» (esquerra), «à droite» (dreta). «Aide-moi» = «ajuda'm».
`, `
tout droit|todo recto|tot recte
à gauche|a la izquierda|a l'esquerra
à droite|a la derecha|a la dreta
tourner|girar|girar
à côté de|al lado de|al costat de
en face de|enfrente de|davant de
loin|lejos|lluny
près|cerca|a prop
le billet|el billete|el bitllet
l'hôtel|el hotel|l'hotel
le plan|el plano|el plànol
la banque|el banco|el banc
`, `
Pour aller à la gare, s'il vous plaît ?|¿Para ir a la estación, por favor?
Allez tout droit, puis tournez à gauche.|Siga recto y luego gire a la izquierda.
L'hôtel est en face de la banque.|El hotel está enfrente del banco.
C'est loin d'ici ?|¿Está lejos de aquí?
Aide-moi, s'il te plaît !|¡Ayúdame, por favor!
Ne tourne pas à droite !|¡No gires a la derecha!
`);

L('a2-comparar', 'A2', 'Comparar y describir', `
# Comparar
* **plus** … que (más … que)
* **moins** … que (menos … que)
* **aussi** … que (tan … como)
> Paris est plus grand que Lyon. | París es más grande que Lyon.
> Le train est moins cher que l'avion. | El tren es más barato que el avión.
# El superlativo
**le / la / les plus** + adjetivo:
> C'est la plus belle ville du monde. | Es la ciudad más bonita del mundo.
# Bon → meilleur, bien → mieux
* **bon** (adjetivo) → **meilleur**: Ce vin est meilleur.
* **bien** (adverbio) → **mieux**: Il chante mieux que moi.
# Adjetivos que van delante
Casi todos van detrás (une voiture rouge), pero estos van delante: belleza (beau, joli), edad (jeune, vieux), bondad (bon, mauvais) y tamaño (grand, petit).
! «Més … que» = «plus … que». «Millor» = «meilleur».
`, `
cher|caro|car
rapide|rápido|ràpid
beau, belle|bonito, guapo|bonic, maco
vieux, vieille|viejo|vell
jeune|joven|jove
facile|fácil|fàcil
difficile|difícil|difícil
intéressant|interesante|interessant
bon, bonne|bueno|bo
mauvais|malo|dolent
meilleur|mejor|millor
l'avion|el avión|l'avió
`, `
Le train est plus rapide que le bus.|El tren es más rápido que el bus.
Ma sœur est plus jeune que moi.|Mi hermana es más joven que yo.
C'est le meilleur restaurant de la ville.|Es el mejor restaurante de la ciudad.
Il parle mieux que moi.|Habla mejor que yo.
C'est une belle maison.|Es una casa bonita.
Lyon est aussi belle que Paris.|Lyon es tan bonita como París.
`);

L('a2-pronombres', 'A2', 'Pronombres: le, lui, leur', `
# Objeto directo: le, la, les
Sustituyen a la cosa o persona (lo, la, los, las):
> Je regarde le film. Je le regarde. | Miro la película. La miro.
> Tu aimes Marie ? Oui, je l'aime. | ¿Quieres a Marie? Sí, la quiero.
# Objeto indirecto: lui, leur
Para «a alguien» (le, les):
> Je parle à Paul. Je lui parle. | Hablo con Paul. Le hablo.
> Je téléphone à mes parents. Je leur téléphone. | Llamo a mis padres. Les llamo.
# Posición
El pronombre va DELANTE del verbo conjugado (o del infinitivo):
> Je ne le vois pas. | No lo veo.
> Je vais lui donner le livre. | Voy a darle el libro.
**me, te, nous, vous** sirven para directo e indirecto: Tu **me** donnes ? Il **nous** aide.
! Como tus «el, la, els, li, els»: «li dono» = «je lui donne». Ojo: «leur» pronombre nunca lleva -s.
`, `
donner|dar|donar
dire|decir|dir
téléphoner|llamar por teléfono|trucar
aider|ayudar|ajudar
inviter|invitar|convidar
envoyer|enviar|enviar
montrer|mostrar, enseñar|mostrar, ensenyar
prêter|prestar|deixar
le message|el mensaje|el missatge
le cadeau|el regalo|el regal
la réponse|la respuesta|la resposta
l'anniversaire|el cumpleaños|l'aniversari
`, `
Je le connais bien.|Lo conozco bien.
Tu peux m'aider ?|¿Puedes ayudarme?
Je lui donne un cadeau.|Le doy un regalo.
Nous leur téléphonons le dimanche.|Les llamamos los domingos.
Elle ne la regarde pas.|Ella no la mira.
Je vais vous envoyer un message.|Os voy a enviar un mensaje.
Il m'a prêté son livre.|Me prestó su libro.
`);

L('a2-imparfait', 'A2', 'El imperfecto', `
# L'imparfait
Para describir y para hábitos del pasado (era, hacía, solía).
Raíz de **nous** en presente + -ais, -ais, -ait, -ions, -iez, -aient:
> nous parlons → je parlais | yo hablaba
= parler (imparfait): je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient
**être** es el único irregular: j'étais, tu étais, il était, nous étions…
# Usos
> Quand j'étais petit, j'habitais à la campagne. | Cuando era pequeño, vivía en el campo.
> Il faisait beau. | Hacía buen tiempo.
> Tous les étés, nous allions à la plage. | Todos los veranos íbamos a la playa.
! El imparfait es tu imperfet: «jo parlava» → «je parlais», «érem» → «nous étions». Mismo uso exactamente.
`, `
souvent|a menudo|sovint
toujours|siempre|sempre
autrefois|antes, antaño|abans, antigament
d'habitude|normalmente|normalment
l'été|el verano|l'estiu
l'hiver|el invierno|l'hivern
la campagne|el campo|el camp
grandir|crecer|créixer
se promener|pasear|passejar
raconter|contar|explicar
le village|el pueblo|el poble
l'histoire|la historia|la història
`, `
Quand j'étais petit, j'habitais à la campagne.|Cuando era pequeño, vivía en el campo.
Il faisait très chaud.|Hacía mucho calor.
Nous allions souvent à la plage.|Íbamos a menudo a la playa.
Ma grand-mère racontait des histoires.|Mi abuela contaba historias.
D'habitude, je me levais tôt.|Normalmente me levantaba temprano.
Le village était petit et tranquille.|El pueblo era pequeño y tranquilo.
`);

/* ======================= B1 ======================= */

L('b1-pasados', 'B1', 'Passé composé o imparfait', `
# La película y el decorado
* **imparfait** = el decorado, la situación de fondo: ¿cómo era?
* **passé composé** = la acción que ocurre: ¿qué pasó?
> Je dormais quand le téléphone a sonné. | Dormía cuando sonó el teléfono.
> Il pleuvait, alors nous sommes restés à la maison. | Llovía, así que nos quedamos en casa.
# Palabras pista
* imparfait: d'habitude, souvent, tous les jours, pendant que, autrefois
* passé composé: soudain, tout à coup, un jour, hier, une fois
! Exactamente como «dormia quan va sonar el telèfon». Tu instinto catalán funciona: imperfet → imparfait, perifràstic → passé composé.
`, `
soudain|de repente|de sobte
tout à coup|de golpe|de cop
pendant que|mientras|mentre
alors|entonces, así que|aleshores, llavors
un jour|un día|un dia
finalement|al final|finalment
se passer|pasar, ocurrir|passar
sonner|sonar; llamar (timbre)|sonar; trucar
rencontrer|encontrarse con, conocer|trobar, conèixer
se rendre compte|darse cuenta|adonar-se
frapper|golpear, llamar (puerta)|picar
quelqu'un|alguien|algú
`, `
Je dormais quand le téléphone a sonné.|Dormía cuando sonó el teléfono.
Il pleuvait, alors nous sommes restés à la maison.|Llovía, así que nos quedamos en casa.
Pendant que je cuisinais, il regardait la télé.|Mientras yo cocinaba, él miraba la tele.
Soudain, quelqu'un a frappé à la porte.|De repente, alguien llamó a la puerta.
J'ai rencontré Paul quand j'habitais à Lyon.|Conocí a Paul cuando vivía en Lyon.
Qu'est-ce qui s'est passé ?|¿Qué ha pasado?
`);

L('b1-y-en', 'B1', 'Y y en: tu superpoder', `
# EN sustituye a «de + algo»
> Tu veux du café ? Oui, j'en veux. | ¿Quieres café? Sí, quiero.
> J'ai trois frères. J'en ai trois. | Tengo tres hermanos. Tengo tres.
> Il parle de son travail. Il en parle. | Habla de su trabajo. Habla de ello.
# Y sustituye a «à + algo» o a un lugar
> Tu vas à Paris ? Oui, j'y vais. | ¿Vas a París? Sí, voy.
> Je pense à mon examen. J'y pense. | Pienso en mi examen. Pienso en ello.
# Expresiones fijas
* **Il y a** = hay
* **Allons-y !** = ¡Vamos!
* **Je m'en vais.** = Me voy.
* **J'en ai marre !** = ¡Estoy harto!
! ¡TU SUPERPODER! Son tus pronombres **en** y **hi**: «En vull» = «J'en veux»; «Hi vaig» = «J'y vais»; «Me'n vaig» = «Je m'en vais». A los castellanohablantes les cuesta muchísimo; tú ya lo dominas.
`, `
beaucoup|mucho|molt
assez|bastante, suficiente|prou
trop|demasiado|massa
plusieurs|varios|diversos
quelques|algunos|alguns
penser à|pensar en|pensar en
parler de|hablar de|parlar de
avoir besoin de|necesitar|necessitar
allons-y|¡vamos!|som-hi!
j'en ai marre|estoy harto|n'estic fart
s'en aller|irse|anar-se'n
le gâteau|el pastel|el pastís
`, `
Tu veux du gâteau ? Oui, j'en veux.|¿Quieres pastel? Sí, quiero.
Tu vas à Paris ? Oui, j'y vais demain.|¿Vas a París? Sí, voy mañana.
J'en ai besoin.|Lo necesito.
Il y pense tous les jours.|Piensa en ello todos los días.
Il n'y a pas assez de pain.|No hay suficiente pan.
J'en ai marre de ce travail !|¡Estoy harto de este trabajo!
Allons-y !|¡Vamos!
`);

L('b1-futuro', 'B1', 'El futuro simple', `
# Le futur simple
Infinitivo + -ai, -as, -a, -ons, -ez, -ont (¡las terminaciones de avoir!).
= parler (futur): je parlerai, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront
Los verbos en -re pierden la e: prendre → je **prendr**ai.
# Irregulares importantes
* être → je **ser**ai · avoir → j'**aur**ai · aller → j'**ir**ai · faire → je **fer**ai
* venir → je **viendr**ai · pouvoir → je **pourr**ai · vouloir → je **voudr**ai
* voir → je **verr**ai · savoir → je **saur**ai · devoir → je **devr**ai
# Uso
Planes lejanos, predicciones y promesas.
> Quand je serai grand, je serai médecin. | Cuando sea mayor, seré médico.
Tras **quand** con sentido futuro: futuro en francés (no subjuntivo como en español).
! Se forma como tu futur: parlar-é → parler-ai. «Seré» = «je serai», «faré» = «je ferai». Y «quan seré gran» es justo «quand je serai grand».
`, `
l'avenir|el futuro|el futur
bientôt|pronto|aviat
plus tard|más tarde|més tard
réussir|tener éxito, aprobar|reeixir, aprovar
espérer|esperar (desear)|esperar
le projet|el proyecto, el plan|el projecte
le médecin|el médico|el metge
l'examen|el examen|l'examen
promettre|prometer|prometre
couramment|con fluidez|amb fluïdesa
le métier|el oficio, la profesión|l'ofici
l'été prochain|el verano que viene|l'estiu que ve
`, `
Je parlerai français couramment.|Hablaré francés con fluidez.
Nous irons en France l'été prochain.|Iremos a Francia el verano que viene.
Quand je serai grand, je serai médecin.|Cuando sea mayor, seré médico.
Tu réussiras ton examen.|Aprobarás tu examen.
Il fera beau demain.|Mañana hará buen tiempo.
Je te promets que je viendrai.|Te prometo que vendré.
`);

L('b1-condicional', 'B1', 'El condicional', `
# Le conditionnel
Raíz del futuro + terminaciones del imparfait (-ais, -ais, -ait, -ions, -iez, -aient):
> je parlerais, je serais, j'aurais, je ferais, j'irais | hablaría, sería, tendría, haría, iría
# Cortesía
> Je voudrais réserver une table. | Quisiera reservar una mesa.
> Pourriez-vous m'aider ? | ¿Podría ayudarme?
> Tu devrais dormir plus. | Deberías dormir más.
# Hipótesis: si + imparfait → conditionnel
> Si j'avais de l'argent, je voyagerais. | Si tuviera dinero, viajaría.
**Nunca** condicional después de «si»: ~~si j'aurais~~ → **si j'avais**.
! El castellano usa subjuntivo («si tuviera») y el catalán también («si tingués»). En francés piensa en «si tenia»: imperfecto de indicativo → «si j'avais».
`, `
le rêve|el sueño (deseo)|el somni
gagner|ganar|guanyar
la loterie|la lotería|la loteria
le tour du monde|la vuelta al mundo|la volta al món
à ta place|en tu lugar|al teu lloc
il faudrait|haría falta|caldria
réserver|reservar|reservar
le conseil|el consejo|el consell
changer|cambiar|canviar
l'île|la isla|l'illa
la mer|el mar|el mar
génial|genial|genial
`, `
Je voudrais réserver une table pour deux.|Quisiera reservar una mesa para dos.
Pourriez-vous parler plus fort ?|¿Podría hablar más alto?
Si je gagnais à la loterie, je ferais le tour du monde.|Si ganara la lotería, daría la vuelta al mundo.
À ta place, je partirais.|Yo en tu lugar me iría.
Tu devrais lui téléphoner.|Deberías llamarle.
Ce serait génial !|¡Sería genial!
`);

L('b1-relativos', 'B1', 'Qui, que, où, dont', `
# Qui y que
* **qui** = sujeto del verbo que sigue: L'homme **qui** parle est mon père.
* **que** = objeto: Le livre **que** je lis est génial.
Truco: tras **que** viene otro sujeto (je, tu, Marie…). Tras **qui** viene directamente el verbo.
# Où: lugar y tiempo
> La ville où je suis né. | La ciudad donde nací.
> Le jour où je t'ai rencontré. | El día en que te conocí.
# Dont = de + qui / que
> Le livre dont je parle. | El libro del que hablo. (parler DE)
> La fille dont le père est médecin. | La chica cuyo padre es médico.
! «Dont» funciona como tu «de què / del qual»: «el llibre de què parlo» = «le livre dont je parle». Y «le jour où» es tu «el dia que».
`, `
dont|del que, cuyo|del qual, de què
le voisin|el vecino|el veí
le quartier|el barrio|el barri
l'endroit|el lugar|el lloc
la chanson|la canción|la cançó
la personne|la persona|la persona
le souvenir|el recuerdo|el record
l'appartement|el piso|el pis
la porte|la puerta|la porta
la fenêtre|la ventana|la finestra
l'immeuble|el edificio|l'edifici
voici|he aquí, este es|heus aquí
`, `
L'homme qui parle est mon voisin.|El hombre que habla es mi vecino.
Le livre que je lis est génial.|El libro que leo es genial.
C'est la ville où je suis né.|Es la ciudad donde nací.
Voici la chanson dont je t'ai parlé.|Esta es la canción de la que te hablé.
Le jour où je t'ai rencontré, il pleuvait.|El día que te conocí, llovía.
C'est un endroit que j'aime beaucoup.|Es un lugar que me gusta mucho.
`);

L('b1-trabajo', 'B1', 'El trabajo', `
# Hablar de tu trabajo
> Je travaille dans une entreprise. | Trabajo en una empresa.
> Je suis infirmier. Elle est ingénieure. | Soy enfermero. Ella es ingeniera.
Con las profesiones, ¡sin artículo!: **Je suis médecin.**
# Depuis, il y a, pendant
* **depuis** + presente = desde hace (y sigue): **J'habite ici depuis trois ans.**
* **il y a** + pasado = hace: **Je suis arrivé il y a deux jours.**
* **pendant** = durante: **J'ai travaillé pendant six mois.**
# Una entrevista de trabajo
> Pourquoi voulez-vous ce poste ? | ¿Por qué quiere este puesto?
> J'ai de l'expérience en marketing. | Tengo experiencia en marketing.
! «Fa tres anys que visc aquí» → «J'habite ici depuis trois ans»: con «depuis» va PRESENTE, nunca passé composé.
`, `
l'entreprise|la empresa|l'empresa
l'emploi|el empleo|la feina, l'ocupació
le poste|el puesto|el lloc de treball
le salaire|el sueldo|el sou
le chef|el jefe|el cap
le collègue|el compañero de trabajo|el company de feina
l'entretien|la entrevista|l'entrevista
le bureau|la oficina; el escritorio|l'oficina; l'escriptori
depuis|desde (hace)|des de, fa
pendant|durante|durant
embaucher|contratar|contractar
le chômage|el paro|l'atur
`, `
J'habite à Barcelone depuis trois ans.|Vivo en Barcelona desde hace tres años.
Je suis arrivé il y a deux jours.|Llegué hace dos días.
Mon chef est très sympa.|Mi jefe es muy simpático.
J'ai un entretien demain matin.|Tengo una entrevista mañana por la mañana.
Elle cherche un emploi depuis six mois.|Busca empleo desde hace seis meses.
L'entreprise va embaucher dix personnes.|La empresa va a contratar a diez personas.
`);

L('b1-subjuntivo', 'B1', 'El subjuntivo', `
# Le subjonctif présent
Raíz de **ils** en presente + -e, -es, -e, -ions, -iez, -ent.
> ils parlent → que je parle · ils finissent → que je finisse · ils prennent → que je prenne | que yo hable · termine · tome
Irregulares: être → que je **sois** · avoir → que j'**aie** · faire → que je **fasse** · aller → que j'**aille** · pouvoir → que je **puisse** · savoir → que je **sache** · vouloir → que je **veuille**.
# Cuándo se usa
Tras obligación, deseo, emoción o duda:
> Il faut que tu viennes. | Hace falta que vengas.
> Je veux que tu sois heureux. | Quiero que seas feliz.
> Je suis content que tu sois là. | Me alegro de que estés aquí.
# Conjunciones con subjuntivo
**pour que** (para que), **bien que** (aunque), **avant que** (antes de que), **à condition que** (siempre que).
¡Pero **j'espère que** va con indicativo!: **J'espère que tu viendras.**
! Muy parecido al castellano y al catalán. Diferencia clave: «Espero que vinguis» → «J'espère que tu viendras» (futuro, no subjuntivo).
`, `
il faut que|hace falta que|cal que
bien que|aunque|tot i que
pour que|para que|perquè
avant que|antes de que|abans que
douter|dudar|dubtar
souhaiter|desear|desitjar
regretter|lamentar; arrepentirse|lamentar; penedir-se
craindre|temer|témer
comprendre|entender|entendre
la vérité|la verdad|la veritat
lentement|despacio|a poc a poc
être sûr|estar seguro|estar segur
`, `
Il faut que tu viennes ce soir.|Hace falta que vengas esta noche.
Je veux que tu sois heureux.|Quiero que seas feliz.
Bien qu'il pleuve, nous sortons.|Aunque llueva, salimos.
Je parle lentement pour que tu comprennes.|Hablo despacio para que entiendas.
Je doute qu'il dise la vérité.|Dudo que diga la verdad.
J'espère que tu viendras.|Espero que vengas.
`);

L('b1-opinion', 'B1', 'Opinar y conectar ideas', `
# Dar tu opinión
> À mon avis, c'est une bonne idée. | En mi opinión, es una buena idea.
> Je pense que… Je trouve que… | Creo que… Me parece que…
> Je ne pense pas que ce soit vrai. | No creo que sea verdad.
Opinión en negativo → subjuntivo.
# Conectores para sonar natural
* Añadir: **de plus**, **en plus**, **d'ailleurs** (además, por cierto)
* Oponer: **mais**, **cependant**, **pourtant** (sin embargo), **par contre** (en cambio)
* Consecuencia: **donc**, **alors**, **c'est pourquoi**
* Causa: **parce que**, **car**, **puisque** (ya que)
* Resumir: **bref**, **en somme**
! «Donc» = tu «doncs» (per tant), «car» existe en catalán culto, «trobo que» = «je trouve que» y «en canvi» = «par contre».
`, `
à mon avis|en mi opinión|al meu parer
je trouve que|me parece que|trobo que
cependant|sin embargo|tanmateix
pourtant|sin embargo, aun así|però, tot i així
donc|así que, por tanto|doncs, per tant
par contre|en cambio|en canvi
d'ailleurs|además; por cierto|d'altra banda
de plus|además|a més
car|pues, ya que|car, perquè
puisque|ya que|ja que
bref|en resumen|en resum
le bruit|el ruido|el soroll
`, `
À mon avis, c'est une bonne idée.|En mi opinión, es una buena idea.
Je trouve que ce film est trop long.|Me parece que esta película es demasiado larga.
Il est riche, pourtant il n'est pas heureux.|Es rico; sin embargo, no es feliz.
J'aime la ville, par contre je déteste le bruit.|Me gusta la ciudad; en cambio, odio el ruido.
Je ne pense pas que ce soit vrai.|No creo que sea verdad.
Il pleut, donc je reste à la maison.|Llueve, así que me quedo en casa.
`);

/* ======================= B2 ======================= */

L('b2-pqp', 'B2', 'Pluscuamperfecto y futuro perfecto', `
# Plus-que-parfait (había hecho)
Imparfait de avoir / être + participio:
> J'avais déjà mangé. | Ya había comido.
> Quand je suis arrivé, le train était parti. | Cuando llegué, el tren se había ido.
# Futur antérieur (habré hecho)
Futuro de avoir / être + participio:
> J'aurai fini à cinq heures. | Habré terminado a las cinco.
> Quand tu auras lu ce livre, tu comprendras. | Cuando hayas leído este libro, entenderás.
El español usa subjuntivo («cuando hayas leído»); el francés, futur antérieur.
! «Havia menjat» = «j'avais mangé», «hauré acabat» = «j'aurai fini». Calcados. Lo único nuevo: tras «quand / dès que» con sentido futuro, futuro.
`, `
pas encore|todavía no|encara no
avant|antes|abans
après|después|després
dès que|en cuanto|tan aviat com
une fois que|una vez que|un cop que
à temps|a tiempo|a temps
rater|perder (tren); fallar|perdre; fallar
le retard|el retraso|el retard
prévenir|avisar|avisar
le rendez-vous|la cita|la cita
la réunion|la reunión|la reunió
recevoir|recibir|rebre
`, `
Quand je suis arrivé, le train était déjà parti.|Cuando llegué, el tren ya se había ido.
Elle avait oublié notre rendez-vous.|Había olvidado nuestra cita.
J'aurai fini avant midi.|Habré terminado antes del mediodía.
Dès que tu auras reçu le message, appelle-moi.|En cuanto hayas recibido el mensaje, llámame.
Nous n'avions pas encore mangé.|Todavía no habíamos comido.
Il a raté la réunion parce qu'il avait raté son train.|Se perdió la reunión porque había perdido su tren.
`);

L('b2-pasiva', 'B2', 'La pasiva y el «on»', `
# La voz pasiva
être + participio (concuerda) + **par**:
> La lettre est écrite par Marie. | La carta está escrita por Marie.
> Ce pont a été construit en 1900. | Este puente fue construido en 1900.
# El francés prefiere «on»
Donde el español usa «se» impersonal, el francés usa **on**:
> On parle français ici. | Aquí se habla francés.
> On m'a volé mon portable. | Me han robado el móvil.
> En France, on mange tôt. | En Francia se come temprano.
# Se faire + infinitivo
> Il s'est fait voler son vélo. | Le robaron la bici.
> Je me suis fait couper les cheveux. | Me he cortado el pelo (en la peluquería).
! Tu «es» impersonal («aquí es parla francès») → «ici on parle français». ¡Y ojo! «voler» significa volar y también robar.
`, `
construire|construir|construir
voler|robar; volar|robar; volar
le portable|el móvil|el mòbil
le vélo|la bici|la bici
les cheveux|el pelo|els cabells
le pont|el puente|el pont
la loi|la ley|la llei
le siècle|el siglo|el segle
détruire|destruir|destruir
découvrir|descubrir|descobrir
peindre|pintar|pintar
le tableau|el cuadro|el quadre
`, `
On parle français ici.|Aquí se habla francés.
Ce tableau a été peint par Picasso.|Este cuadro fue pintado por Picasso.
On m'a volé mon portable.|Me han robado el móvil.
La maison sera vendue l'année prochaine.|La casa se venderá el año que viene.
Il s'est fait couper les cheveux.|Se ha cortado el pelo.
Le pont a été détruit pendant la guerre.|El puente fue destruido durante la guerra.
`);

L('b2-indirecto', 'B2', 'El estilo indirecto', `
# Contar lo que dijo alguien
> Il dit : « Je suis fatigué. » Il dit qu'il est fatigué. | Dice: «Estoy cansado». Dice que está cansado.
Si el verbo que introduce está en pasado, los tiempos retroceden:
* presente → **imparfait**: Il a dit qu'il était fatigué.
* passé composé → **plus-que-parfait**: Elle a dit qu'elle avait fini.
* futuro → **conditionnel**: Il a dit qu'il viendrait.
# Preguntas indirectas
* Pregunta de sí o no → **si**: Il me demande **si** je viens.
* qu'est-ce que → **ce que**: Dis-moi **ce que** tu veux.
* qu'est-ce qui → **ce qui**: Je ne sais pas **ce qui** s'est passé.
! Igual que «va dir que vindria» = «il a dit qu'il viendrait». Lo que cuesta es «ce que / ce qui» = tu «el que».
`, `
demander|preguntar; pedir|preguntar; demanar
expliquer|explicar|explicar
annoncer|anunciar|anunciar
avouer|confesar|confessar
mentir|mentir|mentir
répéter|repetir|repetir
ce que|lo que (objeto)|el que
ce qui|lo que (sujeto)|el que
la nouvelle|la noticia|la notícia
se plaindre|quejarse|queixar-se
le mensonge|la mentira|la mentida
avoir raison|tener razón|tenir raó
`, `
Il m'a dit qu'il était fatigué.|Me dijo que estaba cansado.
Elle a annoncé qu'elle partirait demain.|Anunció que se iría mañana.
Je me demande si tu as raison.|Me pregunto si tienes razón.
Dis-moi ce que tu veux.|Dime lo que quieres.
Je ne sais pas ce qui s'est passé.|No sé lo que ha pasado.
Il a avoué qu'il avait menti.|Confesó que había mentido.
`);

L('b2-gerundio', 'B2', 'El gerundio: en + -ant', `
# En + -ant
Raíz de nous + **-ant**: nous chantons → chant**ant**. Con **en** significa «mientras / al / haciendo»:
> Je chante en cuisinant. | Canto mientras cocino.
> En arrivant, j'ai vu Paul. | Al llegar, vi a Paul.
Irregulares: être → **étant**, avoir → **ayant**, savoir → **sachant**.
# Modo y manera
> Il a appris le français en regardant des films. | Aprendió francés viendo películas.
> C'est en forgeant qu'on devient forgeron. | La práctica hace al maestro.
# «Estoy comiendo» NO lleva -ant
Se dice **Je mange** o **Je suis en train de manger** (estoy en proceso de comer). Nunca «je suis mangeant».
! «Estic menjant» → «je suis en train de manger». Y «tot caminant» = «en marchant».
`, `
en train de|estar haciendo algo|estar fent
cuisiner|cocinar|cuinar
apprendre|aprender|aprendre
marcher|caminar; funcionar|caminar; funcionar
le chemin|el camino|el camí
traverser|cruzar|travessar
sourire|sonreír|somriure
conduire|conducir|conduir
la route|la carretera|la carretera
se tromper|equivocarse|equivocar-se
s'entraîner|entrenar(se), practicar|entrenar-se
le forgeron|el herrero|el ferrer
`, `
Je chante en cuisinant.|Canto mientras cocino.
Il a appris le français en regardant des films.|Aprendió francés viendo películas.
En arrivant à la gare, j'ai vu Paul.|Al llegar a la estación, vi a Paul.
Je suis en train de travailler.|Estoy trabajando.
Ne téléphone pas en conduisant !|¡No llames mientras conduces!
C'est en forgeant qu'on devient forgeron.|La práctica hace al maestro.
`);

L('b2-demostrativos', 'B2', 'Celui, le mien, lequel', `
# Ce, cet, cette, ces
> ce livre, cet homme, cette femme, ces enfants | este libro, este hombre, esta mujer, estos niños
Para precisar: ce livre-**ci** (este), ce livre-**là** (ese, aquel).
# Celui, celle, ceux, celles
> Quelle robe ? Celle-ci. | ¿Qué vestido? Este.
> Mon vélo et celui de Paul. | Mi bici y la de Paul.
> Celui qui parle est mon frère. | El que habla es mi hermano.
# Le mien, la tienne… (el mío)
le mien / la mienne · le tien / la tienne · le sien / la sienne · le nôtre · le vôtre · le leur
> Ce n'est pas ton stylo, c'est le mien. | No es tu boli, es el mío.
# Lequel, laquelle (¿cuál?)
> Lequel préfères-tu ? | ¿Cuál prefieres?
! «Aquest / aquell» → «celui-ci / celui-là». «El meu» → «le mien». «Quin?» → «lequel ?».
`, `
celui-ci|este (pronombre)|aquest
celui-là|ese, aquel (pronombre)|aquell
le mien|el mío|el meu
le tien|el tuyo|el teu
le sien|el suyo|el seu
lequel|cuál|quin
préférer|preferir|preferir
la robe|el vestido|el vestit
le stylo|el bolígrafo|el bolígraf
le sac|el bolso, la bolsa|la bossa
la chaussure|el zapato|la sabata
la valise|la maleta|la maleta
`, `
Ce n'est pas ton sac, c'est le mien.|No es tu bolso, es el mío.
Je préfère celle-ci.|Prefiero esta.
Celui qui parle est mon frère.|El que habla es mi hermano.
Lequel tu veux ?|¿Cuál quieres?
Ma valise est plus grande que la tienne.|Mi maleta es más grande que la tuya.
Ces chaussures sont celles de Marie.|Estos zapatos son los de Marie.
`);

L('b2-sociedad', 'B2', 'Debatir sobre la sociedad', `
# Argumentar
> Il est essentiel de protéger l'environnement. | Es esencial proteger el medio ambiente.
> Il faudrait que le gouvernement agisse. | Haría falta que el gobierno actuara.
# Estructuras de debate
* **D'une part… d'autre part…** (Por un lado… por otro…)
* **Il est vrai que… mais…** (Es cierto que… pero…)
* **En ce qui concerne…** (En lo que respecta a…)
* **Il s'agit de…** (Se trata de…)
* **Non seulement… mais aussi…** (No solo… sino también…)
! «D'una banda… de l'altra» = «D'une part… d'autre part». «Es tracta de» = «il s'agit de».
`, `
l'environnement|el medio ambiente|el medi ambient
le réchauffement climatique|el calentamiento global|l'escalfament global
la pollution|la contaminación|la contaminació
les déchets|los residuos|els residus
recycler|reciclar|reciclar
le gouvernement|el gobierno|el govern
la société|la sociedad|la societat
agir|actuar|actuar
il s'agit de|se trata de|es tracta de
d'une part|por un lado|d'una banda
le débat|el debate|el debat
l'énergie|la energía|l'energia
`, `
Il est essentiel de protéger l'environnement.|Es esencial proteger el medio ambiente.
Il s'agit d'un problème grave.|Se trata de un problema grave.
Nous devons recycler nos déchets.|Debemos reciclar nuestros residuos.
Il faudrait que le gouvernement agisse.|Haría falta que el gobierno actuara.
Il est vrai que c'est cher, mais c'est nécessaire.|Es cierto que es caro, pero es necesario.
Ce projet est non seulement utile, mais aussi écologique.|Este proyecto no solo es útil, sino también ecológico.
`);

L('b2-expresiones', 'B2', 'Expresiones de nativo', `
# Hablar como un francés
Las expresiones hacen que suenes nativo. Muchas tienen equivalente, pero con otras imágenes:
> avoir le cafard | estar de bajón (tener la cucaracha)
> poser un lapin | dar plantón (poner un conejo)
> coûter les yeux de la tête | costar un ojo de la cara
> avoir la flemme | tener pereza
> il pleut des cordes | llueve a cántaros (llueven cuerdas)
> être dans la lune | estar en las nubes (en la luna)
# Más imágenes
> mettre les pieds dans le plat | meter la pata (meter los pies en el plato)
> casser les pieds | dar la lata (romper los pies)
> tomber dans les pommes | desmayarse (caer en las manzanas)
! «Ploure a bots i barrals» = «il pleut des cordes»; «fer mandra» = «avoir la flemme»; «ficar la pota» = «mettre les pieds dans le plat».
`, `
avoir le cafard|estar de bajón|estar de baixa
poser un lapin|dar plantón|deixar plantat
avoir la flemme|tener pereza|fer mandra
coûter les yeux de la tête|costar un ojo de la cara|costar un ull de la cara
il pleut des cordes|llueve a cántaros|plou a bots i barrals
être dans la lune|estar en las nubes|estar als núvols
ça ne me dit rien|no me apetece|no em ve de gust
tomber dans les pommes|desmayarse|desmaiar-se
casser les pieds|dar la lata|donar la llauna
mettre les pieds dans le plat|meter la pata|ficar la pota
avoir du pain sur la planche|tener mucho trabajo|tenir molta feina
avoir un coup de foudre|enamorarse a primera vista|enamorar-se a primera vista
`, `
Il m'a posé un lapin hier soir.|Ayer por la noche me dio plantón.
Ce sac coûte les yeux de la tête.|Este bolso cuesta un ojo de la cara.
J'ai la flemme de faire le ménage.|Me da pereza limpiar la casa.
Il pleut des cordes, on reste ici.|Llueve a cántaros, nos quedamos aquí.
Tu es encore dans la lune !|¡Otra vez estás en las nubes!
Arrête, tu me casses les pieds !|¡Para, me estás dando la lata!
`);

/* ======================= C1 ======================= */

L('c1-irreal', 'C1', 'Lo que habría pasado', `
# Hipótesis irreal del pasado
**si + plus-que-parfait → conditionnel passé** (avoir / être en condicional + participio):
> Si j'avais su, je ne serais pas venu. | Si lo hubiera sabido, no habría venido.
> Si tu m'avais appelé, je t'aurais aidé. | Si me hubieras llamado, te habría ayudado.
# Reproche y arrepentimiento
> J'aurais dû étudier plus. | Debería haber estudiado más.
> Tu aurais pu me prévenir ! | ¡Podrías haberme avisado!
# Información no confirmada (prensa)
> Le ministre aurait démissionné. | El ministro habría dimitido (según fuentes).
# Manquer: echar de menos al revés
> Tu me manques. | Te echo de menos. (literalmente: tú me faltas)
! «Si ho hagués sabut, no hauria vingut» → «Si j'avais su, je ne serais pas venu». Y «em manques» es exactamente «tu me manques».
`, `
j'aurais dû|debería haber|hauria d'haver
j'aurais pu|podría haber|hauria pogut
si j'avais su|si lo hubiera sabido|si ho hagués sabut
démissionner|dimitir|dimitir
la chance|la suerte; la oportunidad|la sort; l'oportunitat
manquer|faltar; echar de menos|faltar; trobar a faltar
le regret|el arrepentimiento|el penediment
l'occasion|la ocasión|l'ocasió
selon|según|segons
la presse|la prensa|la premsa
éviter|evitar|evitar
l'offre|la oferta|l'oferta
`, `
Si j'avais su, je ne serais pas venu.|Si lo hubiera sabido, no habría venido.
Tu aurais pu me prévenir !|¡Podrías haberme avisado!
J'aurais dû accepter cette offre.|Debería haber aceptado esa oferta.
Si nous étions partis plus tôt, nous n'aurions pas raté le train.|Si hubiéramos salido antes, no habríamos perdido el tren.
Selon la presse, le ministre aurait démissionné.|Según la prensa, el ministro habría dimitido.
Tu me manques beaucoup.|Te echo mucho de menos.
`);

L('c1-formal', 'C1', 'Registro formal', `
# Subjuntivo pasado
que + subjuntivo de avoir / être + participio:
> Je suis ravi que vous soyez venus. | Estoy encantado de que hayáis venido.
> Bien qu'il ait beaucoup travaillé, il a échoué. | Aunque trabajó mucho, suspendió.
# El «ne» expletivo
Un «ne» que NO niega, propio del registro culto:
> Je crains qu'il ne soit trop tard. | Temo que sea demasiado tarde.
> Partons avant qu'il ne pleuve. | Vámonos antes de que llueva.
# Tres registros
* Familiar: **T'as vu ?**
* Estándar: **Tu as vu ?**
* Formal: **As-tu vu ?**
> Veuillez agréer mes salutations distinguées. | Reciba un cordial saludo. (cierre de carta)
! El francés escrito es mucho más formal que el oral. Reconoce el registro alto, pero no lo uses con amigos: sonarías a ministro.
`, `
échouer|fracasar; suspender|fracassar; suspendre
quoique|aunque|encara que
afin que|a fin de que|a fi que
à moins que|a menos que|tret que
sans que|sin que|sense que
ravi|encantado|encantat
la demande|la solicitud|la sol·licitud
veuillez|tenga a bien|tingui la bondat de
ci-joint|adjunto|adjunt
cordialement|un saludo cordial|cordialment
remercier|agradecer|agrair
s'excuser|disculparse|excusar-se
`, `
Je suis ravi que vous soyez venus.|Estoy encantado de que hayáis venido.
Bien qu'il ait beaucoup travaillé, il a échoué.|Aunque trabajó mucho, suspendió.
Je crains qu'il ne soit trop tard.|Temo que sea demasiado tarde.
Veuillez trouver ci-joint mon CV.|Le adjunto mi currículum.
Je vous remercie de votre réponse.|Le agradezco su respuesta.
Partons avant qu'il ne pleuve.|Vámonos antes de que llueva.
`);

L('c1-passe-simple', 'C1', 'Passé simple: leer novelas', `
# El tiempo de los libros
El **passé simple** equivale a «habló, dijo», pero solo se usa en literatura, cuentos e historia. Necesitas reconocerlo para leer novelas; no para hablar.
* -er → **-a**: il parla, il mangea, ils parlèrent
* -ir / -re → **-it**: il finit, il prit, il dit
* otros → **-ut**: il fut (être), il eut (avoir), il put, il voulut, il vécut
* venir → il **vint** · faire → il **fit** · voir → il **vit**
> Il était une fois une princesse qui vivait dans un château. | Érase una vez una princesa que vivía en un castillo.
> Le roi entra et dit : « Bonjour. » | El rey entró y dijo: «Buenos días».
! Tu catalán literario también lo tiene: «parlà, digué, fou». El passé simple es exactamente eso: «fou» ≈ «il fut», «digué» ≈ «il dit».
`, `
il était une fois|érase una vez|hi havia una vegada
le roi|el rey|el rei
la reine|la reina|la reina
le château|el castillo|el castell
il fut|fue|fou
il eut|tuvo|tingué
il fit|hizo|feu
il vint|vino|vingué
il prit|tomó|prengué
ils vécurent|vivieron|visqueren
la forêt|el bosque|el bosc
le loup|el lobo|el llop
`, `
Il était une fois un roi très riche.|Érase una vez un rey muy rico.
Le prince entra dans le château.|El príncipe entró en el castillo.
Elle prit la lettre et la lut.|Ella cogió la carta y la leyó.
Ils se marièrent et vécurent heureux.|Se casaron y vivieron felices.
La guerre fut longue et terrible.|La guerra fue larga y terrible.
Soudain, un loup sortit de la forêt.|De repente, un lobo salió del bosque.
`);

L('c1-familiar', 'C1', 'El francés de la calle', `
# Lo que oirás en series y en París
* El **ne** desaparece: Je sais pas. C'est pas grave.
* **on** sustituye a nous: On y va ?
* **ça** en vez de cela: Ça marche ! (¡Vale!)
* Palabras recortadas: le resto, le ciné, l'appart, la fac, d'acc
# Vocabulario familiar
> un mec, une meuf | un tío, una tía
> le boulot | el curro
> la bouffe | la comida (coloquial)
> c'est nul, c'est ouf | es malísimo, es una locura
> kiffer | molar, encantar
# El verlan: hablar al revés
Se invierten las sílabas: **fou → ouf**, **femme → meuf**, **louche → chelou** (raro), **lourd → relou** (pesado).
! Como «flipar» o «guai» en catalán coloquial: úsalo con amigos, nunca en un examen ni en el trabajo.
`, `
le mec|el tío, el chico|el paio, el tio
la meuf|la tía, la chica|la tia, la noia
le boulot|el curro|la feina, el curro
la bouffe|la comida (coloquial)|el teca
c'est ouf|es una locura|és una bogeria
c'est nul|es malísimo|és fatal
kiffer|molar, encantar|flipar, molar
chelou|raro|estrany
relou|pesado|pesat
ça marche|vale, de acuerdo|d'acord, som-hi
le pote|el colega|el col·lega
bosser|currar|currar
`, `
Je sais pas, c'est chelou.|No sé, es raro.
J'ai trop de boulot cette semaine.|Tengo demasiado curro esta semana.
Ce mec est vraiment relou.|Este tío es muy pesado.
Je kiffe cette chanson, c'est ouf !|¡Me encanta esta canción, es una locura!
On va au resto avec les potes ?|¿Vamos al restaurante con los colegas?
Ça marche, à plus !|¡Vale, hasta luego!
`);

L('c1-falsos-amigos', 'C1', 'Falsos amigos', `
# Trampas para hispanohablantes
* **la carte** = mapa, tarjeta, menú (carta = **la lettre**)
* **constipé** = estreñido (resfriado = **enrhumé**)
* **embarrassé** = avergonzado (embarazada = **enceinte**)
* **sale** = sucio
* **rester** = quedarse (restar = **soustraire**)
* **attendre** = esperar (atender = **s'occuper de**)
* **entendre** = oír (entender = **comprendre**)
# Trampas para catalanes
* **marcher** = caminar o funcionar, no «marxar» (= **partir**)
* **quitter** = dejar, irse de un lugar, no «quitar» (= **enlever**)
* **jeter** = tirar a la basura (llençar), no «gitar» (vomitar)
* **la tante** = tía
* **la cama** catalana (pierna) = **la jambe**
! Repasa esta lección a menudo: es la que más errores te ahorrará.
`, `
la carte|el mapa; la tarjeta; el menú|el mapa; la targeta
enrhumé|resfriado|refredat
constipé|estreñido|restret
enceinte|embarazada|embarassada
embarrassé|avergonzado|avergonyit
sale|sucio|brut
entendre|oír|sentir
quitter|dejar, irse de|deixar, marxar de
jeter|tirar (a la basura)|llençar
enlever|quitar|treure
s'occuper de|ocuparse de, atender|ocupar-se de
soustraire|restar|restar
`, `
Je suis enrhumé, j'ai mal à la tête.|Estoy resfriado, me duele la cabeza.
Ma sœur est enceinte de six mois.|Mi hermana está embarazada de seis meses.
Je t'attends devant la gare.|Te espero delante de la estación.
Je n'entends rien, parle plus fort.|No oigo nada, habla más alto.
Il a quitté son travail.|Ha dejado su trabajo.
Mon téléphone ne marche pas.|Mi teléfono no funciona.
`);
