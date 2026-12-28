-- Datos iniciales: los 50 productos de la versión original (src/data/productDataBase.json)
insert into public.categories (id, name, slug, icon) values
 (1,'Juegos','juegos','gamepad-2'),(2,'Periféricos','perifericos','mouse'),(3,'Gift Cards','gift-cards','gift'),
 (4,'Consolas','consolas','joystick'),(5,'Notebooks','notebooks','laptop'),(6,'Accesorios','accesorios','headphones');
insert into public.product_states (id, code, label) values (1,'normal','Normal'),(2,'new','Nuevo'),(3,'sale','En oferta');

insert into public.products (id, name, slug, description, price, discount, category_id, state_id, image) values
(1,'FIFA 23','fifa-23','Disfruta de la tecnología HyperMotion2 de nueva generación, el fútbol de clubes femenino, la FIFA World Cup™ masculina y femenina, función de juego cruzado y mucho más.',25999,0,1,1,'/images/products/1677359091729_products_.webp'),
(2,'NBA2K23 PS4','nba2k23-ps4','NBA 2K23 es un videojuego de baloncesto de 2022 desarrollado por Visual Concepts y publicado por 2K Sports, basado en la Asociación Nacional de Baloncesto',23000,0,1,1,'/images/products/item2.webp'),
(3,'Ghost Of Tsushima PS4','ghost-of-tsushima-ps4','Con este juego de Ghost of Tsushima vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',15000,25,1,3,'/images/products/item3.webp'),
(4,'The King Of Fighters Xv','the-king-of-fighters-xv','Con este juego de The King of Fighters vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',15000,25,1,3,'/images/products/item4.webp'),
(5,'One Piece Odyssey','one-piece-odyssey','Con este juego de One Piece vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',24999,0,1,2,'/images/products/item5.webp'),
(6,'Dragon Ball The Breakers Special Edition Ps4','dragon-ball-the-breakers-special-edition-ps4','Con este juego de Dragon Ball vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',20000,5,1,3,'/images/products/item6.webp'),
(7,'Resident Evil Village Gold Edition','resident-evil-village-gold-edition','Con este juego de Resident Evil vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',24999,0,1,2,'/images/products/item7.webp'),
(8,'DEATH STRANDING DIRECTOR''S CUT','death-stranding-director-s-cut','Remasterizado para PlayStation 5. Experimenta más acción de personajes, historias extendidas a través de nuevas misiones y un Sistema social de hebras exclusivo para conectarte con otros jugadores del mundo',19999,0,1,2,'/images/products/item8.webp'),
(9,'Digimon Survive Standard Edition','digimon-survive-standard-edition','Con este juego de Digimon vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',15000,0,1,2,'/images/products/item18.webp'),
(10,'Naruto Shippuden Ultimate Ninja Storm Trilogy Ps4','naruto-shippuden-ultimate-ninja-storm-trilogy-ps4','Juego Naruto Shippuden: Incluye las ediciones remasterizadas HD:Naruto: Ultimate Ninja StormNaruto: Ultimate Ninja Storm 2.Naruto: Ultimate Ninja Storm 3 Full Burst',12999,0,1,2,'/images/products/item10.webp'),
(11,'Heavy Rain + Beyond Two Souls Ps4','heavy-rain-beyond-two-souls-ps4','Beyond para PS4 es una aventura gráfica que nos contará la historia durante quince años de la complicada vida de Jodie Holmes (interpretada por la actriz Ellen Page), desde la infancia a la madurez, siempre acompañada de una presencia, un espíritu qué no sabemos quién es, ni por qué se mantiene a su lado, pero que la ayudara.',14999,5,1,3,'/images/products/item17.webp'),
(12,'Call Of Duty Modern Warfare Remastered Ps4','call-of-duty-modern-warfare-remastered-ps4','Call of Duty: Modern Warfare Remastered lleva a la generación de PlayStation 4, Xbox One y de los PCs de la actualidad el exitoso videojuego de acción bélica en primera persona que supuso el salto a la era moderna de una franquicia que, hasta la fecha, se conocía por estar ambientada en la Segunda Guerra Mundial. Con la campaña y 10 mapas multijugador, los jugadores pueden rememorar una contemporánea guerra en un ficticio conflicto ambientado en Oriente Medio y otros lugares de Europa',14999,0,1,2,'/images/products/item11.webp'),
(13,'Fallout 76 Standard Edition','fallout-76-standard-edition','Con este juego de Fallout vas a disfrutar de horas de diversión y de nuevos desafíos que te permitirán mejorar como gamer.',12999,5,1,3,'/images/products/item12.webp'),
(14,'Apple MacBook Air A2337','apple-macbook-air-a2337','La notebook más delgada y ligera de Apple viene con los superpoderes del chip M1. Termina todos tus proyectos mucho más rápido con el CPU de 8 núcleos y disfruta como nunca antes de apps y juegos con gráficos avanzados gracias al GPU de hasta 8 núcleos.',688999,5,5,3,'/images/products/note1.webp'),
(15,'Dell G15-RE-A975GRY-PUS','dell-g15-re-a975gry-pus','Potencie sus habilidades con la nueva Dell G15 Ryzen Edition. Especialmente diseñada para jugadores exigentes, esta laptop gamer tiene una pantalla de 15.6 pulgadas con una tasa de refresco de 120 Hz, procesador AMD de la serie 5000, gráficos Nvidia GeForce y tecnología Game Shift.

Caracteristicas:

MICROPROCESADOR RYZEN 7 5800H
PLACA DE VIDEO GEFORCE 3050Ti RTX
MEMORIA 8GB DDR4
DISCO 512GB SSD
PANTALLA 15.6" FHD 120Hz
SISTEMA OPERATIVO WIN 11 HOME
PUERTOS HDMI x1 / ETHERNET x1 / USB x4
COLOR PHANTOM GREY
TECLADO EN INGLES',410000,5,5,3,'/images/products/note2.webp'),
(16,'HP Victus Gaming','hp-victus-gaming','Alimentada por la nueva generación de gráficos NVIDIA® GeForce GTX™ y procesador Intel® Core™, la laptop gaming Victus tiene todo lo que necesitas para jugar y gestionar tus tareas diarias respetando el medio ambiente gracias a los materiales reciclados que integra.



Caracteristicas:


MICROPROCESADOR Ryzen 7 5800
PLACA DE VIDEO GEFORCE 3050 RTX
MEMORIA 16GB DDR4
DISCO 512GB SSD
PANTALLA 16.1" FHD 60Hz
SISTEMA OPERATIVO WIN 11 HOME
PUERTOS 3.5MM JACK x1 / HDMI 2.1 x1 / USB 3.0 x4 / LAN x1 / DISPLAY PORT x1
COLOR NEGRO
TECLADO EN INGLES',415000,10,5,3,'/images/products/note3.webp'),
(17,'Acer NH.Q7MAA Nitro 5','acer-nh-q7maa-nitro-5','Los procesadores Intel® Core™ te ofrecen un rendimiento superior para gaming y proporcionan la flexibilidad para realizar múltiples tareas sin problemas. La innovadora arquitectura nueva se adapta al núcleo correcto de la carga de trabajo adecuada, por lo que las tareas en segundo plano no interrumpirán tu sesión de juegos, y te da la libertad de chatear, navegar, transmitir, editar, grabar y reproducir sin ningún problema.',265000,7,5,3,'/images/products/note4.webp'),
(18,'Lenovo Legion 5','lenovo-legion-5','Caracteristicas: 
PROCESADOR
Marca: AMD / Modelo: Ryzen 7 5800H
Núcleos: 8/16 / Frecuencia: 4.40 GHz

GRÁFICOS
Marca: nVidia / Modelo: GeForce RTX 3060 6Gb

MEMORIA
Capacidad: 16GB 3200Mhz (2x8GB)  / Tipo: DDR4 SODIMM
Expansión: No

ALMACENAMIENTO
Capacidad: 512Gb NVME / Clase: NVME SSD
Puerto M2: Si

PANTALLA
Tamaño: 15.6 / Resolución: 1920x1080 165Hz IPS G-Sync

CONECTIVIDAD
WiFi: Si, AX / Bluetooth: Si, 5.1
HDMI: Si / Red: Si
USB Type A: 4 / USB Type C: 2
Grabadora DVD: No / Lector Memorias: Si

SISTEMA OPERATIVO
OS: Windows 11 Home

OTRAS ESPECIFICACIONES
Color: Phantom Blue (Arriba), Shadow Black (Abajo) / WebCam: Si, HD
Teclado: Español RGB / Pad Numérico: Si
Dimensiones: 26.06cm Profundidad, 36.25cm Ancho, 2.57cm Alto
Batería: 60 Wh / Garantía: 12 Meses Lenovo Oficial
Peso: 2.40Kg / Modelo: 82JU00ENAR',640000,0,5,2,'/images/products/note5.webp'),
(19,'MSI GEFORCE NVIDIA RTX 3080Ti','msi-geforce-nvidia-rtx-3080ti','La última iteración de la serie GAMING emblemática de MSI una vez más ofrece alto desempeño, bajo ruido y una estética que los gamers han llegado a reconocer y confiar. Ahora tú también puedes disfrutar de tus juegos favoritos con una tarjeta gráfica poderosa que se mantiene fría y silenciosa. Justo como te gusta',378000,10,2,3,'/images/products/nuevo10.webp'),
(20,'PS5 Consola Edición GOD Digital','ps5-consola-edicion-god-digital','Play Has No Limits 
Experimentá una carga increíblemente rápida con un SSD de ultra alta velocidad, inmersión más profunda con soporte para retroalimentación háptica, disparadores adaptativos y audio 3D, y una nueva generación de increíbles juegos de PlayStation®.
incluye juego God of War Ragnarok',327000,0,4,2,'/images/products/nuevo2.webp'),
(21,'PSN Gift Card 10 usd Región USA','psn-gift-card-10-usd-region-usa','Solo digital. Se entrega el codigo para jugar en tu cuenta personal. Evitá comprar cuentas, es ilegal y te estafan.',5244,0,3,1,'/images/products/card10usa.webp'),
(22,'PSN Gift Card 100 usd Región USA','psn-gift-card-100-usd-region-usa','Solo digital. Se entrega el codigo para jugar en tu cuenta personal. Evitá comprar cuentas, es ilegal y te estafan.',45600,0,3,1,'/images/products/card100usa.webp'),
(23,'PSN Gift Card 50 usd Región ARG','psn-gift-card-50-usd-region-arg','Tarjeta PSN de saldo para el store Argentino.
Entrega inmediata.',22000,0,3,1,'/images/products/card50arg.webp'),
(24,'PS4 Joystick Dualshock 4 white','ps4-joystick-dualshock-4-white','joystick
control
gamepad
jostin',21000,0,4,1,'/images/products/play6.webp'),
(25,'Asus Notebook Gamer Tuf Dash','asus-notebook-gamer-tuf-dash','Diseñado para juegos serios y durabilidad en el mundo real, TUF Gaming es una computadora portátil para juegos que puede llevarte a la victoria.',409999,0,5,1,'/images/products/note11.webp'),
(26,'Asus Tuf Dash','asus-tuf-dash','MICROPROCESADOR INTEL i7-12650H
PLACA DE VIDEO GEFORCE 3070 RTX
MEMORIA 16GB DDR5
DISCO 512GB SSD
PANTALLA 15.6" 144Hz
SISTEMA OPERATIVO WIN 11 HOME
COLOR BLACK
TECLADO EN INGLES',590000,0,5,2,'/images/products/note12.webp'),
(27,'PS5 + Fifa 23','ps5-fifa-23','Play Has No Limits™
Experimentá una carga increíblemente rápida con un SSD de ultra alta velocidad, inmersión más profunda con soporte para retroalimentación háptica, disparadores adaptativos y audio 3D, y una nueva generación de increíbles juegos de PlayStation®.',342000,0,4,2,'/images/products/play2.webp'),
(28,'PS5 Consola','ps5-consola','Play Has No Limits™
Experimentá una carga increíblemente rápida con un SSD de ultra alta velocidad, inmersión más profunda con soporte para retroalimentación háptica, disparadores adaptativos y audio 3D, y una nueva generación de increíbles juegos de PlayStation®.',319000,0,4,1,'/images/products/play4.webp'),
(29,'Atari Flashback Blast','atari-flashback-blast','Consola retro',6000,0,4,1,'/images/products/nuevo8.webp'),
(30,'XBOX Consola Xbox Series S','xbox-consola-xbox-series-s','Producto nuevo, en caja cerrada.',170000,0,4,1,'/images/products/oferta17.webp'),
(31,'PSN Gift Card 10 usd Región ARG','psn-gift-card-10-usd-region-arg','Tarjeta PSN de saldo para el store Argentino.
Entrega inmediata.',4560,0,3,1,'/images/products/card10arg.webp'),
(32,'PSN Gift Card 100 usd Región ARG','psn-gift-card-100-usd-region-arg','Tarjeta PSN de saldo para el store Argentino.
Entrega inmediata',43500,0,3,1,'/images/products/card100arg.webp'),
(33,'PSN Gift Card 75 usd ARG','psn-gift-card-75-usd-arg','Solo digital. Se entrega el codigo para jugar en tu cuenta personal. Evitá comprar cuentas, es ilegal y te estafan.',32000,0,3,1,'/images/products/card75arg.webp'),
(34,'PSN Gift Card 20 usd Región ARG','psn-gift-card-20-usd-region-arg','Tarjeta PSN de saldo para el store Argentino.
Entrega inmediata',9500,0,3,1,'/images/products/card20arg.webp'),
(35,'Steam Deck 256GB','steam-deck-256gb','Steam Deck es el dispositivo de juego portátil más potente y lleno de funcionalidad del mundo.',430000,0,4,2,'/images/products/play8.webp'),
(36,'Nintendo Switch Consola Oled 64gb Neon (JPN)','nintendo-switch-consola-oled-64gb-neon-jpn','La consola Nintendo Switch está diseñada para cualquier estilo de vida, transformándose rápidamente de una consola casera a una consola portátil.',210000,0,4,1,'/images/products/play9.webp'),
(37,'XBOX Series X + Joystick Blue','xbox-series-x-joystick-blue','La Xbox más rápida y potente de la historia.',306000,0,4,1,'/images/products/play10.webp'),
(38,'Nintendo Switch 64GB Neon JPN + Zelda Breath of the Wilds','nintendo-switch-64gb-neon-jpn-zelda-breath-of-the-wilds','La consola Nintendo Switch está diseñada para cualquier estilo de vida, transformándose rápidamente de una consola casera a una consola portátil.',227590,0,4,2,'/images/products/play11.webp'),
(39,'Steam Deck 64GB','steam-deck-64gb','Steam Deck es el dispositivo de juego portátil más potente y lleno de funcionalidad del mundo.',305000,15,4,3,'/images/products/play12.webp'),
(40,'Nintendo Switch Joy-Con Azul / Amarillo Neon','nintendo-switch-joy-con-azul-amarillo-neon','Tipo de control: Gamepad
Es inalámbrico: Sí
Con detección de movimiento: Sí
Con vibración: Sí
Con Bluetooth: Sí
Unidades por paquete: 2
Con touchpad: No',30000,0,4,2,'/images/products/play13.webp'),
(41,'God of War Ragnarok','god-of-war-ragnarok','Embárcate en un épico y cordial viaje mientras Kratos y Atreus luchan por aferrarse y soltar',19999,0,1,2,'/images/products/img-1679901605891.webp'),
(42,'God of War Ragnarok + Dualshock 4','god-of-war-ragnarok-dualshock-4','Embárcate en un épico y cordial viaje mientras Kratos y Atreus luchan por aferrarse y soltar',45000,20,1,3,'/images/products/img-1679901803064.webp'),
(43,'Dead space','dead-space','Dead Space es un videojuego de disparos en tercera persona con ambientación de videojuego de terror, desarrollado por EA Redwood Shores y distribuido por Electronic Arts. Es el primer título de la serie Dead Space, franquicia que incluye videojuegos, cómics y películas',20999,0,1,2,'/images/products/img-1679902224812.webp'),
(44,'PS4 Resident Evil 4 Remake','ps4-resident-evil-4-remake','Resident Evil 4 es un remake del Resident Evil 4 original del 2005.',27000,0,1,2,'/images/products/img-1679902478645.webp'),
(45,'PS5 Resident Evil 4 Remake','ps5-resident-evil-4-remake','Resident Evil 4 es un remake del Resident Evil 4 original del 2005.',28000,0,1,2,'/images/products/img-1679902586423.webp'),
(46,'PS4 Resident Evil 4','ps4-resident-evil-4','Resident Evil 4, es un videojuego de acción-aventura y disparos en tercera persona de estilo terror y supervivencia desarrollado por Capcom Production Studio 4 y distribuido por varias compañías de videojuegos',6000,15,1,3,'/images/products/img-1679902738122.webp'),
(47,'Hogwarts Legacy','hogwarts-legacy','Experimenta Hogwarts a finales del siglo XIX y decide el futuro del mundo de la hechicería',28500,0,1,2,'/images/products/img-1679903235124.webp'),
(48,'Playstation VR2 HORIZON CALL OF THE MOUNTAIN BUNDLE','playstation-vr2-horizon-call-of-the-mountain-bundle','Experimenta la nueva generación de juegos de realidad virtual con impresionantes efectos virtuales 4K HDR, juegos que definen el género y sensaciones únicas gracias al innovador casco PLaystation VR2 y al control Playstation VR2 Sense',422000,0,6,1,'/images/products/img-1679903537875.webp'),
(49,'Oculus Casco de Realidad Virtual Meta Quest 2 128gb + Resident Evil 4','oculus-casco-de-realidad-virtual-meta-quest-2-128gb-resident-evil-4','Lleva la realidad virtual tu Quest 2 ligero y portátil dondequiera que vayas en el mundo real',250000,20,6,3,'/images/products/img-1679903655020.webp'),
(50,'Metroid Prime Remastered','metroid-prime-remastered','Colócate detrás del visor de la cazarrecompensas intergaláctica Samus Aran en esta aclamada aventura con perspectiva de primera persona',19999,0,1,2,'/images/products/img-1679903901812.webp');
select setval(pg_get_serial_sequence('public.products','id'), (select max(id) from public.products));
insert into public.product_images (product_id, url, position) values
(1,'/images/products/img-1679600240532.webp',0),
(1,'/images/products/img-1679600240530.webp',1),
(1,'/images/products/img-1679600240531.webp',2),
(2,'/images/products/img-1679602776061.webp',0),
(2,'/images/products/img-1679602776063.webp',1),
(2,'/images/products/img-1679602776070.webp',2),
(3,'/images/products/img-1679603156202.webp',0),
(3,'/images/products/img-1679603156203.webp',1),
(3,'/images/products/img-1679603156204.webp',2),
(4,'/images/products/img-1679603293326.webp',0),
(4,'/images/products/img-1679603293327.webp',1),
(4,'/images/products/img-1679603293333.webp',2),
(4,'/images/products/img-1679603293341.webp',3),
(5,'/images/products/img-1679604023559.webp',0),
(5,'/images/products/img-1679604023563.webp',1),
(5,'/images/products/img-1679604023564.webp',2),
(5,'/images/products/img-1679604023571.webp',3),
(6,'/images/products/img-1679604220525.webp',0),
(6,'/images/products/img-1679604220489.webp',1),
(6,'/images/products/img-1679604220490.webp',2),
(7,'/images/products/img-1679604480605.webp',0),
(7,'/images/products/img-1679604480612.webp',1),
(7,'/images/products/img-1679604480614.webp',2),
(7,'/images/products/img-1679604480621.webp',3),
(8,'/images/products/img-1679604652356.webp',0),
(8,'/images/products/img-1679604652357.webp',1),
(8,'/images/products/img-1679604652358.webp',2),
(9,'/images/products/img-1679604932365.webp',0),
(9,'/images/products/img-1679604932370.webp',1),
(10,'/images/products/img-1679605191489.webp',0),
(10,'/images/products/img-1679605191491.webp',1),
(10,'/images/products/img-1679605191493.webp',2),
(11,'/images/products/img-1679607511495.webp',0),
(11,'/images/products/img-1679607511491.webp',1),
(11,'/images/products/img-1679607511494.webp',2),
(12,'/images/products/img-1679607815417.webp',0),
(12,'/images/products/img-1679607815406.webp',1),
(12,'/images/products/img-1679607815414.webp',2),
(12,'/images/products/img-1679607815416.webp',3),
(13,'/images/products/img-1679608169684.webp',0),
(13,'/images/products/img-1679608169686.webp',1),
(13,'/images/products/img-1679608169694.webp',2),
(13,'/images/products/img-1679608169699.webp',3),
(14,'/images/products/img-1679609186774.webp',0),
(14,'/images/products/img-1679609186775.webp',1),
(14,'/images/products/img-1679609186776.webp',2),
(14,'/images/products/img-1679609186778.webp',3),
(15,'/images/products/img-1679609378138.webp',0),
(15,'/images/products/img-1679609378141.webp',1),
(15,'/images/products/img-1679609378147.webp',2),
(15,'/images/products/img-1679609378181.webp',3),
(16,'/images/products/img-1679609776342.webp',0),
(16,'/images/products/img-1679609776349.webp',1),
(16,'/images/products/img-1679609776350.webp',2),
(17,'/images/products/img-1679610258857.webp',0),
(17,'/images/products/img-1679610258859.webp',1),
(17,'/images/products/img-1679610258861.webp',2),
(18,'/images/products/img-1679611534655.webp',0),
(18,'/images/products/img-1679611534656.webp',1),
(18,'/images/products/img-1679611534659.webp',2),
(19,'/images/products/img-1679611804460.webp',0),
(19,'/images/products/img-1679611804461.webp',1),
(19,'/images/products/img-1679611804462.webp',2),
(20,'/images/products/img-1679611922528.webp',0),
(20,'/images/products/img-1679611922533.webp',1),
(21,'/images/products/card10usa.webp',0),
(22,'/images/products/card100usa.webp',0),
(23,'/images/products/card50arg.webp',0),
(24,'/images/products/img-1679612373813.webp',0),
(24,'/images/products/img-1679612373815.webp',1),
(24,'/images/products/img-1679612373819.webp',2),
(25,'/images/products/img-1679612531951.webp',0),
(25,'/images/products/img-1679612531922.webp',1),
(25,'/images/products/img-1679612531923.webp',2),
(25,'/images/products/img-1679612531928.webp',3),
(26,'/images/products/img-1679612776053.webp',0),
(26,'/images/products/img-1679612776138.webp',1),
(26,'/images/products/img-1679612776140.webp',2),
(26,'/images/products/img-1679612776147.webp',3),
(27,'/images/products/img-1679612981992.webp',0),
(28,'/images/products/img-1679613061744.webp',0),
(28,'/images/products/img-1679613061746.webp',1),
(29,'/images/products/img-1679614569669.webp',0),
(29,'/images/products/img-1679614569670.webp',1),
(30,'/images/products/img-1679614800074.webp',0),
(30,'/images/products/img-1679614800077.webp',1),
(31,'/images/products/card10arg.webp',0),
(32,'/images/products/card100arg.webp',0),
(33,'/images/products/card75arg.webp',0),
(34,'/images/products/card20arg.webp',0),
(35,'/images/products/img-1679615106556.webp',0),
(35,'/images/products/img-1679615106558.webp',1),
(35,'/images/products/img-1679615106560.webp',2),
(36,'/images/products/img-1679615400384.webp',0),
(36,'/images/products/img-1679615400385.webp',1),
(36,'/images/products/img-1679615400386.webp',2),
(37,'/images/products/img-1679615567261.webp',0),
(37,'/images/products/img-1679615567262.webp',1),
(38,'/images/products/img-1679615772300.webp',0),
(38,'/images/products/img-1679615772301.webp',1),
(38,'/images/products/img-1679615772319.webp',2),
(38,'/images/products/img-1679615772320.webp',3),
(39,'/images/products/img-1679615822759.webp',0),
(39,'/images/products/img-1679615822760.webp',1),
(39,'/images/products/img-1679615822761.webp',2),
(40,'/images/products/img-1679615961730.webp',0),
(40,'/images/products/img-1679615961738.webp',1),
(40,'/images/products/img-1679615961739.webp',2),
(41,'/images/products/img-1679901605893.webp',0),
(41,'/images/products/img-1679901605892.webp',1),
(42,'/images/products/img-1679901803066.webp',0),
(42,'/images/products/img-1679901803069.webp',1),
(43,'/images/products/img-1679902224813.webp',0),
(43,'/images/products/img-1679902224815.webp',1),
(44,'/images/products/img-1679902478646.webp',0),
(44,'/images/products/img-1679902478647.webp',1),
(45,'/images/products/img-1679902586424.webp',0),
(45,'/images/products/img-1679902586425.webp',1),
(45,'/images/products/img-1679902586426.webp',2),
(46,'/images/products/img-1679902738123.webp',0),
(47,'/images/products/img-1679903287837.webp',0),
(47,'/images/products/img-1679903287836.webp',1),
(48,'/images/products/img-1679903537876.webp',0),
(48,'/images/products/img-1679903537878.webp',1),
(49,'/images/products/img-1679903655020.webp',0),
(49,'/images/products/img-1679903655021.webp',1),
(49,'/images/products/img-1679903655022.webp',2),
(50,'/images/products/img-1679903951105.webp',0),
(50,'/images/products/img-1679903951106.webp',1);
insert into public.banners (image, mobile_image, title, link, position) values
('/images/banners/banner1.webp','/images/banners/bannermob1.webp','FIFA 23','/productos?q=FIFA',1),
('/images/banners/banner2.webp','/images/banners/bannermob2.webp','God of War Ragnarok','/productos?q=God%20of%20War',2),
('/images/banners/banner3.webp','/images/banners/bannermob3.webp','Consolas','/productos/consolas',3),
('/images/banners/banner4.webp','/images/banners/bannermob4.webp','Dead Space','/productos?q=Dead%20space',4),
('/images/banners/banner5.webp','/images/banners/bannermob5.webp','Gift Cards','/productos/gift-cards',5),
('/images/banners/banner12.webp','/images/banners/bannermob6.webp','Resident Evil 4','/productos?q=Resident%20Evil',6);