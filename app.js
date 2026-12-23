const WORD_PAIRS = [
  { category: 'Nature', white: 'Désert', black: 'Savane', note: 'Deux grands paysages chauds, mais l’un est presque sans eau.' },
  { category: 'Nature', white: 'Lac', black: 'Étang', note: 'Même eau calme, pas tout à fait la même échelle.' },
  { category: 'Nature', white: 'Rivière', black: 'Fleuve', note: 'Ils coulent tous les deux, mais ne finissent pas au même endroit.' },
  { category: 'Nature', white: 'Volcan', black: 'Montagne', note: 'Un sommet, sauf que l’un peut se réveiller.' },
  { category: 'Nature', white: 'Forêt', black: 'Jungle', note: 'Des arbres partout, mais pas le même climat.' },
  { category: 'Cuisine', white: 'Glace', black: 'Sorbet', note: 'Frais, sucré, servi en boule : la recette change tout.' },
  { category: 'Cuisine', white: 'Café', black: 'Thé', note: 'Deux boissons chaudes pour démarrer la journée.' },
  { category: 'Cuisine', white: 'Crêpe', black: 'Gaufre', note: 'Une pâte dorée, souvent garnie, jamais tout à fait la même forme.' },
  { category: 'Cuisine', white: 'Miel', black: 'Confiture', note: 'On en tartine le matin, mais un seul vient des abeilles.' },
  { category: 'Cuisine', white: 'Pain', black: 'Brioche', note: 'La mie rapproche ces deux-là, le beurre les sépare.' },
  { category: 'Objets', white: 'Vélo', black: 'Trottinette', note: 'Deux roues et de l’équilibre, mais pas la même façon d’avancer.' },
  { category: 'Objets', white: 'Guitare', black: 'Ukulélé', note: 'Des cordes à pincer, avec quelques cordes de différence.' },
  { category: 'Objets', white: 'Canapé', black: 'Fauteuil', note: 'Une place ou plusieurs pour s’affaler après une longue journée.' },
  { category: 'Objets', white: 'Stylo', black: 'Crayon', note: 'L’un s’efface, l’autre assume ses erreurs.' },
  { category: 'Objets', white: 'Valise', black: 'Sac à dos', note: 'Ils partent en voyage, mais ne se portent pas pareil.' },
  { category: 'Animaux', white: 'Crocodile', black: 'Alligator', note: 'Un sourire plein de dents et un museau qui les distingue.' },
  { category: 'Animaux', white: 'Lama', black: 'Alpaga', note: 'Deux cousins des Andes, l’un fournit une laine plus douce.' },
  { category: 'Animaux', white: 'Abeille', black: 'Guêpe', note: 'Elles volent près des pique-niques, mais une seule fait du miel.' },
  { category: 'Animaux', white: 'Phoque', black: 'Otarie', note: 'Des nageurs moustachus, avec des oreilles qui les trahissent.' },
  { category: 'Loisirs', white: 'Cinéma', black: 'Théâtre', note: 'Une scène et un public, mais qui joue en direct ?' },
  { category: 'Loisirs', white: 'Roman', black: 'Bande dessinée', note: 'Une histoire à lire, parfois avec beaucoup plus d’images.' },
  { category: 'Loisirs', white: 'Échecs', black: 'Dames', note: 'Un plateau quadrillé, des pièces à déplacer, et des stratégies.' },
  { category: 'Voyage', white: 'Hôtel', black: 'Auberge', note: 'Un lit pour la nuit, pas forcément le même nombre d’étoiles.' },
  { category: 'Voyage', white: 'Île', black: 'Presqu’île', note: 'De l’eau tout autour… à une ouverture près.' },
  { category: 'Nature', white: 'Ruisseau', black: 'Cascade', note: 'De l’eau qui descend, mais pas au même rythme.' },
  { category: 'Nature', white: 'Baie', black: 'Crique', note: 'Un coin de côte abrité, en version plus ou moins grande.' },
  { category: 'Nature', white: 'Prairie', black: 'Steppe', note: 'De grandes étendues d’herbe, mais pas le même climat.' },
  { category: 'Nature', white: 'Glacier', black: 'Iceberg', note: 'De la glace immense, l’une reste accrochée à la terre.' },
  { category: 'Nature', white: 'Grotte', black: 'Caverne', note: 'Une ouverture dans la roche, parfois difficile à explorer.' },
  { category: 'Nature', white: 'Marais', black: 'Marécage', note: 'Un terrain humide où l’on avance rarement très vite.' },
  { category: 'Nature', white: 'Colline', black: 'Butte', note: 'Un relief moins haut qu’une montagne, mais lequel est le plus isolé ?' },
  { category: 'Nature', white: 'Brume', black: 'Brouillard', note: 'De minuscules gouttes dans l’air, avec une visibilité différente.' },
  { category: 'Nature', white: 'Mousse', black: 'Lichen', note: 'Ils couvrent les pierres et les troncs, mais ne sont pas de la même famille.' },
  { category: 'Nature', white: 'Écorce', black: 'Tronc', note: 'Deux parties d’un arbre, l’une protège l’autre.' },
  { category: 'Nature', white: 'Source', black: 'Résurgence', note: 'De l’eau qui sort du sol, parfois après un long voyage souterrain.' },
  { category: 'Nature', white: 'Dune', black: 'Dune de sable', note: 'Une colline qui bouge au gré du vent.' },
  { category: 'Cuisine', white: 'Baguette', black: 'Flûte', note: 'Deux pains allongés, avec une croûte et une taille qui changent.' },
  { category: 'Cuisine', white: 'Yaourt', black: 'Fromage blanc', note: 'Deux produits laitiers frais, pas fabriqués de la même façon.' },
  { category: 'Cuisine', white: 'Pâtes', black: 'Nouilles', note: 'De la farine et de l’eau, mais pas toujours la même forme ni la même origine.' },
  { category: 'Cuisine', white: 'Lasagne', black: 'Cannelloni', note: 'Des pâtes au four garnies, en couches ou en tubes.' },
  { category: 'Cuisine', white: 'Brocoli', black: 'Chou-fleur', note: 'Deux légumes de la même famille, l’un est souvent vert.' },
  { category: 'Cuisine', white: 'Coriandre', black: 'Persil', note: 'Des herbes fraîches qui se ressemblent, mais divisent les palais.' },
  { category: 'Cuisine', white: 'Moutarde', black: 'Mayonnaise', note: 'Deux sauces qu’on pose sur la table, mais pas les mêmes ingrédients.' },
  { category: 'Cuisine', white: 'Muffin', black: 'Cupcake', note: 'Un petit gâteau individuel, avec ou sans décoration généreuse.' },
  { category: 'Cuisine', white: 'Pistache', black: 'Amande', note: 'Deux fruits à coque qu’on grignote ou qu’on glisse dans un dessert.' },
  { category: 'Cuisine', white: 'Beignet', black: 'Donut', note: 'Une pâte frite et sucrée, souvent reconnaissable à son trou.' },
  { category: 'Cuisine', white: 'Caramel', black: 'Praliné', note: 'Des douceurs sucrées, l’une est faite de sucre cuit, l’autre de fruits secs.' },
  { category: 'Cuisine', white: 'Soupe', black: 'Bouillon', note: 'Un plat liquide, avec plus ou moins de morceaux à la cuillère.' },
  { category: 'Cuisine', white: 'Quiche', black: 'Tarte salée', note: 'Une pâte garnie passée au four, avec un appareil plus ou moins riche.' },
  { category: 'Objets', white: 'Mug', black: 'Tasse', note: 'Un récipient pour boire chaud, avec une anse plus ou moins grande.' },
  { category: 'Objets', white: 'Bol', black: 'Saladier', note: 'Un récipient arrondi, individuel ou fait pour partager.' },
  { category: 'Objets', white: 'Lampe', black: 'Lanterne', note: 'Elles éclairent une pièce ou un chemin, pas de la même manière.' },
  { category: 'Objets', white: 'Rideau', black: 'Voilage', note: 'Ils habillent une fenêtre, l’un laisse passer davantage de lumière.' },
  { category: 'Objets', white: 'Pelle', black: 'Bêche', note: 'Des outils pour déplacer la terre, avec une lame de forme différente.' },
  { category: 'Objets', white: 'Marteau', black: 'Maillet', note: 'On frappe avec les deux, mais l’un a souvent une tête plus tendre.' },
  { category: 'Objets', white: 'Parapluie', black: 'Ombrelle', note: 'On les ouvre au-dessus de soi, mais pas pour la même météo.' },
  { category: 'Objets', white: 'Montre', black: 'Bracelet', note: 'Ils se portent au poignet, mais un seul donne l’heure.' },
  { category: 'Objets', white: 'Tapis', black: 'Moquette', note: 'Ils couvrent le sol, l’un peut s’enrouler et changer de pièce.' },
  { category: 'Objets', white: 'Cadenas', black: 'Verrou', note: 'Ils sécurisent une porte ou un objet, avec des mécanismes différents.' },
  { category: 'Objets', white: 'Gourde', black: 'Flasque', note: 'Des contenants qu’on emporte, pas pour tout à fait les mêmes boissons.' },
  { category: 'Objets', white: 'Balai', black: 'Serpillière', note: 'Ils aident à nettoyer le sol, l’un balaie et l’autre lave.' },
  { category: 'Animaux', white: 'Léopard', black: 'Guépard', note: 'Deux félins tachetés, mais un seul est le sprinteur des savanes.' },
  { category: 'Animaux', white: 'Bison', black: 'Buffle', note: 'De grands bovins puissants, adaptés à des régions différentes.' },
  { category: 'Animaux', white: 'Poney', black: 'Cheval', note: 'Ils se ressemblent beaucoup, la taille aide à les distinguer.' },
  { category: 'Animaux', white: 'Grenouille', black: 'Crapaud', note: 'Deux amphibiens sauteurs, avec une peau qui ne se ressemble pas.' },
  { category: 'Animaux', white: 'Papillon', black: 'Phalène', note: 'Des insectes à ailes, l’un est plutôt actif la nuit.' },
  { category: 'Animaux', white: 'Dauphin', black: 'Marsouin', note: 'Deux mammifères marins au sourire discret, mais pas de même famille.' },
  { category: 'Animaux', white: 'Héron', black: 'Cigogne', note: 'De grands oiseaux aux longues pattes qu’on croise près de l’eau.' },
  { category: 'Animaux', white: 'Perroquet', black: 'Ara', note: 'Un oiseau coloré qui parle parfois, l’un est un type de l’autre.' },
  { category: 'Animaux', white: 'Tortue', black: 'Lézard', note: 'Des reptiles, mais laquelle transporte sa maison sur son dos ?' },
  { category: 'Animaux', white: 'Mouette', black: 'Goéland', note: 'Des oiseaux de bord de mer qu’on confond facilement sur la plage.' },
  { category: 'Animaux', white: 'Mouton', black: 'Chèvre', note: 'Deux animaux de ferme qui aiment grimper, avec une laine différente.' },
  { category: 'Animaux', white: 'Pieuvre', black: 'Calamar', note: 'Des animaux marins à tentacules, mais pas le même nombre de bras.' },
  { category: 'Loisirs', white: 'Puzzle', black: 'Casse-tête', note: 'Un jeu de patience, parfois fait de pièces, parfois de logique.' },
  { category: 'Loisirs', white: 'Fléchettes', black: 'Billard', note: 'On vise une cible dans les deux cas, mais pas avec le même projectile.' },
  { category: 'Loisirs', white: 'Danse', black: 'Ballet', note: 'Des mouvements en musique, l’un suit souvent une chorégraphie classique.' },
  { category: 'Loisirs', white: 'Randonnée', black: 'Trek', note: 'Une marche en pleine nature, parfois sur plusieurs jours.' },
  { category: 'Loisirs', white: 'Pêche', black: 'Chasse', note: 'Deux sorties où l’on attend le bon moment, canne ou fusil en main.' },
  { category: 'Loisirs', white: 'Magie', black: 'Illusionnisme', note: 'Un spectacle qui fait croire à l’impossible grâce à des astuces.' },
  { category: 'Loisirs', white: 'Sculpture', black: 'Modelage', note: 'On donne forme à une matière, en retirant ou en ajoutant.' },
  { category: 'Loisirs', white: 'Photographie', black: 'Vidéo', note: 'On capture une image, fixe ou en mouvement.' },
  { category: 'Loisirs', white: 'Pétanque', black: 'Bowling', note: 'On lance une boule vers une cible, sur un terrain bien différent.' },
  { category: 'Loisirs', white: 'Karaoké', black: 'Blind test', note: 'Une soirée autour de chansons, avec ou sans micro.' },
  { category: 'Loisirs', white: 'Jeu vidéo', black: 'Jeu d’arcade', note: 'On joue sur un écran, parfois avec une borne et un joystick.' },
  { category: 'Loisirs', white: 'Potager', black: 'Jardinage', note: 'On cultive des plantes, parfois surtout pour les manger.' },
  { category: 'Voyage', white: 'Métro', black: 'Tramway', note: 'Des transports urbains sur rails, l’un circule souvent sous terre.' },
  { category: 'Voyage', white: 'Gare', black: 'Station', note: 'Un endroit où l’on attend son transport, avec des quais différents.' },
  { category: 'Voyage', white: 'Aéroport', black: 'Aérodrome', note: 'Des avions y décollent, mais pas le même trafic ni les mêmes installations.' },
  { category: 'Voyage', white: 'Camping', black: 'Bivouac', note: 'On dort dehors, avec plus ou moins de matériel et de confort.' },
  { category: 'Voyage', white: 'Passeport', black: 'Visa', note: 'Des documents utiles pour franchir une frontière, mais pas délivrés pareil.' },
  { category: 'Voyage', white: 'Guide', black: 'Carte', note: 'Ils aident à trouver son chemin, l’un peut aussi raconter l’histoire des lieux.' },
  { category: 'Voyage', white: 'Croisière', black: 'Ferry', note: 'On voyage sur l’eau, l’un est surtout une expérience, l’autre un trajet.' },
  { category: 'Voyage', white: 'Taxi', black: 'VTC', note: 'Une voiture avec chauffeur, mais pas la même façon de la réserver.' },
  { category: 'Voyage', white: 'Chalet', black: 'Refuge', note: 'Un abri en montagne, l’un est souvent plus confortable.' },
  { category: 'Voyage', white: 'Monument', black: 'Musée', note: 'On les visite pour découvrir un lieu ou son histoire.' },
  { category: 'Voyage', white: 'Plage', black: 'Côte', note: 'La mer n’est jamais loin, mais l’une invite plus à poser sa serviette.' },
  { category: 'Voyage', white: 'Auberge', black: 'Gîte', note: 'On y passe la nuit en voyage, souvent dans une ambiance conviviale.' },
  { category: 'Sport', white: 'Football', black: 'Rugby', note: 'Deux sports de ballon où l’on marque dans des buts, pas de la même façon.' },
  { category: 'Sport', white: 'Basket', black: 'Handball', note: 'On se passe un ballon à la main pour viser une cible.' },
  { category: 'Sport', white: 'Tennis', black: 'Badminton', note: 'Un filet, une raquette et un adversaire de l’autre côté.' },
  { category: 'Sport', white: 'Ski', black: 'Snowboard', note: 'On dévale une pente enneigée, sur deux planches ou une seule.' },
  { category: 'Sport', white: 'Natation', black: 'Plongeon', note: 'On entre dans l’eau, parfois en nageant des longueurs, parfois depuis un plongeoir.' },
  { category: 'Sport', white: 'Boxe', black: 'Kick-boxing', note: 'Des sports de combat sur un ring, avec les pieds en plus pour l’un.' },
  { category: 'Sport', white: 'Jogging', black: 'Trail', note: 'On court pour avancer, mais pas sur le même terrain.' },
  { category: 'Sport', white: 'Escalade', black: 'Alpinisme', note: 'On grimpe des parois, parfois jusqu’aux sommets enneigés.' },
  { category: 'Sport', white: 'Golf', black: 'Mini-golf', note: 'On vise un trou avec un club, à une échelle très différente.' },
  { category: 'Sport', white: 'Patinage', black: 'Roller', note: 'On glisse sur des roues ou des lames, sur une piste ou en ville.' },
  { category: 'Sport', white: 'Kayak', black: 'Canoë', note: 'On pagaie sur l’eau, assis dans une embarcation de forme différente.' },
  { category: 'Sport', white: 'Judo', black: 'Karaté', note: 'Deux arts martiaux japonais, l’un mise davantage sur les projections.' },
  { category: 'Maison', white: 'Balcon', black: 'Terrasse', note: 'Un espace extérieur attenant au logement, pas toujours à la même hauteur.' },
  { category: 'Maison', white: 'Douche', black: 'Baignoire', note: 'On s’y lave, debout sous l’eau ou installé dans un bain.' },
  { category: 'Maison', white: 'Coussin', black: 'Oreiller', note: 'Ils apportent du confort, l’un accompagne souvent le sommeil.' },
  { category: 'Maison', white: 'Couette', black: 'Édredon', note: 'On se couvre avec, surtout quand la nuit est fraîche.' },
  { category: 'Maison', white: 'Placard', black: 'Armoire', note: 'On y range ses affaires, l’un est souvent intégré au mur.' },
  { category: 'Maison', white: 'Four', black: 'Grill', note: 'Ils cuisent les aliments avec de la chaleur, pas toujours de la même direction.' },
  { category: 'Maison', white: 'Vase', black: 'Pot de fleurs', note: 'Ils accueillent des plantes, avec ou sans terre.' },
  { category: 'Maison', white: 'Sonnette', black: 'Interphone', note: 'Ils signalent une visite, l’un permet aussi de parler.' },
  { category: 'Maison', white: 'Poubelle', black: 'Composteur', note: 'On y dépose des déchets, mais certains en ressortent transformés.' },
  { category: 'Maison', white: 'Paillasson', black: 'Tapis', note: 'Ils se posent au sol, l’un attend les chaussures à l’entrée.' },
  { category: 'Maison', white: 'Plafonnier', black: 'Lustre', note: 'Des luminaires suspendus au plafond, l’un peut avoir plusieurs branches.' },
  { category: 'Maison', white: 'Réveil', black: 'Horloge', note: 'Ils donnent l’heure, mais un seul sonne pour vous tirer du lit.' },
  { category: 'Technologie', white: 'Smartphone', black: 'Téléphone fixe', note: 'On s’en sert pour appeler, mais un seul vous suit partout.' },
  { category: 'Technologie', white: 'Tablette', black: 'Liseuse', note: 'Des écrans portables, l’un est surtout conçu pour lire.' },
  { category: 'Technologie', white: 'Casque audio', black: 'Écouteurs', note: 'Ils diffusent du son près des oreilles, en couvrant plus ou moins la tête.' },
  { category: 'Technologie', white: 'Webcam', black: 'Caméscope', note: 'Ils enregistrent des images, l’un est souvent relié à un ordinateur.' },
  { category: 'Technologie', white: 'Imprimante', black: 'Scanner', note: 'Ils font le lien entre papier et numérique, dans des sens opposés.' },
  { category: 'Technologie', white: 'Navigateur', black: 'Moteur de recherche', note: 'Ils aident à trouver des pages sur internet, mais ne font pas le même travail.' },
  { category: 'Technologie', white: 'Wi-Fi', black: 'Bluetooth', note: 'Des connexions sans fil, avec une portée et un usage différents.' },
  { category: 'Technologie', white: 'Clé USB', black: 'Disque dur externe', note: 'Ils transportent des fichiers, mais n’ont pas la même taille de stockage.' },
  { category: 'Technologie', white: 'Application', black: 'Logiciel', note: 'Des programmes à lancer sur un appareil, l’un est souvent pensé pour mobile.' },
  { category: 'Technologie', white: 'Drone', black: 'Robot', note: 'Des machines qu’on peut piloter ou programmer pour agir.' },
  { category: 'Technologie', white: 'Écran', black: 'Moniteur', note: 'Ils affichent des images, l’un est souvent associé à un ordinateur.' },
  { category: 'Technologie', white: 'Montre connectée', black: 'Bracelet connecté', note: 'Des objets portés au poignet qui suivent votre activité.' },
  { category: 'Vêtements', white: 'Manteau', black: 'Parka', note: 'Des vêtements chauds pour sortir, l’un est souvent plus long.' },
  { category: 'Vêtements', white: 'Pull', black: 'Gilet', note: 'Des vêtements en maille, l’un s’ouvre souvent sur le devant.' },
  { category: 'Vêtements', white: 'Chemise', black: 'Blouse', note: 'Des hauts avec un col ou des boutons, pour des styles différents.' },
  { category: 'Vêtements', white: 'Jean', black: 'Legging', note: 'Des vêtements ajustés pour les jambes, l’un est généralement en denim.' },
  { category: 'Vêtements', white: 'Baskets', black: 'Bottines', note: 'Des chaussures de tous les jours, l’une monte plus haut sur la cheville.' },
  { category: 'Vêtements', white: 'Bonnet', black: 'Béret', note: 'Des couvre-chefs pour garder la tête au chaud, avec une forme différente.' },
  { category: 'Vêtements', white: 'Écharpe', black: 'Foulard', note: 'On les noue autour du cou, l’un est souvent plus léger.' },
  { category: 'Vêtements', white: 'Robe', black: 'Jupe', note: 'Des vêtements portés sur le bas du corps, mais l’un couvre aussi le haut.' },
  { category: 'Vêtements', white: 'Chaussette', black: 'Collant', note: 'Ils couvrent les jambes ou les pieds, avec une longueur différente.' },
  { category: 'Vêtements', white: 'Veste', black: 'Blazer', note: 'Des vêtements à porter par-dessus, l’un a souvent une coupe plus habillée.' },
  { category: 'Vêtements', white: 'Pyjama', black: 'Chemise de nuit', note: 'Des vêtements pour dormir, en deux pièces ou en une seule.' },
  { category: 'Vêtements', white: 'Maillot de bain', black: 'Short de bain', note: 'Des tenues pour aller dans l’eau, avec une coupe différente.' },
  { category: 'Métiers', white: 'Boulanger', black: 'Pâtissier', note: 'Ils travaillent la farine, l’un est surtout connu pour ses pains.' },
  { category: 'Métiers', white: 'Médecin', black: 'Infirmier', note: 'Ils soignent les patients, avec des responsabilités différentes.' },
  { category: 'Métiers', white: 'Juge', black: 'Avocat', note: 'Ils connaissent la loi, mais ne défendent pas le même côté au tribunal.' },
  { category: 'Métiers', white: 'Professeur', black: 'Éducateur', note: 'Ils accompagnent les jeunes, avec des missions qui se croisent parfois.' },
  { category: 'Métiers', white: 'Pilote', black: 'Copilote', note: 'Ils travaillent dans le cockpit, mais ne commandent pas toujours l’appareil.' },
  { category: 'Métiers', white: 'Pompier', black: 'Sauveteur', note: 'Ils interviennent pour aider en urgence, parfois face au feu ou à l’eau.' },
  { category: 'Métiers', white: 'Architecte', black: 'Décorateur', note: 'Ils imaginent des espaces, l’un intervient surtout sur leur structure.' },
  { category: 'Métiers', white: 'Photographe', black: 'Cameraman', note: 'Ils capturent des images, fixes ou en mouvement.' },
  { category: 'Métiers', white: 'Vétérinaire', black: 'Toiletteur', note: 'Ils travaillent avec les animaux, mais pas pour les mêmes soins.' },
  { category: 'Métiers', white: 'Coiffeur', black: 'Barbier', note: 'Ils coupent les cheveux, l’un s’occupe aussi de la barbe.' },
  { category: 'Métiers', white: 'Menuisier', black: 'Charpentier', note: 'Ils travaillent le bois, pour fabriquer des meubles ou des structures.' },
  { category: 'Métiers', white: 'Astronaute', black: 'Cosmonaute', note: 'Deux noms pour des voyageurs de l’espace, issus de traditions différentes.' }
];

const DEFAULT_PLAYERS = ['Alice', 'Bilal', 'Chloé', 'Noé'];
const PLAYED_PAIRS_KEY = 'undercover-played-word-pairs-v1';
const SCORE_STORAGE_KEY = 'undercover-player-scores-v1';
const supabaseConfig = window.UNDERCOVER_SUPABASE_CONFIG || {};
let supabaseClient = null;
function loadPlayedPairKeys() {
  try {
    const saved = localStorage.getItem(PLAYED_PAIRS_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((key) => typeof key === 'string') : []);
  } catch (error) {
    console.warn('L’historique des paires est indisponible dans ce navigateur.', error);
    return new Set();
  }
}
function loadPlayerScores() {
  try {
    const saved = localStorage.getItem(SCORE_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([, score]) =>
      score && typeof score.name === 'string' && Number.isFinite(score.points)
    ));
  } catch (error) {
    console.warn('Le classement local est indisponible dans ce navigateur.', error);
    return {};
  }
}
const app = document.querySelector('#app');
const state = {
  players: DEFAULT_PLAYERS.map((name, id) => ({ id, name })),
  nextId: DEFAULT_PLAYERS.length,
  undercoverCount: 1,
  includeWhite: true,
  category: 'Toutes',
  phase: 'setup',
  game: null,
  error: '',
  timer: null,
  seconds: 90,
  playedPairKeys: loadPlayedPairKeys(),
  scores: loadPlayerScores(),
  user: null,
  authMode: 'signin',
  authMessage: '',
  authError: '',
  authBusy: false,
  cloudError: '',
  cloudLoading: false,
  customPairs: [],
  includeCustomWords: true,
  customWordsLoading: false,
  customWordError: '',
  customDetailsOpen: false,
  customWordDraft: { white: '', black: '', category: 'Mes mots', note: '' }
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const initials = (name) => [...name.trim()][0]?.toLocaleUpperCase('fr') || '?';
const shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
const alivePlayers = () => state.game.players.filter((player) => player.alive);
const playerById = (id) => state.game.players.find((player) => player.id === Number(id));
const pairKey = (pair) => `${pair.category}|${pair.white}|${pair.black}${pair.id ? `|${pair.id}` : ''}`;
const hasSupabaseConfig = () => Boolean(supabaseConfig.url && supabaseConfig.publishableKey);

function getSelectableWordPairs() {
  if (state.category === 'Mes mots') return state.customPairs;
  const personalPairs = state.user && state.includeCustomWords ? state.customPairs : [];
  const pairs = [...WORD_PAIRS, ...personalPairs];
  return state.category === 'Toutes' ? pairs : pairs.filter((pair) => pair.category === state.category);
}

function drawWordPair(pairs) {
  let candidates = pairs.filter((pair) => !state.playedPairKeys.has(pairKey(pair)));
  if (!candidates.length) {
    pairs.forEach((pair) => state.playedPairKeys.delete(pairKey(pair)));
    candidates = pairs;
  }
  const pair = candidates[Math.floor(Math.random() * candidates.length)];
  state.playedPairKeys.add(pairKey(pair));
  try {
    localStorage.setItem(PLAYED_PAIRS_KEY, JSON.stringify([...state.playedPairKeys]));
  } catch (error) {
    console.warn('La paire sera mémorisée uniquement jusqu’à la fermeture de cette page.', error);
  }
  return pair;
}

function savePlayerScores() {
  try {
    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(state.scores));
  } catch (error) {
    console.warn('Les points sont conservés uniquement jusqu’à la fermeture de cette page.', error);
  }
}

function awardPoints() {
  if (state.game.pointsAwarded) return;
  const winningRole = state.game.winner === 'citizen' ? 'citizen'
    : state.game.winner === 'undercover' ? 'undercover'
      : state.game.winner === 'white' ? 'white' : null;
  const points = winningRole === 'undercover' ? 3 : winningRole === 'white' ? 4 : 2;
  const winners = winningRole ? state.game.players.filter((player) => player.role === winningRole) : [];
  state.game.lastAwards = winners.map((player) => {
    const key = `player:${player.name.trim().toLocaleLowerCase('fr')}`;
    const score = state.scores[key] || { name: player.name, points: 0 };
    score.name = player.name;
    score.points += points;
    state.scores[key] = score;
    return { name: player.name, points, total: score.points };
  });
  state.game.pointsAwarded = true;
  savePlayerScores();
}

function updateAccountButton() {
  const status = document.querySelector('#connection-status');
  const dot = document.querySelector('#connection-dot');
  const button = document.querySelector('#account-button');
  if (!status || !dot || !button) return;
  status.textContent = state.user ? 'COMPTE CONNECTÉ'
    : state.cloudLoading ? 'CHARGEMENT…'
      : supabaseClient ? 'CLOUD PRÊT' : hasSupabaseConfig() ? 'CLOUD INDISPONIBLE' : 'MODE LOCAL';
  dot.classList.toggle('disconnected', !state.user && !supabaseClient);
  button.textContent = state.user ? 'Mon compte' : 'Connexion';
}

function refreshVisibleView() {
  if (state.phase === 'setup') renderSetup();
  else render();
}

function renderAccountDialog() {
  const content = document.querySelector('#account-content');
  if (!hasSupabaseConfig()) {
    content.innerHTML = `<p class="config-note">Les comptes cloud ne sont pas encore configurés. Renseigne l’URL du projet et sa clé publique dans <code>supabase-config.js</code>, puis suis les étapes de <code>SUPABASE_SETUP.md</code>.</p>
      <p class="config-note">Le jeu et son dictionnaire restent disponibles sans compte.</p>`;
    return;
  }
  if (!supabaseClient) {
    if (state.cloudLoading) {
      content.innerHTML = '<p class="account-status">Connexion au service de comptes…</p>';
      return;
    }
    content.innerHTML = `<p class="account-error">${escapeHTML(state.cloudError || 'Le client Supabase ne s’est pas chargé. Vérifie ta connexion internet puis recharge la page.')}</p>`;
    return;
  }
  if (state.user) {
    content.innerHTML = `<p>Connecté·e en tant que</p><p class="account-email">${escapeHTML(state.user.email || 'Compte Supabase')}</p>
      <p class="config-note">${state.customPairs.length} paire${state.customPairs.length === 1 ? '' : 's'} personnelle${state.customPairs.length === 1 ? '' : 's'} synchronisée${state.customPairs.length === 1 ? '' : 's'}.</p>
      ${state.authError ? `<p class="account-error" role="alert">${escapeHTML(state.authError)}</p>` : ''}
      <button class="button button-secondary" id="sign-out-button">Se déconnecter</button>`;
    document.querySelector('#sign-out-button').addEventListener('click', signOut);
    return;
  }
  const signingUp = state.authMode === 'signup';
  content.innerHTML = `
    <p class="config-note">Tes paires personnelles seront privées à ton compte et synchronisées entre tes appareils.</p>
    ${state.authMessage ? `<p class="account-status" role="status">${escapeHTML(state.authMessage)}</p>` : ''}
    ${state.authError ? `<p class="account-error" role="alert">${escapeHTML(state.authError)}</p>` : ''}
    <form class="account-form" id="auth-form">
      <label>Adresse e-mail<input class="text-input" id="auth-email" type="email" autocomplete="email" required></label>
      <label>Mot de passe<input class="text-input" id="auth-password" type="password" minlength="8" autocomplete="${signingUp ? 'new-password' : 'current-password'}" required></label>
      <button class="button button-primary" ${state.authBusy ? 'disabled' : ''}>${state.authBusy ? 'Un instant…' : signingUp ? 'Créer mon compte' : 'Se connecter'}</button>
    </form>
    <button class="account-switch" id="toggle-auth-mode" ${state.authBusy ? 'disabled' : ''}>${signingUp ? 'Déjà un compte ? Se connecter' : 'Pas encore de compte ? S’inscrire'}</button>`;
  document.querySelector('#auth-form').addEventListener('submit', submitAuthForm);
  document.querySelector('#toggle-auth-mode').addEventListener('click', () => {
    state.authMode = signingUp ? 'signin' : 'signup';
    state.authMessage = '';
    state.authError = '';
    renderAccountDialog();
  });
}

function openAccountDialog() {
  renderAccountDialog();
  document.querySelector('#account-dialog').showModal();
}

function loadSupabaseSdk() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Impossible de charger le client Supabase. Vérifie ta connexion internet.'));
    document.head.appendChild(script);
  });
}

function applyAuthSession(session, loadWords = true) {
  const nextUser = session?.user || null;
  const changed = state.user?.id !== nextUser?.id;
  state.user = nextUser;
  if (changed) {
    state.customPairs = [];
    state.customWordError = '';
    state.customWordsLoading = false;
    state.customDetailsOpen = false;
    state.customWordDraft = { white: '', black: '', category: 'Mes mots', note: '' };
    if (nextUser && loadWords) window.setTimeout(loadCustomWordPairs, 0);
    else if (!nextUser) state.includeCustomWords = true;
  }
  updateAccountButton();
  refreshVisibleView();
}

async function initializeCloud() {
  updateAccountButton();
  if (!hasSupabaseConfig()) return;
  state.cloudLoading = true;
  updateAccountButton();
  try {
    if (!window.supabase || typeof window.supabase.createClient !== 'function') await loadSupabaseSdk();
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      throw new Error('Le client Supabase ne s’est pas chargé. Vérifie ta connexion internet puis recharge la page.');
    }
    supabaseClient = window.supabase.createClient(supabaseConfig.url, supabaseConfig.publishableKey);
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    state.user = data.session?.user || null;
    updateAccountButton();
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => applyAuthSession(session), 0);
    });
    if (state.user) await loadCustomWordPairs();
    else refreshVisibleView();
  } catch (error) {
    state.cloudError = error.message || 'Impossible de se connecter au service de comptes.';
    console.error('Échec de l’initialisation Supabase.', error);
    updateAccountButton();
  } finally {
    state.cloudLoading = false;
    updateAccountButton();
    if (document.querySelector('#account-dialog').open) renderAccountDialog();
  }
}

async function submitAuthForm(event) {
  event.preventDefault();
  if (!supabaseClient) return;
  const email = document.querySelector('#auth-email').value.trim();
  const password = document.querySelector('#auth-password').value;
  const signingUp = state.authMode === 'signup';
  state.authBusy = true;
  state.authError = '';
  state.authMessage = '';
  renderAccountDialog();
  try {
    const result = signingUp
      ? await supabaseClient.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}${window.location.pathname}` }
      })
      : await supabaseClient.auth.signInWithPassword({ email, password });
    if (result.error) throw result.error;
    if (signingUp && !result.data.session) {
      state.authMode = 'signin';
      state.authMessage = 'Compte créé. Confirme ton adresse e-mail avant de te connecter.';
      return;
    }
    state.authMessage = '';
    applyAuthSession(result.data.session, false);
    await loadCustomWordPairs();
    document.querySelector('#account-dialog').close();
  } catch (error) {
    state.authError = error.message || 'La connexion a échoué. Réessaie.';
    console.error('Échec de l’authentification Supabase.', error);
  } finally {
    state.authBusy = false;
    if (document.querySelector('#account-dialog').open) renderAccountDialog();
  }
}

async function signOut() {
  if (!supabaseClient) return;
  state.authError = '';
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    applyAuthSession(null, false);
    document.querySelector('#account-dialog').close();
  } catch (error) {
    state.authError = error.message || 'La déconnexion a échoué.';
    console.error('Échec de la déconnexion Supabase.', error);
    renderAccountDialog();
  }
}

async function loadCustomWordPairs() {
  if (!supabaseClient || !state.user) return;
  const userId = state.user.id;
  state.customWordsLoading = true;
  state.customWordError = '';
  refreshVisibleView();
  try {
    const { data, error } = await supabaseClient
      .from('custom_word_pairs')
      .select('id, white_word, black_word, category, note')
      .order('created_at', { ascending: false });
    if (error) throw error;
    if (state.user?.id !== userId) return;
    state.customPairs = data.map((pair) => ({
      id: pair.id,
      white: pair.white_word,
      black: pair.black_word,
      category: pair.category,
      note: pair.note || 'Paire personnalisée.'
    }));
  } catch (error) {
    state.customWordError = error.message || 'Impossible de charger tes paires personnelles.';
    console.error('Échec du chargement des paires personnalisées.', error);
  } finally {
    if (state.user?.id === userId) {
      state.customWordsLoading = false;
      refreshVisibleView();
    }
  }
}

async function saveCustomWord(event) {
  event.preventDefault();
  if (!supabaseClient || !state.user) return;
  const white = document.querySelector('#custom-white-word').value.trim();
  const black = document.querySelector('#custom-black-word').value.trim();
  const category = document.querySelector('#custom-category').value.trim() || 'Mes mots';
  const note = document.querySelector('#custom-note').value.trim() || 'Paire personnalisée.';
  state.customWordDraft = { white, black, category, note };
  const normalize = (word) => word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');
  if (!white || !black || normalize(white) === normalize(black)) {
    state.customWordError = 'Choisis deux mots différents.';
    return renderSetup();
  }
  state.customWordsLoading = true;
  state.customWordError = '';
  renderSetup();
  try {
    const { error } = await supabaseClient.from('custom_word_pairs').insert({
      user_id: state.user.id,
      white_word: white,
      black_word: black,
      category,
      note
    });
    if (error) throw error;
    await loadCustomWordPairs();
    state.customWordDraft = { white: '', black: '', category: 'Mes mots', note: '' };
  } catch (error) {
    state.customWordError = error.message || 'Impossible d’enregistrer cette paire.';
    console.error('Échec de l’enregistrement d’une paire personnalisée.', error);
  } finally {
    state.customWordsLoading = false;
    refreshVisibleView();
  }
}

async function deleteCustomWord(id) {
  if (!supabaseClient || !state.user) return;
  const pair = state.customPairs.find((item) => item.id === id);
  if (!pair || !window.confirm(`Supprimer la paire « ${pair.white} / ${pair.black} » ?`)) return;
  state.customWordsLoading = true;
  state.customWordError = '';
  renderSetup();
  try {
    const { error } = await supabaseClient.from('custom_word_pairs').delete().eq('id', id);
    if (error) throw error;
    state.customPairs = state.customPairs.filter((item) => item.id !== id);
  } catch (error) {
    state.customWordError = error.message || 'Impossible de supprimer cette paire.';
    console.error('Échec de la suppression d’une paire personnalisée.', error);
  } finally {
    state.customWordsLoading = false;
    refreshVisibleView();
  }
}

function renderCustomWordPanel() {
  if (!state.user) {
    const message = hasSupabaseConfig()
      ? 'Connecte-toi pour enregistrer tes paires privées et les retrouver à chaque partie.'
      : 'Configure Supabase pour créer un compte et synchroniser tes paires personnelles.';
    const buttonText = hasSupabaseConfig() ? 'Connexion / inscription' : 'Configurer les comptes';
    return `<div class="custom-word-panel">
      <div class="legend-title">Mes mots personnalisés</div>
      <p>${message}</p>
      <button class="button button-secondary" id="custom-login-button">${buttonText}</button>
    </div>`;
  }
  const pairRows = state.customPairs.length ? state.customPairs.map((pair) => `
    <div class="custom-pair-row">
      <span><strong>${escapeHTML(pair.white)}</strong> / <strong>${escapeHTML(pair.black)}</strong> · ${escapeHTML(pair.category)}</span>
      <button class="remove-player" data-delete-pair="${escapeHTML(pair.id)}" aria-label="Supprimer la paire ${escapeHTML(pair.white)} et ${escapeHTML(pair.black)}">×</button>
    </div>`).join('') : '<p>Aucune paire enregistrée pour le moment.</p>';
  return `<div class="custom-word-panel">
    <label class="custom-toggle"><input id="include-custom-pairs" type="checkbox" ${state.includeCustomWords ? 'checked' : ''}>
      Inclure mes ${state.customPairs.length} paire${state.customPairs.length === 1 ? '' : 's'} dans la pioche
    </label>
    ${state.customWordError ? `<p class="setup-error" role="alert">${escapeHTML(state.customWordError)}</p>` : ''}
    <details class="custom-word-details" ${state.customDetailsOpen ? 'open' : ''}>
      <summary>Gérer mes paires personnelles</summary>
      ${state.customWordsLoading ? '<p>Chargement de tes mots…</p>' : `<div class="custom-pair-list">${pairRows}</div>`}
      <form class="custom-word-form" id="custom-word-form">
        <input class="text-input" id="custom-white-word" maxlength="60" required value="${escapeHTML(state.customWordDraft.white)}" placeholder="Mot blanc" aria-label="Mot blanc personnalisé">
        <input class="text-input" id="custom-black-word" maxlength="60" required value="${escapeHTML(state.customWordDraft.black)}" placeholder="Mot noir" aria-label="Mot noir personnalisé">
        <input class="text-input" id="custom-category" maxlength="32" value="${escapeHTML(state.customWordDraft.category)}" placeholder="Thème" aria-label="Thème de la paire">
        <textarea class="text-input" id="custom-note" maxlength="180" placeholder="La nuance entre les deux mots…" aria-label="Indice sur la nuance">${escapeHTML(state.customWordDraft.note)}</textarea>
        <button class="button button-primary" ${state.customWordsLoading ? 'disabled' : ''}>Ajouter cette paire</button>
      </form>
    </details>
  </div>`;
}

function renderSetup() {
  const customCategories = state.user && state.includeCustomWords
    ? state.customPairs.map((pair) => pair.category).filter((category) => category !== 'Toutes' && category !== 'Mes mots')
    : [];
  const categories = ['Toutes', ...new Set([...WORD_PAIRS.map((pair) => pair.category), ...customCategories])];
  if (state.customPairs.length && !categories.includes('Mes mots')) categories.push('Mes mots');
  if (!categories.includes(state.category)) state.category = 'Toutes';
  const availablePairs = getSelectableWordPairs();
  const unplayedPairs = availablePairs.filter((pair) => !state.playedPairKeys.has(pairKey(pair)));
  const previewPool = unplayedPairs.length ? unplayedPairs : availablePairs;
  const preview = previewPool.length ? previewPool[Math.floor(Math.random() * previewPool.length)] : {
    white: 'Ajoute', black: 'tes mots', note: 'Tes paires personnelles apparaîtront ici.'
  };
  const maxUndercover = Math.max(1, Math.min(4, state.players.length - 2 - Number(state.includeWhite)));
  state.undercoverCount = Math.min(state.undercoverCount, maxUndercover);
  const playerRows = state.players.map((player, index) => `
    <div class="player-row">
      <span class="player-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="player-avatar">${escapeHTML(initials(player.name))}</span>
      <span class="player-name">${escapeHTML(player.name)}</span>
      <button class="remove-player" data-remove-player="${player.id}" aria-label="Retirer ${escapeHTML(player.name)}">×</button>
    </div>`).join('');
  const undercoverOptions = Array.from({ length: maxUndercover }, (_, index) =>
    `<option value="${index + 1}" ${state.undercoverCount === index + 1 ? 'selected' : ''}>${index + 1} ${index === 0 ? 'personne' : 'personnes'}</option>`
  ).join('');

  app.innerHTML = `
    <section class="hero">
      <span class="eyebrow">Le jeu des mots &amp; des faux-semblants</span>
      <div class="hero-stamp" aria-hidden="true"><span>PERSONNE<br>NE SAIT<br>QUI MENT</span></div>
      <h1>Les mots ne mentent pas.<br><em>Les gens, si.</em></h1>
      <p class="hero-copy">Un mot presque pareil. Des indices un peu flous. Et quelqu’un autour de la table qui joue un rôle.</p>
    </section>

    <section class="setup-grid" aria-label="Préparer une partie">
      <div class="card setup-card">
        <div class="card-heading">
          <div><span class="eyebrow">À vous de jouer</span><h2 style="margin-top:11px">Qui est autour de la table ?</h2></div>
          <span class="step-label">01 / 02</span>
        </div>
        <p class="section-caption">Ajoutez les prénoms. Le téléphone passera de main en main pour distribuer les rôles en secret.</p>
        <form class="player-entry" id="player-form">
          <input class="text-input" id="player-input" maxlength="24" autocomplete="off" placeholder="Un prénom…" aria-label="Prénom du joueur">
          <button class="add-button" aria-label="Ajouter le joueur" title="Ajouter">+</button>
        </form>
        <div class="player-list">${playerRows}</div>
        <div class="player-foot"><span>${state.players.length} joueur${state.players.length === 1 ? '' : 's'} inscrit${state.players.length === 1 ? '' : 's'}</span><span>${state.includeWhite ? '4 min. avec M. Blanc' : '3 min. sans M. Blanc'} · 12 max.</span></div>

        <div class="settings-block">
          <p class="settings-title">L’équilibre de la partie</p>
          <div class="role-settings">
            <div class="setting-control">
              <label for="undercover-count"><strong>Undercover</strong><span>mot noir</span></label>
              <select id="undercover-count">${undercoverOptions}</select>
            </div>
            <div class="setting-control">
              <label for="include-white"><strong>Monsieur Blanc</strong><span>sans mot</span></label>
              <select id="include-white">
                <option value="yes" ${state.includeWhite ? 'selected' : ''}>Dans la partie</option>
                <option value="no" ${state.includeWhite ? '' : 'selected'}>Pas cette fois</option>
              </select>
            </div>
          </div>
          <div class="toggle-row">
            <div class="toggle-copy"><strong>La pression monte</strong><small>90 secondes pour discuter avant le vote</small></div>
            <input id="timer-toggle" class="switch" type="checkbox" checked aria-label="Activer le minuteur de discussion">
          </div>
        </div>
        ${state.error ? `<p class="setup-error" role="alert">${escapeHTML(state.error)}</p>` : ''}
        <div class="start-row">
          <span class="start-hint">Le compte est facultatif. Le mode local reste disponible.</span>
          <button class="button button-primary" id="start-game" ${state.customWordsLoading ? 'disabled' : ''}>${state.customWordsLoading ? 'Chargement des mots…' : 'Distribuer les rôles'} <span aria-hidden="true">→</span></button>
        </div>
      </div>

      <aside class="card word-card">
        <div class="word-card-head">
          <div class="card-heading"><div><span class="eyebrow">Le dictionnaire</span><h2 style="margin-top:11px">Proches. Pas pareils.</h2></div><span class="step-label">02 / 02</span></div>
          <p class="section-caption">Des paires choisies pour leur nuance. Elles ne reviennent qu’après avoir été toutes jouées dans le thème.</p>
        </div>
        <div class="word-pair" aria-label="Exemple de paire de mots">
          <div class="word-chip white"><span>Mot blanc</span><strong>${escapeHTML(preview.white)}</strong></div>
          <div class="pair-link" aria-hidden="true">≠</div>
          <div class="word-chip black"><span>Mot noir</span><strong>${escapeHTML(preview.black)}</strong></div>
        </div>
        <p class="pair-note"><b>La nuance :</b> ${escapeHTML(preview.note)}</p>
        <div class="category-row"><span>${availablePairs.length} paires · ${unplayedPairs.length} inédites</span><select id="category-select" aria-label="Filtrer les mots par thème">${categories.map((category) => `<option ${state.category === category ? 'selected' : ''}>${escapeHTML(category)}</option>`).join('')}</select></div>
        ${renderCustomWordPanel()}
        <div class="role-legend">
          <div class="legend-title">Trois façons de se faire démasquer</div>
          <div class="legend-items">
            <span class="legend-item"><i class="legend-dot"></i> Citoyen · connaît le blanc</span>
            <span class="legend-item"><i class="legend-dot orange"></i> Undercover · connaît le noir</span>
            <span class="legend-item"><i class="legend-dot violet"></i> M. Blanc · aucun mot</span>
          </div>
        </div>
      </aside>
    </section>`;

  document.querySelector('#player-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('#player-input');
    const name = input.value.trim();
    if (!name) return input.focus();
    if (state.players.length >= 12) {
      state.error = 'Une partie peut accueillir jusqu’à 12 joueurs.';
    } else if (state.players.some((player) => player.name.toLocaleLowerCase('fr') === name.toLocaleLowerCase('fr'))) {
      state.error = 'Chaque joueur doit avoir un prénom différent.';
    } else {
      state.players.push({ id: state.nextId++, name });
      state.error = '';
    }
    renderSetup();
    document.querySelector('#player-input').focus();
  });
  document.querySelectorAll('[data-remove-player]').forEach((button) => button.addEventListener('click', () => {
    state.players = state.players.filter((player) => player.id !== Number(button.dataset.removePlayer));
    state.error = '';
    renderSetup();
  }));
  document.querySelector('#undercover-count').addEventListener('change', (event) => {
    state.undercoverCount = Number(event.target.value);
    renderSetup();
  });
  document.querySelector('#include-white').addEventListener('change', (event) => {
    state.includeWhite = event.target.value === 'yes';
    renderSetup();
  });
  document.querySelector('#category-select').addEventListener('change', (event) => {
    state.category = event.target.value;
    renderSetup();
  });
  document.querySelector('#custom-login-button')?.addEventListener('click', openAccountDialog);
  document.querySelector('#include-custom-pairs')?.addEventListener('change', (event) => {
    state.includeCustomWords = event.target.checked;
    if (!state.includeCustomWords && state.category !== 'Toutes' && !WORD_PAIRS.some((pair) => pair.category === state.category)) {
      state.category = 'Toutes';
    }
    renderSetup();
  });
  document.querySelector('#custom-word-form')?.addEventListener('submit', saveCustomWord);
  document.querySelectorAll('[data-delete-pair]').forEach((button) => button.addEventListener('click', () => deleteCustomWord(button.dataset.deletePair)));
  document.querySelector('.custom-word-details')?.addEventListener('toggle', (event) => {
    state.customDetailsOpen = event.currentTarget.open;
  });
  document.querySelector('#start-game').addEventListener('click', startGame);
}

function startGame() {
  const specialRoles = state.undercoverCount + Number(state.includeWhite);
  if (state.players.length < 3) {
    state.error = 'Il faut au moins 3 joueurs pour lancer la partie.';
    return renderSetup();
  }
  if (state.players.length - specialRoles < 2) {
    state.error = 'Gardez au moins 2 citoyens dans la partie.';
    return renderSetup();
  }
  const pairs = getSelectableWordPairs();
  if (!pairs.length) {
    state.error = 'Aucune paire disponible dans ce thème. Ajoute des mots ou choisis un autre thème.';
    return renderSetup();
  }
  const pair = drawWordPair(pairs);
  const roles = [
    ...Array(state.undercoverCount).fill('undercover'),
    ...(state.includeWhite ? ['white'] : []),
    ...Array(state.players.length - specialRoles).fill('citizen')
  ];
  const assignedRoles = shuffle(roles);
  const whiteWord = Math.random() < .5 ? pair.white : pair.black;
  state.game = {
    pair, whiteWord, players: state.players.map((player, index) => ({
      ...player, role: assignedRoles[index], word: assignedRoles[index] === 'citizen'
        ? whiteWord
        : assignedRoles[index] === 'undercover' ? (whiteWord === pair.white ? pair.black : pair.white) : null,
      alive: true
    })),
    revealIndex: 0, round: 1, timerEnabled: document.querySelector('#timer-toggle').checked,
    winner: null, pendingWhiteGuess: null, manualVote: false,
    pointsAwarded: false, lastAwards: []
  };
  state.phase = 'reveal';
  state.error = '';
  render();
}

function renderProgress(active) {
  return `<div class="game-progress" aria-label="Étape ${active} sur 4">${[1, 2, 3, 4].map((step) => `<i class="progress-segment ${step <= active ? 'active' : ''}"></i>`).join('')}</div>`;
}
function renderGameTop(active, label) {
  return `<div class="game-top"><span class="section-kicker">${escapeHTML(label)}</span>${renderProgress(active)}</div>`;
}
function roleInfo(role) {
  if (role === 'undercover') return { label: 'Undercover · mot noir', className: 'undercover' };
  if (role === 'white') return { label: 'Monsieur Blanc · sans mot', className: 'white' };
  return { label: 'Citoyen · mot blanc', className: '' };
}
function renderReveal() {
  const player = state.game.players[state.game.revealIndex];
  if (!player) {
    state.phase = 'discussion';
    return render();
  }
  const role = roleInfo(player.role);
  return `
    <div class="game-wrap">
      ${renderGameTop(1, 'Distribution secrète')}
      <section class="card game-card">
        <span class="eyebrow">À l’abri des regards</span>
        <h1 class="game-title">${state.game.revealIndex === 0 ? 'Chacun son tour.' : 'Passe le téléphone.'}</h1>
        <p class="game-subtitle">Seul ${escapeHTML(player.name)} doit regarder l’écran.<br>Les autres, on ferme les yeux.</p>
        <div class="reveal-player"><span class="player-avatar">${escapeHTML(initials(player.name))}</span><span>À toi, <strong>${escapeHTML(player.name)}</strong></span></div>
        <div class="secret-box ${state.game.secretVisible ? '' : 'hidden'}">
          ${state.game.secretVisible
            ? `<span class="secret-role ${role.className}">${role.label}</span>${player.word ? `<strong class="secret-word">${escapeHTML(player.word)}</strong>` : `<strong class="secret-no-word">Tu n’as pas de mot.</strong>`}<span class="secret-caption">${player.word ? 'Observe la nuance. Ne la montre à personne.' : 'Invente-toi un rôle avant les autres.'}</span>`
            : `<span class="secret-role">Secret de jeu</span><strong class="secret-word">••••••</strong><span class="secret-caption">Appuie pour découvrir ton rôle.</span>`}
        </div>
        <div class="game-actions">
          ${state.game.secretVisible
            ? `<button class="button button-primary" id="next-player">${state.game.revealIndex === state.game.players.length - 1 ? 'Tout le monde est prêt' : 'J’ai mémorisé, suivant'} <span aria-hidden="true">→</span></button>`
            : `<button class="button button-primary" id="show-secret">Découvrir mon rôle</button>`}
        </div>
        <p class="privacy-note">Ne partage pas ton écran · ${state.game.revealIndex + 1} / ${state.game.players.length}</p>
      </section>
    </div>`;
}
function renderDiscussion() {
  const citizens = alivePlayers().filter((player) => player.role === 'citizen').length;
  const undercovers = alivePlayers().filter((player) => player.role === 'undercover').length;
  const remaining = alivePlayers();
  return `
    <div class="game-wrap">
      ${renderGameTop(2, `Manche ${state.game.round} · Discussion`)}
      <section class="card game-card">
        <span class="eyebrow">Les yeux dans les yeux</span>
        <h1 class="game-title">Un indice chacun.<br>Pas un mot de trop.</h1>
        <p class="game-subtitle">À tour de rôle, donnez un indice sur votre mot. Soyez assez précis pour convaincre, assez flou pour survivre.</p>
        ${state.game.timerEnabled ? `<div class="timer-display" id="timer-display">${formatTime(state.seconds)}</div><p class="timer-caption">${state.seconds === 90 ? 'La discussion commence maintenant.' : 'Prenez le temps de vous convaincre.'}</p>` : ''}
        <div class="round-info">
          <div class="info-tile"><strong>${remaining.length}</strong><span>Encore en jeu</span></div>
          <div class="info-tile"><strong>${citizens}</strong><span>Citoyens</span></div>
          <div class="info-tile"><strong>${undercovers}</strong><span>Undercover</span></div>
        </div>
        <div class="discussion-list">${remaining.map((player) => `
          <div class="alive-player"><span class="player-avatar">${escapeHTML(initials(player.name))}</span><span>${escapeHTML(player.name)}</span><span class="alive-mark">En jeu</span></div>`).join('')}
        </div>
        <div class="game-actions">
          ${state.game.timerEnabled ? `<button class="button button-secondary" id="timer-control">${state.game.timerRunning ? 'Pause' : state.seconds === 90 ? 'Lancer le chrono' : 'Reprendre'}</button>` : ''}
          <button class="button button-primary" id="go-vote">Passer au vote <span aria-hidden="true">→</span></button>
        </div>
      </section>
    </div>`;
}
function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
function renderVote() {
  const players = alivePlayers();
  return `
    <div class="game-wrap">
      ${renderGameTop(3, `Manche ${state.game.round} · Vote`)}
      <section class="card game-card">
        <span class="eyebrow">Le moment de vérité</span>
        <h1 class="game-title">Qui est désigné ?</h1>
        <p class="game-subtitle">Comptez les voix autour de la table, puis touchez le nom de la personne qui a reçu le plus de votes.</p>
        <div class="vote-list">${players.map((player) => `
          <button class="vote-player-button" data-select-target="${player.id}">
            <span class="player-avatar">${escapeHTML(initials(player.name))}</span>
            <span class="vote-name">${escapeHTML(player.name)}</span><span class="vote-arrow" aria-hidden="true">→</span>
          </button>`).join('')}
        </div>
        <div class="game-actions">
          <button class="button button-quiet" id="back-discussion">Encore discuter</button>
          <button class="button button-secondary tie-button" id="record-tie">Égalité, personne ne sort</button>
        </div>
      </section>
    </div>`;
}
function renderResultsView(banner) {
  const players = state.game.manualVote ? [] : state.game.players.filter((player) => state.game.lastVoteCounts.has(player.id));
  const results = players.length ? `<div class="result-list">${players.sort((a, b) => state.game.lastVoteCounts.get(b.id) - state.game.lastVoteCounts.get(a.id)).map((player) => `
    <div class="result-row ${!player.alive ? 'eliminated' : ''}"><span class="player-avatar">${escapeHTML(initials(player.name))}</span><span class="vote-name">${escapeHTML(player.name)}</span><span class="vote-count">${state.game.lastVoteCounts.get(player.id)} vote${state.game.lastVoteCounts.get(player.id) === 1 ? '' : 's'}</span></div>`).join('')}</div>` : '';
  const hasEliminatedPlayer = state.game.players.some((player) => !player.alive);
  const nextButton = state.game.winner ? 'Voir le résultat' : state.game.pendingWhiteGuess ? 'Monsieur Blanc, à toi' : state.game.lastTied ? 'Nouvelle discussion' : 'Continuer la partie';
  return `
    <div class="game-wrap">
      ${renderGameTop(4, `Manche ${state.game.round} · Résultat`)}
      <section class="card game-card">
        <span class="eyebrow">${state.game.lastTied ? 'Vote à égalité' : 'La personne est éliminée'}</span>
        <h1 class="game-title">${state.game.lastTied ? 'Personne ne sort cette manche.' : 'Le verdict est tombé.'}</h1>
        <p class="game-subtitle">${state.game.manualVote ? 'Le vote a été compté autour de la table. La partie reprend quand vous êtes prêts.' : 'Les votes parlent. À vous de voir s’ils disent vrai.'}</p>
        ${results}
        ${banner}
        <div class="game-actions" style="margin-top:19px">
          ${hasEliminatedPlayer ? '<button class="button button-secondary" id="open-ghost">Mode fantôme · voir les mots</button>' : ''}
          <button class="button button-primary" id="next-round">${nextButton} <span aria-hidden="true">→</span></button>
        </div>
      </section>
    </div>`;
}
function checkWinner() {
  const living = alivePlayers();
  const undercoverCount = living.filter((player) => player.role === 'undercover').length;
  const citizenCount = living.filter((player) => player.role === 'citizen').length;
  if (undercoverCount === 0) state.game.winner = 'citizen';
  else if (undercoverCount >= citizenCount) state.game.winner = 'undercover';
}
function renderWhiteGuess() {
  const player = state.game.pendingWhiteGuess;
  return `
    <div class="game-wrap"><section class="card game-card">
      <span class="eyebrow">Dernière chance</span>
      <h1 class="game-title">Monsieur Blanc, une intuition ?</h1>
      <p class="game-subtitle">${escapeHTML(player.name)}, tu as survécu sans aucun mot. Tente de deviner le mot des citoyens pour voler la victoire.</p>
      <form class="guess-form" id="guess-form">
        <input class="text-input" id="guess-input" maxlength="40" autocomplete="off" placeholder="Le mot blanc…" aria-label="Votre supposition">
        <button class="button button-primary">Deviner</button>
      </form>
      <button class="button button-quiet" id="skip-guess" style="margin-top:12px">Je passe</button>
    </section></div>`;
}
function renderGhost() {
  const playerDetails = state.game.players.map((player) => {
    const role = roleInfo(player.role);
    return `<div class="ghost-player">
      <span class="player-avatar">${escapeHTML(initials(player.name))}</span>
      <span class="ghost-player-name">${escapeHTML(player.name)}<span class="ghost-role">${role.label}</span></span>
      <strong class="ghost-word ${player.word ? '' : 'no-word'}">${player.word ? escapeHTML(player.word) : 'Aucun mot'}</strong>
    </div>`;
  }).join('');
  return `
    <div class="game-wrap">
      <section class="card game-card">
        <span class="eyebrow">Mode fantôme</span>
        <h1 class="game-title">${state.game.ghostVisible ? 'Les cartes sont sur table.' : 'La partie continue sans toi.'}</h1>
        <p class="game-subtitle">Réservé aux joueurs éliminés. Passe le téléphone à l’écart : le tableau révèle les rôles et les mots de tout le monde.</p>
        ${state.game.ghostVisible
          ? `<div class="ghost-list">${playerDetails}</div>`
          : '<div class="ghost-intro">Attention : cette action dévoile aussi le mot noir des Undercover. Ne montre pas l’écran aux joueurs encore en jeu.</div>'}
        <div class="game-actions">
          ${state.game.ghostVisible
            ? '<button class="button button-primary" id="close-ghost">Retour à la partie</button>'
            : '<button class="button button-primary" id="reveal-ghost">Je suis éliminé·e, révéler</button><button class="button button-quiet" id="close-ghost">Annuler</button>'}
        </div>
      </section>
    </div>`;
}
function renderWinner() {
  awardPoints();
  const title = state.game.winner === 'citizen' ? 'La vérité a éclaté.' : state.game.winner === 'undercover' ? 'Les imposteurs gagnent.' : 'Bien joué, Monsieur Blanc.';
  const message = state.game.winner === 'citizen' ? 'Tous les intrus ont été démasqués. Les citoyens remportent la partie.' : state.game.winner === 'undercover' ? 'Les Undercover sont désormais aussi nombreux que les citoyens.' : 'Tu as trouvé le mot des citoyens et volé la victoire.';
  const leaderboard = Object.values(state.scores).sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, 'fr'));
  const awards = (state.game.lastAwards || []).map((award) => `
    <div class="score-row"><span>${escapeHTML(award.name)}</span><span class="score-points">+${award.points} pts</span><span class="score-total">${award.total} au total</span></div>`).join('');
  const ranking = leaderboard.slice(0, 5).map((score, index) => `
    <div class="score-row"><span>${index + 1}. ${escapeHTML(score.name)}</span><span class="score-points">${score.points} pts</span></div>`).join('');
  const playerRows = state.game.players.map((player) => {
    const role = roleInfo(player.role);
    return `<div class="alive-player"><span class="player-avatar">${escapeHTML(initials(player.name))}</span><span>${escapeHTML(player.name)}</span><span class="alive-mark" style="color:${player.role === 'undercover' ? 'var(--orange)' : player.role === 'white' ? 'var(--violet)' : 'var(--lime)'}">${role.label.split(' · ')[0]}</span></div>`;
  }).join('');
  return `<div class="game-wrap"><section class="card game-card">
    <div class="winner-mark">✳</div><span class="eyebrow">Fin de partie</span><h1 class="game-title">${title}</h1><p class="game-subtitle">${message}</p>
    <span class="mini-label" style="color:var(--muted)">Le mot blanc était</span><br><span class="winner-word">${escapeHTML(state.game.whiteWord)}</span>
    <div class="result-list">${playerRows}</div>
    <div class="score-panel"><div class="score-heading">Points gagnés cette partie</div>${awards || '<div class="score-row">Aucun point attribué.</div>'}</div>
    <div class="score-panel"><div class="score-heading">Classement · cet appareil</div>${ranking || '<div class="score-row">Aucun score enregistré.</div>'}</div>
    <div class="game-actions">
      <button class="button button-secondary" id="open-ghost">Mode fantôme · voir les mots</button>
      <button class="button button-primary" id="new-game">Nouvelle partie <span aria-hidden="true">→</span></button>
    </div>
  </section></div>`;
}
function render() {
  if (state.phase === 'setup') return renderSetup();
  if (state.phase === 'reveal') app.innerHTML = renderReveal();
  if (state.phase === 'discussion') app.innerHTML = renderDiscussion();
  if (state.phase === 'vote') app.innerHTML = renderVote();
  if (state.phase === 'results') app.innerHTML = renderResultsView(state.game.lastBanner || '');
  if (state.phase === 'white-guess') app.innerHTML = renderWhiteGuess();
  if (state.phase === 'ghost') app.innerHTML = renderGhost();
  if (state.phase === 'winner') app.innerHTML = renderWinner();

  document.querySelector('#show-secret')?.addEventListener('click', () => { state.game.secretVisible = true; render(); });
  document.querySelector('#next-player')?.addEventListener('click', () => {
    state.game.secretVisible = false;
    state.game.revealIndex++;
    render();
  });
  document.querySelector('#timer-control')?.addEventListener('click', toggleTimer);
  document.querySelector('#go-vote')?.addEventListener('click', () => { stopTimer(); state.phase = 'vote'; render(); });
  document.querySelector('#back-discussion')?.addEventListener('click', () => { state.phase = 'discussion'; render(); });
  document.querySelectorAll('[data-select-target]').forEach((button) => button.addEventListener('click', () => {
    const target = playerById(button.dataset.selectTarget);
    if (!target || !target.alive) return;
    state.game.selectedTargetId = target.id;
    document.querySelector('#elimination-title').textContent = `Éliminer ${target.name} ?`;
    document.querySelector('#elimination-copy').textContent = `Voulez-vous vraiment éliminer ${target.name} ? Cette décision révélera son rôle.`;
    document.querySelector('#elimination-dialog').showModal();
  }));
  document.querySelector('#record-tie')?.addEventListener('click', () => {
    state.game.manualVote = true;
    state.game.lastTied = true;
    state.game.lastVoteCounts = new Map();
    state.game.lastBanner = '<div class="elimination-banner">Égalité annoncée. Personne ne quitte la partie cette manche.</div>';
    state.phase = 'results';
    render();
  });
  document.querySelector('#open-ghost')?.addEventListener('click', () => {
    state.game.ghostReturnPhase = state.phase;
    state.game.ghostVisible = false;
    state.phase = 'ghost';
    render();
  });
  document.querySelector('#reveal-ghost')?.addEventListener('click', () => {
    state.game.ghostVisible = true;
    render();
  });
  document.querySelector('#close-ghost')?.addEventListener('click', () => {
    state.game.ghostVisible = false;
    state.phase = state.game.ghostReturnPhase || 'results';
    render();
  });
  document.querySelector('#next-round')?.addEventListener('click', () => {
    if (state.game.pendingWhiteGuess) state.phase = 'white-guess';
    else if (state.game.winner) state.phase = 'winner';
    else {
      state.game.round++;
      state.seconds = 90;
      state.phase = 'discussion';
    }
    render();
  });
  document.querySelector('#guess-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const guess = document.querySelector('#guess-input').value.trim().toLocaleLowerCase('fr');
    const answer = state.game.whiteWord.toLocaleLowerCase('fr');
    if (guess && guess.normalize('NFD').replace(/[\u0300-\u036f]/g, '') === answer.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) state.game.winner = 'white';
    else checkWinner();
    state.game.pendingWhiteGuess = null;
    state.phase = state.game.winner ? 'winner' : 'discussion';
    if (!state.game.winner) { state.game.round++; state.seconds = 90; }
    render();
  });
  document.querySelector('#skip-guess')?.addEventListener('click', () => {
    state.game.pendingWhiteGuess = null;
    state.phase = state.game.winner ? 'winner' : 'discussion';
    if (!state.game.winner) { state.game.round++; state.seconds = 90; }
    render();
  });
  document.querySelector('#new-game')?.addEventListener('click', () => {
    stopTimer();
    state.phase = 'setup';
    state.game = null;
    state.error = '';
    render();
  });
}
function toggleTimer() {
  if (state.game.timerRunning) {
    stopTimer();
    render();
    return;
  }
  state.game.timerRunning = true;
  state.game.timer = window.setInterval(() => {
    state.seconds--;
    if (state.seconds <= 0) {
      state.seconds = 0;
      stopTimer();
      render();
      return;
    }
    const display = document.querySelector('#timer-display');
    if (display) display.textContent = formatTime(state.seconds);
  }, 1000);
  render();
}
function stopTimer() {
  if (state.game?.timer) window.clearInterval(state.game.timer);
  if (state.game) state.game.timerRunning = false;
}
document.querySelector('#confirm-elimination').addEventListener('click', () => {
  if (!state.game) return;
  const target = playerById(state.game.selectedTargetId);
  const dialog = document.querySelector('#elimination-dialog');
  if (!target || !target.alive) {
    dialog.close();
    return;
  }
  dialog.close();
  target.alive = false;
  state.game.pendingWhiteGuess = target.role === 'white' ? target : null;
  state.game.manualVote = true;
  state.game.lastTied = false;
  state.game.lastVoteCounts = new Map();
  const roleReveal = target.role === 'undercover' ? 'C’était un Undercover.'
    : target.role === 'white' ? 'C’était Monsieur Blanc.' : 'C’était un citoyen.';
  state.game.lastBanner = `<div class="elimination-banner"><strong>${escapeHTML(target.name)}</strong> quitte la partie. ${roleReveal}</div>`;
  checkWinner();
  state.phase = 'results';
  render();
});
document.querySelector('#account-button').addEventListener('click', openAccountDialog);
document.querySelector('#account-close').addEventListener('click', () => document.querySelector('#account-dialog').close());
document.querySelector('#help-button').addEventListener('click', () => document.querySelector('#rules-dialog').showModal());
render();
initializeCloud();
