import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";
import { BackgroundFeature } from "~dtos/types/background.type";

export const SHELTER_OF_THE_FAITHFUL: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.SHELTER_OF_THE_FAITHFUL,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As an acolyte, you command the respect of those who share your faith, and you can perform the religious ceremonies of your deity. You and your adventuring companions can expect to receive free healing and care at a temple, shrine, or other established presence of your faith, though you must provide any material components needed for spells. Those who share your religion will support you (but only you) at a modest lifestyle.",
          "You might also have ties to a specific temple dedicated to your chosen deity or pantheon, and you have a residence there. This could be the temple where you used to serve, if you remain on good terms with it, or a temple where you have found a new home. While near your temple, you can call upon the priests for assistance, provided the assistance you ask for is not hazardous and you remain in good standing with your temple.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous êtes un acolyte et imposez donc le respect à ceux qui partagent votre foi. Vous pouvez accomplir les cérémonies religieuses liées à votre déité. Vous et vos compagnons d'aventure pouvez espérer recevoir des soins gratuits dans les temples, autels et autres endroits dédiés à la divinité que vous vénérez. Cela ne vous dispense par contre pas de fournir les ingrédients nécessaires au lancement des sorts. Ceux qui partagent votre religion peuvent aussi vous donner (mais seulement à vous) de quoi mener un train de vie modeste.",
          "Vous pouvez être lié à un temple spécifique dédié à votre déité ou votre panthéon et dans lequel vous avez un logement. Cela peut être le temple dans lequel vous officiez, si vous êtes resté en bons termes avec ses occupants, ou un temple qui est devenu votre nouvelle maison. Quand vous vous trouvez à proximité de votre temple, vous pouvez demander l'assistance des prêtres qui s'y trouvent, dans la mesure où l'aide qu'ils vous apportent ne les met pas en danger et que vous soyez en bons termes avec eux.",
        ],
      },
    ],
  },
};

export const FALSE_IDENTITY: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.FALSE_IDENTITY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have created a second identity that includes documentation, established acquaintances, and disguises that allow you to assume that persona. Additionally, you can forge documents including official papers and personal letters, as long as you have seen an example of the kind of document or the handwriting you are trying to copy.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous vous êtes créé une deuxième identité justifiée par des documents, des relations bien établies et un déguisement qui vous permet d'incarner ce mensonge. De plus, vous pouvez produire des faux, dont des papiers officiels et des lettres personnelles tant que vous avez déjà vu un exemplaire du type de document et de l'écriture que vous essayez de contrefaire.",
        ],
      },
    ],
  },
};

export const CRIMINAL_CONTACT: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.CRIMINAL_CONTACT,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have a reliable and trustworthy contact who acts as your liaison to a network of other criminals. You know how to get messages to and from your contact, even over great distances; specifically, you know the local messengers, corrupt caravan masters, and seedy sailors who can deliver messages for you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous disposez d'un contact fiable et digne de confiance qui vous sert de liaison avec un réseau d'autres criminels. Vous savez comment transmettre des messages à votre contact, même à grande distance ; vous connaissez notamment les messagers locaux, les chefs de caravanes corrompus et les marins véreux qui peuvent transmettre des messages.pour vous.",
        ],
      },
    ],
  },
};

export const BY_POPULAR_DEMAND: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.BY_POPULAR_DEMAND,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can always find a place to perform, usually in an inn or tavern but possibly with a circus, at a theater, or even in a noble's court. At such a place, you receive free lodging and food of a modest or comfortable standard (depending on the quality of the establishment), as long as you perform each night. In addition, your performance makes you something of a local figure. When strangers recognize you in a town where you have performed, they typically take a liking to you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous trouvez toujours un endroit où vous produire, généralement dans une auberge ou une taverne mais aussi, éventuellement, dans un cirque, un théâtre ou même à la cour d'un noble. Là, vous êtes nourri et logé gratuitement (avec des moyens modestes ou dans le confort, selon la qualité de l'établissement) tant que vous donnez une représentation chaque soir. De plus, ces représentations font de vous une sorte de personnalité publique. Quand des étrangers vous reconnaissent dans une ville où vous êtes monté sur scène, ils se montrent généralement sympathiques.",
        ],
      },
    ],
  },
};

export const RUSTIC_HOSPITALITY: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.RUSTIC_HOSPITALITY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Since you come from the ranks of the common folk, you fit in among them with ease. You can find a place to hide, rest, or recuperate among other commoners, unless you have shown yourself to be a danger to them. They will shield you from the law or anyone else searching for you, though they will not risk their lives for you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Étant issu du peuple, vous vous intégrez facilement à lui. Vous pouvez trouver refuge, vous reposer ou récupérer parmi d'autres roturiers, à moins que vous ne vous soyez montré dangereux pour eux. Ils vous protégeront de la loi ou de quiconque vous recherche, mais ils ne risqueront pas leur vie pour vous.",
        ],
      },
    ],
  },
};

export const GUILD_MEMBERSHIP: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.GUILD_MEMBERSHIP,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As an established and respected member of a guild, you can rely on certain benefits that membership provides. Your fellow guild members will provide you with lodging and food if necessary, and pay for your funeral if needed. In some cities and towns, a guildhall offers a central place to meet other members of your profession, which can be a good place to meet potential patrons, allies, or hirelings.",
          "Guilds often wield tremendous political power. If you are accused of a crime, your guild will support you if a good case can be made for your innocence or the crime is justifiable. You can also gain access to powerful political figures through the guild, if you are a member in good standing. Such connections might require the donation of money or magic items to the guild's coffers.",
          "You must pay dues of 5GP per month to the guild. If you miss payments, you must make up back dues to remain in the guild's good graces.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que membre établi et respecté d'une guilde, vous bénéficiez de certains avantages liés à son adhésion. Vos collègues vous logeront et vous nourriront si nécessaire, et prendront en charge vos funérailles si nécessaire. Dans certaines villes, une salle de guilde est un lieu central pour rencontrer d'autres membres de votre profession, ce qui peut être un bon endroit pour rencontrer des clients, des alliés ou des mercenaires potentiels.",
          "Les guildes exercent souvent un pouvoir politique considérable. Si vous êtes accusé d'un crime, votre guilde vous soutiendra si votre innocence est prouvée ou si le crime est justifiable. Vous pouvez également accéder à des personnalités politiques influentes grâce à la guilde, si vous êtes un membre en règle. Ces relations peuvent nécessiter des dons d'argent ou d'objets magiques.",
          "Vous devez payer une cotisation de 5GP par mois à la guilde. En cas de retard de paiement, vous devrez rattraper votre retard pour rester dans les bonnes grâces de la guilde.",
        ],
      },
    ],
  },
};

export const DISCOVERY: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.DISCOVERY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The quiet seclusion of your extended hermitage gave you access to a unique and powerful discovery. The exact nature of this revelation depends on the nature of your seclusion. It might be a great truth about the cosmos, the deities, the powerful beings of the outer planes, or the forces of nature. It could be a site that no one else has ever seen. You might have uncovered a fact that has long been forgotten, or unearthed some relic of the past that could rewrite history. It might be information that would be damaging to the people who or consigned you to exile, and hence the reason for your return to society.",
          "Work with your DM to determine the details of your discovery and its impact on the campaign.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'isolement paisible de votre vaste ermitage vous a permis de faire une découverte unique et puissante. La nature exacte de cette révélation dépend de la nature de votre isolement. Il peut s'agir d'une grande vérité sur le cosmos, les divinités, les êtres puissants des plans extérieurs ou les forces de la nature. Il peut s'agir d'un site inconnu. Vous avez peut-être découvert un fait oublié depuis longtemps, ou exhumé une relique du passé susceptible de réécrire l'histoire. Il peut s'agir d'informations préjudiciables à ceux qui vous ont condamné à l'exil, et donc à la raison de votre retour dans la société.",
          "Travaillez avec votre DM pour déterminer les détails de votre découverte et son impact sur la campagne.",
        ],
      },
    ],
  },
};

export const POSITION_OF_PRIVILEGE: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.POSITION_OF_PRIVILEGE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Thanks to your noble birth, people are inclined to think the best of you. You are welcome in high society, and people assume you have the right to be wherever you are. The common folk make every effort to accommodate you and avoid your displeasure, and other people of high birth treat you as a member of the same social sphere. You can secure an audience with a local noble if you need to.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Grâce à votre noble naissance, on a tendance à avoir une très bonne opinion de vous. Vous êtes le bienvenu dans la haute société, et on vous considère comme légitime où que vous soyez. Le peuple fait tout son possible pour vous satisfaire et éviter votre mécontentement, et les personnes de haute naissance vous traitent comme un membre de la même sphère sociale. Vous pouvez obtenir une audience auprès d'un noble local si besoin est.",
        ],
      },
    ],
  },
};

export const RETAINERS: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.RETAINERS,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "If your character has a noble background, you may select this background feature instead of Position of Privilege.",
          "You have the service of three retainers loyal to your family. These retainers can be attendants or messengers, and one might be a majordomo. Your retainers are commoners who can perform mundane tasks for you, but they do not fight for you, will not follow you into obviously dangerous areas (such as dungeons), and will leave if they are frequently endangered or abused.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Si votre personnage vient d'une famille noble, vous pouvez choisir cette aptitude d'historique au lieu de l'aptitude de privilégié.",
          "Vous bénéficiez du service de trois serviteurs fidèles à votre famille. Ces serviteurs peuvent être des assistants ou des messagers, et l'un d'eux peut être un majordome. Vos serviteurs sont des roturiers qui peuvent effectuer des tâches banales pour vous, mais ils ne combattent pas pour vous, ne vous suivront pas dans des zones manifestement dangereuses (comme les donjons) et partiront s'ils sont fréquemment menacés ou maltraités.",
        ],
      },
    ],
  },
};

export const WANDERER: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.WANDERER,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have an excellent memory for maps and geography, and you can always recall the general layout of terrain, settlements, and other features around you. In addition, you can find food and fresh water for yourself and up to five other people each day, provided that the land offers berries, small game, water, and so forth.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous possédez une excellente mémoire pour les cartes et la géographie, et vous vous souvenez toujours de la configuration générale du terrain, des villages et des autres éléments qui vous entourent. De plus, vous pouvez trouver de la nourriture et de l'eau fraîche pour vous-même et jusqu'à cinq autres personnes chaque jour, à condition que la terre offre des baies, du petit gibier, de l'eau, etc.",
        ],
      },
    ],
  },
};

export const SHIPS_PASSAGE: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.SHIPS_PASSAGE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you need to, you can secure free passage on a sailing ship for yourself and your adventuring companions. You might sail on the ship you served on, or another ship you have good relations with (perhaps one captained by a former crewmate). Because you're calling in a favor, you can't be certain of a schedule or route that will meet your every need. Your DM will determine how long it takes to get where you need to go. In return for your free passage, you and your companions are expected to assist the crew during the voyage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En cas de besoin, vous pouvez obtenir un passage gratuit sur un voilier pour vous et vos compagnons d'aventure. Vous pouvez naviguer sur le navire sur lequel vous avez servi, ou sur un autre navire avec lequel vous entretenez de bonnes relations (peut-être un navire dirigé par un ancien membre d'équipage). Comme il s'agit d'une demande de faveur, vous ne pouvez pas être certain d'un horaire ou d'un itinéraire qui répondra à tous vos besoins. Votre Maître de Marin déterminera le temps nécessaire pour arriver à destination. En échange de votre passage gratuit, vous et vos compagnons êtes tenus d'aider l'équipage pendant le voyage.",
        ],
      },
    ],
  },
};

export const BAD_REPUTATION: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.BAD_REPUTATION,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "If your character has a pirate background, you may select this background feature instead of Ship's Passage.",
          "No matter where you go, people are afraid of you due to your reputation. When you are in a civilized settlement, you can get away with minor criminal offenses, such as refusing to pay for food at a tavern or breaking down doors at a local shop, since most people will not report your activity to the authorities.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Si votre personnage a un historique de pirate, vous pouvez choisir cette aptitude plutôt que Place à bord.",
          "Où que vous alliez, les gens vous craignent à cause de votre réputation. Dans une communauté civilisée, vous pouvez vous permettre des délits mineurs, comme refuser de payer un repas dans une taverne ou enfoncer les portes d'un magasin, car la plupart des gens ne signaleront pas vos activités aux autorités.",
        ],
      },
    ],
  },
};

export const RESEARCHER: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.RESEARCHER,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you attempt to learn or recall a piece of lore, if you do not know that information, you often know where and from whom you can obtain it. Usually, this information comes from a library, scriptorium, university, or a sage or other learned person or creature. Your DM might rule that the knowledge you seek is secreted away in an almost inaccessible place, or that it simply cannot be found. Unearthing the deepest secrets of the multiverse can require an adventure or even a whole campaign.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous tentez d'apprendre ou de vous souvenir d'un élément de savoir, si vous ne le connaissez pas, vous savez souvent où et auprès de qui vous pouvez l'obtenir. Généralement, ces informations proviennent d'une bibliothèque, d'un scriptorium, d'une université, d'un sage ou d'une autre personne ou créature érudite. Votre MD pourrait décider que le savoir que vous recherchez est caché dans un endroit presque inaccessible, ou qu'il est tout simplement introuvable. Découvrir les secrets les plus profonds du multivers peut nécessiter une aventure, voire une campagne entière.",
        ],
      },
    ],
  },
};

export const MLILTARY_RANK: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.MILILTARY_RANK,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have a military rank from your career as a soldier. Soldiers loyal to your former military organization still recognize your authority and influence, and they defer to you if they are of a lower rank. You can invoke your rank to exert influence over other soldiers and requisition simple equipment or horses for temporary use. You can also usually gain access to friendly military encampments and fortresses where your rank is recognized.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous possédez un grade militaire issu de votre carrière de soldat. Les soldats fidèles à votre ancienne organisation militaire reconnaissent toujours votre autorité et votre influence, et s'inclinent devant vous s'ils sont d'un grade inférieur. Vous pouvez invoquer votre grade pour exercer une influence sur d'autres soldats et réquisitionner du matériel simple ou des chevaux pour une utilisation temporaire. Vous pouvez aussi généralement accéder aux campements et forteresses militaires alliés où votre grade est reconnu.",
        ],
      },
    ],
  },
};

export const CITY_SECRETS: BackgroundFeature = {
  backgroundFeatureName: BackgroundFeatureName.CITY_SECRETS,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You know the secret patterns and flow to cities and can find passages through the urban sprawl that others would miss. When you are not in combat, you (and companions you lead) can travel between any two locations in the city twice as fast as your speed would normally allow.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous connaissez les schémas secrets et les flux vers les villes, et pouvez trouver des passages à travers l'étalement urbain que d'autres pourraient manquer. Hors combat, vous (et vos compagnons) pouvez voyager entre deux points de la ville deux fois plus vite que votre vitesse normale ne le permet.",
        ],
      },
    ],
  },
};

export const BACKGROUND_FEATURES = [
  SHELTER_OF_THE_FAITHFUL,
  FALSE_IDENTITY,
  CRIMINAL_CONTACT,
  BY_POPULAR_DEMAND,
  RUSTIC_HOSPITALITY,
  GUILD_MEMBERSHIP,
  DISCOVERY,
  POSITION_OF_PRIVILEGE,
  RETAINERS,
  WANDERER,
  SHIPS_PASSAGE,
  BAD_REPUTATION,
  RESEARCHER,
  MLILTARY_RANK,
  CITY_SECRETS,
];
