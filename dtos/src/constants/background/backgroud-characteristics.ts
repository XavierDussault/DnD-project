import { BackgroundName } from "~dtos/enums/background/background-name";
import { BackgroundCharacteristics } from "./background";

export const ACOLYTE_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.ACOLYTE,
  personalityTraits: [
    {
      en: "I idolize a particular hero of my faith, and constantly refer to that person's deeds and example.",
      fr: "J’idolâtre un héros particulier de ma foi et je fais constamment référence aux actes et à l’exemple de cette personne.",
    },
    {
      en: "I can find common ground between the fiercest enemies, empathizing with them and always working toward peace.",
      fr: "Je peux trouver un terrain d’entente entre les ennemis les plus féroces, faire preuve d’empathie envers eux et toujours œuvrer pour la paix.",
    },
    {
      en: "I see omens in every event and action. The gods try to speak to us, we just need to listen.",
      fr: "Je vois des présages dans chaque événement et chaque action. Les dieux essaient de nous parler, il suffit de les écouter.",
    },
    {
      en: "Nothing can shake my optimistic attitude.",
      fr: "Rien ne peut ébranler mon attitude optimiste.",
    },
    {
      en: "I quote (or misquote) sacred texts and proverbs in almost every situation.",
      fr: "Je cite (ou déforme) des textes sacrés et des proverbes dans presque toutes les situations.",
    },
    {
      en: "I am tolerant (or intolerant) of other faiths and respect (or condemn) the worship of other gods.",
      fr: "Je suis tolérant (ou intolérant) envers les autres croyances et je respecte (ou condamne) le culte d’autres dieux.",
    },
    {
      en: "I've enjoyed fine food, drink, and high society among my temple's elite. Rough living grates on me.",
      fr: "J'ai apprécié la bonne chère, les boissons et la haute société parmi l'élite de mon temple. La vie rude me fatigue.",
    },
    {
      en: "I've spent so long in the temple that I have little practical experience dealing with people in the outside world.",
      fr: "J’ai passé tellement de temps dans le temple que j’ai peu d’expérience pratique dans mes relations avec les gens du monde extérieur.",
    },
  ],
  ideals: [
    {
      en: "<strong>Tradition.</strong> The ancient traditions of worship and sacrifice must be preserved and upheld. (Lawful)",
      fr: "<strong>Tradition.</strong> Les anciennes traditions de culte et de sacrifice doivent être préservées et maintenues. (Loyal)",
    },
    {
      en: "<strong>Charity.</strong> I always try to help those in need, no matter what the personal cost. (Good)",
      fr: "<strong>Charité.</strong> J'essaie toujours d'aider ceux qui sont dans le besoin, quel qu'en soit le prix personnel. (Bon)",
    },
    {
      en: "<strong>Change.</strong> We must help bring about the changes the gods are constantly working in the world. (Chaotic)",
      fr: "<strong>Changement.</strong> Nous devons contribuer aux changements que les dieux opèrent constamment dans le monde. (Chaotique)",
    },
    {
      en: "<strong>Power.</strong> I hope to one day rise to the top of my faith's religious hierarchy. (Lawful)",
      fr: "<strong>Pouvoir.</strong> J'espère un jour atteindre le sommet de la hiérarchie religieuse de ma foi. (Loyal)",
    },
    {
      en: "<strong>Faith.</strong> I trust that my deity will guide my actions. I have faith that if I work hard, things will go well. (Lawful)",
      fr: "<strong>Foi.</strong> J'ai confiance que ma divinité guidera mes actions. J'ai confiance que si je travaille dur, tout ira bien. (Loyal)",
    },
    {
      en: "<strong>Aspiration.</strong> I seek to prove myself worthy of my god's favor by matching my actions against their teachings. (Any)",
      fr: "<strong>Aspiration.</strong> Je cherche à me montrer digne de la faveur de mon dieu en adaptant mes actions à ses enseignements. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "I would die to recover an ancient relic of my faith that was lost long ago.",
      fr: "Je mourrais pour récupérer une ancienne relique de ma foi qui a été perdue il y a longtemps.",
    },
    {
      en: "I will someday get revenge on the corrupt temple hierarchy who branded me a heretic.",
      fr: "Un jour, je me vengerai de la hiérarchie corrompue du temple qui m’a traité d’hérétique.",
    },
    {
      en: "I owe my life to the priest who took me in when my parents died.",
      fr: "Je dois ma vie au prêtre qui m’a recueilli lorsque mes parents sont morts.",
    },
    {
      en: "Everything I do is for the common people.",
      fr: "Tout ce que je fais est pour les gens ordinaires.",
    },
    {
      en: "I will do anything to protect the temple where I served.",
      fr: "Je ferai tout pour protéger le temple où j’ai servi.",
    },
    {
      en: "I seek to preserve a sacred text that my enemies consider heretical and seek to destroy.",
      fr: "Je cherche à préserver un texte sacré que mes ennemis considèrent comme hérétique et cherchent à détruire.",
    },
  ],
  flaws: [
    {
      en: "I judge others harshly, and myself even more severely.",
      fr: "Je juge les autres durement, et moi-même encore plus sévèrement.",
    },
    {
      en: "I put too much trust in those who wield power within my temple's hierarchy.",
      fr: "J'accorde trop de confiance à ceux qui exercent le pouvoir au sein de la hiérarchie de mon temple.",
    },
    {
      en: "My piety sometimes leads me to blindly trust those that profess faith in my god.",
      fr: "Ma piété me conduit parfois à faire aveuglément confiance à ceux qui professent leur foi en mon Dieu.",
    },
    {
      en: "I am inflexible in my thinking.",
      fr: "Je suis inflexible dans ma façon de penser.",
    },
    {
      en: "I am suspicious of strangers and expect the worst of them.",
      fr: "Je me méfie des étrangers et je m’attends au pire de leur part.",
    },
    {
      en: "Once I pick a goal, I become obsessed with it to the detriment of everything else in my life.",
      fr: "Une fois que je me suis fixé un objectif, je deviens obsédé par lui au détriment de tout le reste dans ma vie.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Acolytes are shaped by their experience in temples or other religious communities. Their study of the history and tenets of their faith and their relationships to temples, shrines, or hierarchies affect their mannerisms and ideals. Their flaws might be some hidden hypocrisy or heretical idea, or an ideal or bond taken to an extreme.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les acolytes sont façonnés par leur expérience dans les temples ou autres communautés religieuses. Leur étude de l'histoire et des principes de leur foi, ainsi que leurs relations avec les temples, les sanctuaires ou les hiérarchies, influencent leurs manières et leurs idéaux. Leurs défauts peuvent résider dans une hypocrisie cachée, une idée hérétique, ou encore un idéal ou un lien poussé à l'extrême.",
        ],
      },
    ],
  },
};

export const CHARLATAN_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.ACOLYTE,
  personalityTraits: [
    {
      en: "I fall in and out of love easily, and am always pursuing someone.",
      fr: "Je tombe et je me désaime facilement, et je suis toujours à la poursuite de quelqu'un.",
    },
    {
      en: "I have a joke for every occasion, especially occasions where humor is inappropriate.",
      fr: "J'ai une blague pour chaque occasion, en particulier les occasions où l'humour est inapproprié.",
    },
    {
      en: "Flattery is my preferred trick for getting what I want.",
      fr: "La flatterie est mon astuce préférée pour obtenir ce que je veux.",
    },
    {
      en: "I'm a born gambler who can't resist taking a risk for a potential payoff.",
      fr: "Je suis un joueur né qui ne peut pas résister à prendre un risque pour un gain potentiel.",
    },
    {
      en: "I lie about almost everything, even when there's no good reason to.",
      fr: "Je mens sur presque tout, même quand il n’y a aucune bonne raison de le faire.",
    },
    {
      en: "Sarcasm and insults are my weapons of choice.",
      fr: "Le sarcasme et les insultes sont mes armes de prédilection.",
    },
    {
      en: "I keep multiple holy symbols on me and invoke whatever deity might come in useful at any given moment.",
      fr: "Je garde sur moi plusieurs symboles sacrés et j'invoque toute divinité qui pourrait m'être utile à tout moment.",
    },
    {
      en: "I pocket anything I see that might have some value.",
      fr: "Je mets dans ma poche tout ce que je vois qui pourrait avoir de la valeur.",
    },
  ],
  ideals: [
    {
      en: "<strong>Independence.</strong> I am a free spirit – no one tells me what to do. (Chaotic)",
      fr: "<strong>Indépendance.</strong> Je suis un esprit libre – personne ne me dit quoi faire. (Chaotique)",
    },
    {
      en: "<strong>Fairness.</strong> I never target people who can't afford to lose a few coins. (Lawful)",
      fr: "<strong>Équité.</strong> Je ne cible jamais ceux qui ne peuvent pas se permettre de perdre quelques pièces. (Loyal)",
    },
    {
      en: "<strong>Charity.</strong> I distribute the money I acquire to the people who really need it. (Good)",
      fr: "<strong>Charité.</strong> Je distribue l'argent que je gagne à ceux qui en ont vraiment besoin. (Bon)",
    },
    {
      en: "<strong>Creativity.</strong> I never run the same con twice. (Chaotic)",
      fr: "<strong>Créativité.</strong> Je ne fais jamais deux fois la même arnaque. (Chaotique)",
    },
    {
      en: "<strong>Friendship.</strong> Material goods come and go. Bonds of friendship last forever. (Good)",
      fr: "<strong>Autrui.</strong> Les biens matériels vont et viennent. Les liens d'amitié durent éternellement. (Bon)",
    },
    {
      en: "<strong>Aspiration.</strong> I'm determined to make something of myself. (Any)",
      fr: "<strong>Aspiration.</strong> Je suis déterminé à réussir. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "I fleeced the wrong person and must work to ensure that this individual never crosses paths with me or those I care about.",
      fr: "J'ai dépouillé la mauvaise personne et je dois faire en sorte que cette personne ne croise jamais mon chemin ou celui de ceux qui me sont chers.",
    },
    {
      en: "I owe everything to my mentor – a horrible person who's probably rotting in jail somewhere.",
      fr: "Je dois tout à mon mentor – une personne horrible qui pourrit probablement en prison quelque part.",
    },
    {
      en: "Somewhere out there, I have a child who doesn't know me. I'm making the world better for him or her.",
      fr: "Quelque part, j'ai un enfant qui ne me connaît pas. Je contribue à rendre le monde meilleur pour lui.",
    },
    {
      en: "I come from a noble family, and one day I'll reclaim my lands and title from those who stole them from me.",
      fr: "Je viens d'une famille noble et un jour je récupérerai mes terres et mon titre auprès de ceux qui me les ont volés.",
    },
    {
      en: "A powerful person killed someone I love. Some day soon, I'll have my revenge.",
      fr: "Un homme puissant a tué quelqu'un que j'aime. Un jour prochain, je me vengerai.",
    },
    {
      en: "I swindled and ruined a person who didn't deserve it. I seek to atone for my misdeeds but might never be able to forgive myself.",
      fr: "J'ai escroqué et ruiné une personne qui ne le méritait pas. Je cherche à me racheter, mais je ne pourrai peut-être jamais me pardonner.",
    },
  ],
  flaws: [
    {
      en: "I can't resist a pretty face.",
      fr: "Je ne peux pas résister à un joli visage.",
    },
    {
      en: "I'm always in debt. I spend my ill-gotten gains on decadent luxuries faster than I bring them in.",
      fr: "Je suis toujours endetté. Je dépense mes biens mal acquis en luxes décadents plus vite que je ne les gagne.",
    },
    {
      en: "I'm convinced that no one could ever fool me the way I fool others.",
      fr: "Je suis convaincu que personne ne pourra jamais me tromper comme je trompe les autres.",
    },
    {
      en: "I'm too greedy for my own good. I can't resist taking a risk if there's money involved.",
      fr: "Je suis trop avide de mon propre bien. Je ne peux pas résister à prendre des risques s'il y a de l'argent en jeu.",
    },
    {
      en: "I can't resist swindling people who are more powerful than me.",
      fr: "Je ne peux pas résister à l'envie d'arnaquer des gens plus puissants que moi.",
    },
    {
      en: "I hate to admit it and will hate myself for it, but I'll run and preserve my own hide if the going gets tough.",
      fr: "Je déteste l'admettre et je me détesterai pour cela, mais je courrai et préserverai ma propre peau si les choses se compliquent.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Charlatans are colorful characters who conceal their true selves behind the masks they construct. They reflect what people want to see, what they want to believe, and how they see the world. But their true selves are sometimes plagued by an uneasy conscience, an old enemy, or deep-seated trust issues.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les charlatans sont des personnages hauts en couleur qui dissimulent leur véritable identité derrière les masques qu'ils construisent. Ils reflètent ce que les gens veulent voir, ce qu'ils veulent croire et leur vision du monde. Mais leur véritable identité est parfois rongée par une conscience troublée, un vieil ennemi ou un profond manque de confiance.",
        ],
      },
    ],
  },
};

export const CRIMINAL_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.CRIMINAL,
  personalityTraits: [
    {
      en: "I always have a plan for what to do when things go wrong.",
      fr: "J’ai toujours un plan pour savoir quoi faire quand les choses tournent mal.",
    },
    {
      en: "I am always calm, no matter what the situation. I never raise my voice or let my emotions control me.",
      fr: "Je reste toujours calme, quelle que soit la situation. Je n'élève jamais la voix et ne me laisse jamais dominer par mes émotions.",
    },
    {
      en: "The first thing I do in a new place is note the locations of everything valuable – or where such things could be hidden.",
      fr: "La première chose que je fais dans un nouvel endroit est de noter l’emplacement de tout ce qui a de la valeur – ou où de telles choses pourraient être cachées.",
    },
    {
      en: "I would rather make a new friend than a new enemy.",
      fr: "Je préfère me faire un nouvel ami plutôt qu’un nouvel ennemi.",
    },
    {
      en: "I am incredibly slow to trust. Those who seem the fairest often have the most to hide.",
      fr: "Je suis incroyablement lent à faire confiance. Ceux qui semblent les plus justes ont souvent le plus à cacher.",
    },
    {
      en: "I don't pay attention to the risks in a situation. Never tell me the odds.",
      fr: "Je ne prête pas attention aux risques d'une situation. Ne me parlez jamais des probabilités.",
    },
    {
      en: "The best way to get me to do something is to tell me I can't do it.",
      fr: "La meilleure façon de me faire faire quelque chose est de me dire que je ne peux pas le faire.",
    },
    {
      en: "I blow up at the slightest insult.",
      fr: "J'explose à la moindre insulte.",
    },
  ],
  ideals: [
    {
      en: "<strong>Honor.</strong> I don't steal from others in the trade. (Lawful)",
      fr: "<strong>Honneur.</strong> Je ne vole pas les autres dans le commerce. (Loyal)",
    },
    {
      en: "<strong>Freedom.</strong> Chains are meant to be broken, as are those who would forge them. (Chaotic)",
      fr: "<strong>Liberté.</strong> Les chaînes sont faites pour être brisées, tout comme ceux qui les forgent. (Chaotique)",
    },
    {
      en: "<strong>Charity.</strong> I steal from the wealthy so that I can help people in need. (Good)",
      fr: "<strong>Charité.</strong> Je vole les riches pour aider les nécessiteux. (Bon)",
    },
    {
      en: "<strong>Greed.</strong> I will do whatever it takes to become wealthy. (Evil)",
      fr: "<strong>Avidité.</strong> Je ferai tout pour devenir riche. (Mauvais)",
    },
    {
      en: "<strong>People.</strong> I'm loyal to my friends, not to any ideals, and everyone else can take a trip down the Styx for all I care. (Neutral)",
      fr: "<strong>Autrui.</strong> Je suis loyal envers mes amis, pas envers des idéaux, et tous les autres peuvent faire un voyage dans le Styx, je m'en fiche. (Neutre)",
    },
    {
      en: "<strong>Redemption.</strong> There's a spark of good in everyone. (Good)",
      fr: "<strong>Rédemption.</strong> Il y a une étincelle de bonté en chacun de nous. (Bon)",
    },
  ],
  bonds: [
    {
      en: "I'm trying to pay off an old debt I owe to a generous benefactor.",
      fr: "J'essaie de rembourser une vieille dette que j'ai envers un généreux bienfaiteur.",
    },
    {
      en: "My ill-gotten gains go to support my family.",
      fr: "Mes biens mal acquis servent à subvenir aux besoins de ma famille.",
    },
    {
      en: "Something important was taken from me, and I aim to steal it back.",
      fr: "Quelque chose d’important m’a été volé, et j’ai l’intention de le récupérer.",
    },
    {
      en: "I will become the greatest thief that ever lived.",
      fr: "Je deviendrai le plus grand voleur qui ait jamais vécu.",
    },
    {
      en: "I'm guilty of a terrible crime. I hope I can redeem myself for it.",
      fr: "Je suis coupable d'un crime terrible. J'espère pouvoir me racheter.",
    },
    {
      en: "Someone I loved died because of I mistake I made. That will never happen again.",
      fr: "Quelqu'un que j'aimais est mort à cause d'une erreur que j'ai commise. Cela n'arrivera plus jamais.",
    },
  ],
  flaws: [
    {
      en: "When I see something valuable, I can't think about anything but how to steal it.",
      fr: "Quand je vois quelque chose de précieux, je ne peux penser à rien d'autre qu'à la façon de le voler.",
    },
    {
      en: "When faced with a choice between money and my friends, I usually choose the money.",
      fr: "Lorsque je dois choisir entre l’argent et mes amis, je choisis généralement l’argent.",
    },
    {
      en: "If there's a plan, I'll forget it. If I don't forget it, I'll ignore it.",
      fr: "S'il y a un plan, je l'oublie. Si je ne l'oublie pas, je l'ignore.",
    },
    {
      en: `I have a "tell" that reveals when I'm lying.`,
      fr: "J'ai un « indice » qui révèle quand je mens.",
    },
    {
      en: "I turn tail and run when things look bad.",
      fr: "Je tourne les talons et je cours quand les choses vont mal.",
    },
    {
      en: "An innocent person is in prison for a crime that I committed. I'm okay with that.",
      fr: "Un innocent est en prison pour un crime que j'ai commis. Je l'accepte.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Criminals might seem like villains on the surface, and many of them are villainous to the core. But some have an abundance of endearing, if not redeeming, characteristics. There might be honor among thieves, but criminals rarely show any respect for law or authority.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un criminel a souvent tout l'air d'un scélérat et beaucoup en sont effectivement, mais certains ont des côtés attachants, voire rédempteurs. Les voleurs ont parfois leur honneur mais les criminels respectent rarement la loi ou l'autorité.",
        ],
      },
    ],
  },
};

export const ENTERTAINER_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.ENTERTAINER,
  personalityTraits: [
    {
      en: "I know a story relevant to almost every situation.",
      fr: "Je connais une histoire pertinente pour presque toutes les situations.",
    },
    {
      en: "Whenever I come to a new place, I collect local rumors and spread gossip.",
      fr: "Chaque fois que j'arrive dans un nouvel endroit, je recueille des rumeurs locales et je répands des ragots.",
    },
    {
      en: `I'm a hopeless romantic, always searching for that "special someone."`,
      fr: "Je suis un romantique désespéré, toujours à la recherche de cette « personne spéciale ».",
    },
    {
      en: "Nobody stays angry at me or around me for long, since I can defuse any amount of tension.",
      fr: "Personne ne reste en colère contre moi ou autour de moi très longtemps, car je peux désamorcer n’importe quelle tension.",
    },
    {
      en: "I love a good insult, even one directed at me.",
      fr: "J'adore une bonne insulte, même si elle est dirigée contre moi.",
    },
    {
      en: "I get bitter if I'm not the center of attention.",
      fr: "Je deviens amer si je ne suis pas le centre de l’attention.",
    },
    {
      en: "I'll settle for nothing less than perfection.",
      fr: "Je ne me contenterai de rien de moins que de la perfection.",
    },
    {
      en: "I change my mood or my mind as quickly as I change key in a song.",
      fr: "Je change d’humeur ou d’avis aussi vite que je change de tonalité dans une chanson.",
    },
  ],
  ideals: [
    {
      en: "<strong>Beauty.</strong> When I perform, I make the world better than it was. (Good)",
      fr: "<strong>Honesty.</strong> Quand je joue, je rends le monde meilleur. (Bon)",
    },
    {
      en: "<strong>Tradition.</strong> The stories, legends, and songs of the past must never be forgotten, for they teach us who we are. (Lawful)",
      fr: "<strong>Tradition.</strong> Les histoires, légendes et chants du passé ne doivent jamais être oubliés, car ils nous apprennent qui nous sommes. (Loyal)",
    },
    {
      en: "<strong>Creativity.</strong> The world is in need of new ideas and bold action. (Chaotic)",
      fr: "<strong>Créativité.</strong> Le monde a besoin d'idées nouvelles et d'actions audacieuses. (Chaotique)",
    },
    {
      en: "<strong>Greed.</strong> I'm only in it for the money and fame. (Evil)",
      fr: "<strong>Avidité.</strong> Je ne suis là que pour l'argent et la gloire. (Mauvais)",
    },
    {
      en: "<strong>People.</strong> I like seeing the smiles on people's faces when I perform. That's all that matters. (Neutral)",
      fr: "<strong>Autrui.</strong> J'aime voir le sourire sur les visages des gens quand je joue. C'est tout ce qui compte. (Neutre)",
    },
    {
      en: "<strong>Honesty.</strong> Art should reflect the soul; it should come from within and reveal who we really are. (Any)",
      fr: "<strong>Honnêteté.</strong> L'art doit refléter l'âme ; il doit venir de l'intérieur et révéler qui nous sommes vraiment. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "My instrument is my most treasured possession, and it reminds me of someone I love.",
      fr: "Mon instrument est mon bien le plus précieux et il me rappelle quelqu’un que j’aime.",
    },
    {
      en: "Someone stole my precious instrument, and someday I'll get it back.",
      fr: "Quelqu'un a volé mon précieux instrument, et un jour je le récupérerai.",
    },
    {
      en: "I want to be famous, whatever it takes.",
      fr: "Je veux être célèbre, quoi qu'il en coûte.",
    },
    {
      en: "I idolize a hero of the old tales and measure my deeds against that person's.",
      fr: "J'idolâtre un héros des vieux contes et je mesure mes actes à l'aune de ceux de cette personne.",
    },
    {
      en: "I will do anything to prove myself superior to my hated rival.",
      fr: "Je ferai tout pour prouver que je suis supérieur à mon rival détesté.",
    },
    {
      en: "I would do anything for the other members of my old troupe.",
      fr: "Je ferais n’importe quoi pour les autres membres de mon ancienne troupe.",
    },
  ],
  flaws: [
    {
      en: "I'll do anything to win fame and renown.",
      fr: "Je ferais tout pour gagner la gloire et la renommée.",
    },
    {
      en: "I'm a sucker for a pretty face.",
      fr: "J'ai un faible pour les jolis visages.",
    },
    {
      en: "A scandal prevents me from ever going home again. That kind of trouble seems to follow me around.",
      fr: "Un scandale m'empêche de rentrer chez moi. Ce genre de problème me suit partout.",
    },
    {
      en: "I once satirized a noble who still wants my head. It was a mistake that I will likely repeat.",
      fr: "J'ai un jour satirisé un noble qui veut toujours ma tête. C'est une erreur que je vais probablement répéter.",
    },
    {
      en: "I have trouble keeping my true feelings hidden. My sharp tongue lands me in trouble.",
      fr: "J'ai du mal à cacher mes véritables sentiments. Ma langue acérée me met dans le pétrin.",
    },
    {
      en: "Despite my best efforts, I am unreliable to my friends.",
      fr: "Malgré tous mes efforts, je ne suis pas fiable envers mes amis.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Successful entertainers have to be able to capture and hold an audience's attention, so they tend to have flamboyant or forceful personalities. They're inclined toward the romantic and often cling to high-minded ideals about the practice of art and the appreciation of beauty.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un artiste prospère doit savoir captiver l'attention de la foule, il a donc une personnalité souvent flamboyante ou énergique. li est enclin au romantisme et défend souvent de nobles idéaux en matière de pratique des arts et d'appréciation de la beauté.",
        ],
      },
    ],
  },
};

export const FOLK_HERO_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.FOLK_HERO,
  personalityTraits: [
    {
      en: "I judge people by their actions, not their words.",
      fr: "Je juge les gens par leurs actes, pas par leurs paroles.",
    },
    {
      en: "If someone is in trouble, I'm always ready to lend help.",
      fr: "Si quelqu'un est en difficulté, je suis toujours prêt à apporter mon aide.",
    },
    {
      en: "When I set my mind to something, I follow through no matter what gets in my way.",
      fr: "Quand je décide de faire quelque chose, je le fais, peu importe ce qui se trouve sur mon chemin.",
    },
    {
      en: "I have a strong sense of fair play and always try to find the most equitable solution to arguments.",
      fr: "J'ai un sens aigu du fair-play et j'essaie toujours de trouver la solution la plus équitable aux arguments.",
    },
    {
      en: "I'm confident in my own abilities and do what I can to instill confidence in others.",
      fr: "J'ai confiance en mes propres capacités et je fais ce que je peux pour inspirer confiance aux autres.",
    },
    {
      en: "Thinking is for other people. I prefer action.",
      fr: "La réflexion est pour les autres. Je préfère l'action.",
    },
    {
      en: "I misuse long words in an attempt to sound smarter.",
      fr: "J'utilise mal les mots longs pour essayer de paraître plus intelligent.",
    },
    {
      en: "I get bored easily. When am I going to get on with my destiny?",
      fr: "Je m'ennuie facilement. Quand vais-je enfin accomplir mon destin ?",
    },
  ],
  ideals: [
    {
      en: "<strong>Respect.</strong> People deserve to be treated with dignity and respect. (Good)",
      fr: "<strong>Respect.</strong> Chacun mérite d'être traité avec dignité et respect. (Bon)",
    },
    {
      en: "<strong>Fairness.</strong> No one should get preferential treatment before the law, and no one is above the law. (Lawful)",
      fr: "<strong>Équité.</strong> Nul ne devrait bénéficier d'un traitement de faveur devant la loi, et nul n'est au-dessus de la loi. (Loyal)",
    },
    {
      en: "<strong>Freedom.</strong> Tyrants must not be allowed to oppress the people. (Chaotic)",
      fr: "<strong>Liberté.</strong> Les tyrans ne doivent pas être autorisés à opprimer le peuple. (Chaotique)",
    },
    {
      en: "<strong>Might.</strong> If I become strong, I can take what I want – what I deserve. (Evil)",
      fr: "<strong>Puissance.</strong> Si je deviens fort, je pourrai prendre ce que je veux – ce que je mérite. (Mauvais)",
    },
    {
      en: "<strong>Sincerity.</strong> There's no good in pretending to be something I'm not. (Neutral)",
      fr: "<strong>Sincérité.</strong> Il ne sert à rien de prétendre être ce que je ne suis pas. (Neutre)",
    },
    {
      en: "<strong>Destiny.</strong> Nothing and no one can steer me away from my higher calling. (Any)",
      fr: "<strong>Destin.</strong> Rien ni personne ne peut me détourner de ma vocation supérieure. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "I have a family, but I have no idea where they are. One day, I hope to see them again.",
      fr: "J'ai une famille, mais je ne sais pas où elle est. J'espère la revoir un jour.",
    },
    {
      en: "I worked the land, I love the land, and I will protect the land.",
      fr: "J'ai travaillé la terre, j'aime la terre et je protégerai la terre.",
    },
    {
      en: "A proud noble once gave me a horrible beating, and I will take my revenge on any bully I encounter.",
      fr: "Un noble fier m'a un jour donné une horrible raclée, et je me vengerai de tout tyran que je rencontrerai.",
    },
    {
      en: "My tools are symbols of my past life, and I carry them so that I will never forget my roots.",
      fr: "Mes outils sont des symboles de ma vie passée, et je les porte pour ne jamais oublier mes racines.",
    },
    {
      en: "I protect those who cannot protect themselves.",
      fr: "Je protège ceux qui ne peuvent pas se protéger eux-mêmes.",
    },
    {
      en: "I wish my childhood sweetheart had come with me to pursue my destiny.",
      fr: "J’aurais aimé que mon amour d’enfance vienne avec moi pour poursuivre mon destin.",
    },
  ],
  flaws: [
    {
      en: "The tyrant who rules my land will stop at nothing to see me killed.",
      fr: "Le tyran qui dirige mon pays ne reculera devant rien pour me voir tué.",
    },
    {
      en: "I'm convinced of the significance of my destiny, and blind to my shortcomings and the risk of failure.",
      fr: "Je suis convaincu de l’importance de mon destin, mais aveugle à mes défauts et au risque d’échec.",
    },
    {
      en: "The people who knew me when I was young know my shameful secret, so I can never go home again.",
      fr: "Les gens qui me connaissaient quand j'étais jeune connaissent mon secret honteux, donc je ne pourrai plus jamais rentrer chez moi.",
    },
    {
      en: "I have a weakness for the vices of the city, especially hard drink.",
      fr: "J'ai un faible pour les vices de la ville, surtout l'alcool fort.",
    },
    {
      en: "Secretly, I believe that things would be better if I were a tyrant lording over the land.",
      fr: "Secrètement, je crois que les choses iraient mieux si j’étais un tyran régnant sur le pays.",
    },
    {
      en: "I have trouble trusting in my allies.",
      fr: "J’ai du mal à faire confiance à mes alliés.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A folk hero is one of the common people, for better or for worse. Most folk heroes look on their humble origins as a virtue, not a shortcoming, and their home communities remain very important to them.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un héros du peuple est un roturier, pour le meilleur comme pour le pire. La plupart de ces héros considèrent leurs origines modestes comme une vertu et non un handicap et leur foyer conserve une grande importance à leurs yeux.",
        ],
      },
    ],
  },
};

export const GUILD_ARTISAN_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.GUILD_ARTISAN,
  personalityTraits: [
    {
      en: "I believe that anything worth doing is worth doing right. I can't help it – I'm a perfectionist.",
      fr: "Je crois que tout ce qui vaut la peine d'être fait mérite d'être bien fait. Je n'y peux rien : je suis perfectionniste.",
    },
    {
      en: "I'm a snob who looks down on those who can't appreciate fine art.",
      fr: "Je suis un snob qui méprise ceux qui ne savent pas apprécier les beaux-arts.",
    },
    {
      en: "I always want to know how things work and what makes people tick.",
      fr: "Je veux toujours savoir comment les choses fonctionnent et ce qui motive les gens.",
    },
    {
      en: "I'm full of witty aphorisms and have a proverb for every occasion.",
      fr: "Je suis plein d'aphorismes spirituels et j'ai un proverbe pour chaque occasion.",
    },
    {
      en: "I'm rude to people who lack my commitment to hard work and fair play.",
      fr: "Je suis impoli envers les gens qui ne font pas preuve de mon engagement envers le travail acharné et le fair-play.",
    },
    {
      en: "I like to talk at length about my profession.",
      fr: "J'aime parler longuement de mon métier.",
    },
    {
      en: "I don't part with my money easily and will haggle tirelessly to get the best deal possible.",
      fr: "Je ne me sépare pas facilement de mon argent et je marchanderai sans relâche pour obtenir la meilleure offre possible.",
    },
    {
      en: "I'm well known for my work, and I want to make sure everyone appreciates it. I'm always taken aback when people haven't heard of me.",
      fr: "Je suis reconnu pour mon travail et je tiens à ce que tout le monde l'apprécie. Je suis toujours surpris que les gens ne connaissent pas mon nom.",
    },
  ],
  ideals: [
    {
      en: "<strong>Community.</strong> It is the duty of all civilized people to strengthen the bonds of community and the security of civilization. (Lawful)",
      fr: "<strong>Communauté.</strong> Il est du devoir de tout peuple civilisé de renforcer les liens communautaires et la sécurité de la civilisation. (Loyal)",
    },
    {
      en: "<strong>Generosity.</strong> My talents were given to me so that I could use them to benefit the world. (Good)",
      fr: "<strong>Générosité.</strong> Mes talents m'ont été donnés pour que je puisse les mettre au service du monde. (Bon)",
    },
    {
      en: "<strong>Freedom.</strong> Everyone should be free to pursue his or her own livelihood. (Chaotic)",
      fr: "<strong>Liberté.</strong> Chacun devrait être libre de gagner sa vie. (Chaotique)",
    },
    {
      en: "<strong>Greed.</strong> I'm only in it for the money. (Evil)",
      fr: "<strong>Avidité.</strong> Je ne suis là que pour l'argent. (Mauvais)",
    },
    {
      en: "<strong>People.</strong> I'm committed to the people I care about, not to ideals. (Neutral)",
      fr: "<strong>Autrui.</strong> Je m'engage envers ceux qui me sont chers, pas envers des idéaux. (Neutre)",
    },
    {
      en: "<strong>Aspiration.</strong> I work hard to be the best there is at my craft. (Any)",
      fr: "<strong>Aspiration.</strong> Je travaille dur pour être le meilleur dans mon domaine. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "The workshop where I learned my trade is the most important place in the world to me.",
      fr: "L'atelier où j'ai appris mon métier est pour moi l'endroit le plus important au monde.",
    },
    {
      en: "I created a great work for someone, and then found them unworthy to receive it. I'm still looking for someone worthy.",
      fr: "J'ai créé une œuvre formidable pour quelqu'un, mais je l'ai jugé indigne de la recevoir. Je cherche toujours quelqu'un qui en soit digne.",
    },
    {
      en: "I owe my guild a great debt for forging me into the person I am today.",
      fr: "Je dois une grande dette à ma guilde pour avoir fait de moi la personne que je suis aujourd’hui.",
    },
    {
      en: "I pursue wealth to secure someone's love.",
      fr: "Je recherche la richesse pour gagner l’amour de quelqu’un.",
    },
    {
      en: "One day I will return to my guild and prove that I am the greatest artisan of them all.",
      fr: "Un jour, je retournerai dans ma guilde et prouverai que je suis le plus grand artisan de tous.",
    },
    {
      en: "I will get revenge on the evil forces that destroyed my place of business and ruined my livelihood.",
      fr: "Je me vengerai des forces du mal qui ont détruit mon lieu de travail et ruiné mes moyens de subsistance.",
    },
  ],
  flaws: [
    {
      en: "I'll do anything to get my hands on something rare or priceless.",
      fr: "Je ferais n'importe quoi pour mettre la main sur quelque chose de rare ou d'inestimable.",
    },
    {
      en: "I'm quick to assume that someone is trying to cheat me.",
      fr: "Je suppose rapidement que quelqu’un essaie de me tromper.",
    },
    {
      en: "No one must ever learn that I once stole money from guild coffers.",
      fr: "Personne ne doit jamais apprendre que j'ai un jour volé de l'argent dans les coffres de la guilde.",
    },
    {
      en: "I'm never satisfied with what I have – I always want more.",
      fr: "Je ne suis jamais satisfait de ce que j’ai – j’en veux toujours plus.",
    },
    {
      en: "I would kill to acquire a noble title.",
      fr: "Je tuerais pour acquérir un titre de noblesse.",
    },
    {
      en: "I'm horribly jealous of anyone who can outshine my handiwork. Everywhere I go, I'm surrounded by rivals.",
      fr: "Je suis terriblement jaloux de quiconque parvient à surpasser mon travail. Partout où je vais, je suis entouré de rivaux.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Guild artisans are among the most ordinary people in the world until they set down their tools and take up an adventuring career. They understand the value of hard work and the importance of community, but they're vulnerable to sins of greed and covetousness.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les artisans des guildes comptent parmi les personnes les plus ordinaires du monde jusqu'à ce qu'ils déposent leurs outils et se lancent dans une carrière d'aventurier. Ils comprennent la valeur du travail acharné et l'importance de la communauté, mais ils sont vulnérables aux péchés de cupidité et de convoitise.",
        ],
      },
    ],
  },
};

export const HERMIT_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.HERMIT,
  personalityTraits: [
    {
      en: "I've been isolated for so long that I rarely speak, preferring gestures and the occasional grunt.",
      fr: "Je suis isolé depuis si longtemps que je parle rarement, préférant les gestes et un grognement occasionnel.",
    },
    {
      en: "I am utterly serene, even in the face of disaster.",
      fr: "Je suis totalement serein, même face au désastre.",
    },
    {
      en: "The leader of my community had something wise to say on every topic, and I am eager to share that wisdom.",
      fr: "Le chef de ma communauté avait quelque chose de sage à dire sur chaque sujet, et je suis impatient de partager cette sagesse.",
    },
    {
      en: "I feel tremendous empathy for all who suffer.",
      fr: "Je ressens une immense empathie pour tous ceux qui souffrent.",
    },
    {
      en: "I'm oblivious to etiquette and social expectations.",
      fr: "Je suis inconscient de l’étiquette et des attentes sociales.",
    },
    {
      en: "I connect everything that happens to me to a grand, cosmic plan.",
      fr: "Je relie tout ce qui m’arrive à un grand plan cosmique.",
    },
    {
      en: "I often get lost in my own thoughts and contemplation, becoming oblivious to my surroundings.",
      fr: "Je me perds souvent dans mes propres pensées et contemplations, devenant inconscient de mon environnement.",
    },
    {
      en: "I am working on a grand philosophical theory and love sharing my ideas.",
      fr: "Je suis reconnu pour mon travail et je tiens à ce que tout le monde l'apprécie. Je suis toujours surpris que les gens ne connaissent pas mon nom.",
    },
  ],
  ideals: [
    {
      en: "<strong>Greater Good.</strong> My gifts are meant to be shared with all, not used for my own benefit. (Good)",
      fr: "<strong>Le plus grand bien.</strong> Mes dons sont destinés à être partagés avec tous, et non utilisés à mon profit personnel. (Bon)",
    },
    {
      en: "<strong>Logic.</strong> Emotions must not cloud our sense of what is right and true, or our logical thinking. (Lawful)",
      fr: "<strong>Logique.</strong> Les émotions ne doivent pas obscurcir notre sens du juste et du vrai, ni notre raisonnement logique. (Loyal)",
    },
    {
      en: "<strong>Free Thinking.</strong> Inquiry and curiosity are the pillars of progress. (Chaotic)",
      fr: "<strong>Libre penseur.</strong> La recherche et la curiosité sont les piliers du progrès. (Chaotique)",
    },
    {
      en: "<strong>Power.</strong> Solitude and contemplation are paths toward mystical or magical power. (Evil)",
      fr: "<strong>Puissance.</strong> La solitude et la contemplation sont des voies vers le pouvoir mystique ou magique. (Mauvais)",
    },
    {
      en: "<strong>Live and Let Live.</strong> Meddling in the affairs of others only causes trouble. (Neutral)",
      fr: "<strong>Vivre et laisser vivre.</strong> Se mêler des affaires d'autrui ne fait que causer des ennuis. (Neutre)",
    },
    {
      en: "<strong>Self-Knowledge.</strong> If you know yourself, there's nothing left to know. (Any)",
      fr: "<strong>Se connaître.</strong> Si vous vous connaissez, il ne vous reste plus rien à savoir. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "Nothing is more important than the other members of my hermitage, order, or association.",
      fr: "Rien n’est plus important que les autres membres de mon ermitage, ordre ou association.",
    },
    {
      en: "I entered seclusion to hide from the ones who might still be hunting me. I must someday confront them.",
      fr: "Je me suis retiré pour me cacher de ceux qui pourraient encore me traquer. Un jour, je devrai les affronter.",
    },
    {
      en: "I'm still seeking the enlightenment I pursued in my seclusion, and it still eludes me.",
      fr: "Je suis toujours à la recherche de l’illumination que j’ai recherchée dans mon isolement, et elle m’échappe toujours.",
    },
    {
      en: "I entered seclusion because I loved someone I could not have.",
      fr: "Je suis entré en réclusion parce que j’aimais quelqu’un que je ne pouvais pas avoir.",
    },
    {
      en: "Should my discovery come to light, it could bring ruin to the world.",
      fr: "Si ma découverte venait à être révélée, elle pourrait entraîner la ruine du monde.",
    },
    {
      en: "My isolation gave me great insight into a great evil that only I can destroy.",
      fr: "Mon isolement m’a donné une grande compréhension d’un grand mal que moi seul peux détruire.",
    },
  ],
  flaws: [
    {
      en: "Now that I've returned to the world, I enjoy its delights a little too much.",
      fr: "Maintenant que je suis de retour dans le monde, j'apprécie un peu trop ses délices.",
    },
    {
      en: "I harbor dark, bloodthirsty thoughts that my isolation and meditation failed to quell.",
      fr: "J’ai des pensées sombres et sanguinaires que mon isolement et ma méditation n’ont pas réussi à apaiser.",
    },
    {
      en: "I am dogmatic in my thoughts and philosophy.",
      fr: "Je suis dogmatique dans mes pensées et ma philosophie.",
    },
    {
      en: "I let my need to win arguments overshadow friendships and harmony.",
      fr: "J’ai laissé mon besoin de gagner des disputes éclipser les amitiés et l’harmonie.",
    },
    {
      en: "I'd risk too much to uncover a lost bit of knowledge.",
      fr: "Je risquerais trop pour découvrir un peu de connaissance perdue.",
    },
    {
      en: "I like keeping secrets and won't share them with anyone.",
      fr: "J'aime garder des secrets et je ne les partagerai avec personne.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Some hermits are well suited to a life of seclusion, whereas others chafe against it and long for company. Whether they embrace solitude or long to escape it, the solitary life shapes their attitudes and ideals. A few are driven slightly mad by their years apart from society.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Certains ermites sont faits pour vivre seuls tandis que d'autres regimbent contre leur isolement et se languissent d'un peu de compagnie. Qu'ils apprécient leur solitude ou espèrent lui échapper, leur vie isolée a façonné leur attitude et leurs idéaux. Quelques-uns ont légèrement sombré dans la folie après des années passées à l'écart de toute société.",
        ],
      },
    ],
  },
};

export const NOBLE_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.NOBLE,
  personalityTraits: [
    {
      en: "My eloquent flattery makes everyone I talk to feel like the most wonderful and important person in the world.",
      fr: "Mes flatteries éloquentes font que chaque personne à qui je parle se sent comme la personne la plus merveilleuse et la plus importante du monde.",
    },
    {
      en: "The common folk love me for my kindness and generosity.",
      fr: "Les gens ordinaires m’aiment pour ma gentillesse et ma générosité.",
    },
    {
      en: "No one could doubt by looking at my regal bearing that I am a cut above the unwashed masses.",
      fr: "Personne ne pourrait douter, en voyant mon allure royale, que je suis au-dessus des masses non lavées.",
    },
    {
      en: "I take great pains to always look my best and follow the latest fashions.",
      fr: "Je m'efforce toujours d'être au meilleur de ma forme et de suivre les dernières modes.",
    },
    {
      en: "I don't like to get my hands dirty, and I won't be caught dead in unsuitable accommodations.",
      fr: "Je n'aime pas me salir les mains et je ne me laisserai pas surprendre mort dans un logement inadapté.",
    },
    {
      en: "Despite my noble birth, I do not place myself above other folk. We all have the same blood.",
      fr: "Malgré ma noble naissance, je ne me place pas au-dessus des autres. Nous avons tous le même sang.",
    },
    {
      en: "My favor, once lost, is lost forever.",
      fr: "Ma faveur, une fois perdue, est perdue à jamais.",
    },
    {
      en: "If you do me an injury, I will crush you, ruin your name, and salt your fields.",
      fr: "Si tu me fais du mal, je t'écraserai, je ruinerai ton nom et je salerai tes champs.",
    },
  ],
  ideals: [
    {
      en: "<strong>Respect.</strong> My gifts are meant to be shared with all, not used for my own benefit. (Good)",
      fr: "<strong>Respect.</strong> Je mérite le respect de par ma position, mais chacun, quel que soit son statut, mérite d'être traité avec dignité. (Bon)",
    },
    {
      en: "<strong>Responsibility.</strong> Emotions must not cloud our sense of what is right and true, or our logical thinking. (Lawful)",
      fr: "<strong>Responsabilité.</strong> Il est de mon devoir de respecter l'autorité de mes supérieurs, tout comme mes subordonnés doivent respecter la mienne. (Loyal)",
    },
    {
      en: "<strong>Independence.</strong> Inquiry and curiosity are the pillars of progress. (Chaotic)",
      fr: "<strong>Indépendence.</strong> Je dois prouver que je peux me débrouiller sans être gâté par ma famille. (Chaotique)",
    },
    {
      en: "<strong>Power.</strong> Solitude and contemplation are paths toward mystical or magical power. (Evil)",
      fr: "<strong>Pouvoir.</strong> Si je parviens à obtenir plus de pouvoir, personne ne me dira quoi faire. (Mauvais)",
    },
    {
      en: "<strong>Family.</strong> Meddling in the affairs of others only causes trouble. (Neutral)",
      fr: "<strong>Famille.</strong> Le sang est plus épais que l'eau. (N'importe lequel)",
    },
    {
      en: "<strong>Noble Obligation.</strong> If you know yourself, there's nothing left to know. (Any)",
      fr: "<strong>Noble devoir.</strong> Il est de mon devoir de protéger et de prendre soin de mes subordonnés. (Bon)",
    },
  ],
  bonds: [
    {
      en: "I will face any challenge to win the approval of my family.",
      fr: "Je ferai face à tous les défis pour gagner l’approbation de ma famille.",
    },
    {
      en: "My house's alliance with another noble family must be sustained at all costs.",
      fr: "L’alliance de ma maison avec une autre famille noble doit être maintenue à tout prix.",
    },
    {
      en: "Nothing is more important than the other members of my family.",
      fr: "Rien n’est plus important que les autres membres de ma famille.",
    },
    {
      en: "I am in love with the heir of a family that my family despises.",
      fr: "Je suis amoureux de l'héritier d'une famille que ma famille méprise.",
    },
    {
      en: "My loyalty to my sovereign is unwavering.",
      fr: "Ma loyauté envers mon souverain est inébranlable.",
    },
    {
      en: "The common folk must see me as a hero of the people.",
      fr: "Les gens ordinaires doivent me voir comme un héros du peuple.",
    },
  ],
  flaws: [
    {
      en: "I secretly believe that everyone is beneath me.",
      fr: "Je crois secrètement que tout le monde est inférieur à moi.",
    },
    {
      en: "I hide a truly scandalous secret that could ruin my family forever.",
      fr: "Je cache un secret vraiment scandaleux qui pourrait ruiner ma famille à jamais.",
    },
    {
      en: "I too often hear veiled insults and threats in every word addressed to me, and I'm quick to anger.",
      fr: "J'entends trop souvent des insultes et des menaces voilées dans chaque mot qui m'est adressé, et je suis prompt à la colère.",
    },
    {
      en: "I have an insatiable desire for carnal pleasures.",
      fr: "J'ai un désir insatiable de plaisirs charnels.",
    },
    {
      en: "In fact, the world does revolve around me.",
      fr: "En fait, le monde tourne autour de moi.",
    },
    {
      en: "By my words and actions, I often bring shame to my family.",
      fr: "Par mes paroles et mes actes, je fais souvent honte à ma famille.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Nobles are born and raised to a very different lifestyle than most people ever experience, and their personalities reflect that upbringing. A noble title comes with a plethora of bonds –responsibilities to family, to other nobles (including the sovereign), to the people entrusted to the family's care, or even to the title itself. But this responsibility is often a good way to undermine a noble.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les nobles grandissent dans un style de vie très différent de celui des autres gens et leur personnalité reflète leur éducation. Un titre de noblesse s'accompagne de quantités d'obligations : des responsabilités envers sa famille, envers les autres nobles (y compris le souverain), envers le peuple con.fié à la tutelle de sa famille et même envers le titre en lui-même. Mais ces responsabilités sont aussi un excellent moyen de discréditer un aristocrate.",
        ],
      },
    ],
  },
};

export const OUTLANDER_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.OUTLANDER,
  personalityTraits: [
    {
      en: "I'm driven by a wanderlust that led me away from home.",
      fr: "Je suis animé par une envie de voyager qui m'a éloigné de chez moi.",
    },
    {
      en: "I watch over my friends as if they were a litter of newborn pups.",
      fr: "Je veille sur mes amis comme s’ils étaient une portée de chiots nouveau-nés.",
    },
    {
      en: "I once ran twenty-five miles without stopping to warn my clan of an approaching orc horde. I'd do it again if I had to.",
      fr: "Un jour, j'ai couru quarante kilomètres sans m'arrêter pour prévenir mon clan de l'approche d'une horde d'orques. Je le referais s'il le fallait.",
    },
    {
      en: "I have a lesson for every situation, drawn from observing nature.",
      fr: "J’ai une leçon pour chaque situation, tirée de l’observation de la nature.",
    },
    {
      en: "I place no stock in wealthy or well-mannered folk. Money and manners won't save you from a hungry owlbear.",
      fr: "Je n'accorde aucune valeur aux gens riches ou bien élevés. L'argent et les bonnes manières ne vous sauveront pas d'un ours-hibou affamé.",
    },
    {
      en: "I'm always picking things up, absently fiddling with them, and sometimes accidentally breaking them.",
      fr: "Je ramasse toujours des objets, je les tripote distraitement et parfois je les casse accidentellement.",
    },
    {
      en: "I feel far more comfortable around animals than people.",
      fr: "Je me sens beaucoup plus à l’aise avec les animaux qu’avec les gens.",
    },
    {
      en: "I was, in fact, raised by wolves.",
      fr: "En fait, j’ai été élevé par des loups.",
    },
  ],
  ideals: [
    {
      en: "<strong>Change.</strong> Life is like the seasons, in constant change, and we must change with it. (Chaotic)",
      fr: "<strong>Changement.</strong> La vie est comme les saisons, en constante évolution, et nous devons évoluer avec elle. (Chaotique)",
    },
    {
      en: "<strong>Greater Good.</strong> It is each person's responsibility to make the most happiness for the whole tribe. (Good)",
      fr: "<strong>Le plus grand bien.</strong> Il est de la responsabilité de chacun de contribuer au bonheur de toute la tribu. (Bon)",
    },
    {
      en: "<strong>Honor.</strong> If I dishonor myself, I dishonor my whole clan. (Lawful)",
      fr: "<strong>Honneur.</strong> Si je me déshonore, je déshonore tout mon clan. (Loyal)",
    },
    {
      en: "<strong>Might.</strong> The strongest are meant to rule. (Evil)",
      fr: "<strong>Puissance.</strong> Les plus forts sont censés régner. (Mauvais)",
    },
    {
      en: "<strong>Nature.</strong> The natural world is more important than all the constructs of civilization. (Neutral)",
      fr: "<strong>Nature.</strong> Le monde naturel est plus important que toutes les constructions de la civilisation. (Neutre)",
    },
    {
      en: "<strong>Glory.</strong> I must earn glory in battle, for myself and my clan. (Any)",
      fr: "<strong>Gloire.</strong> Je dois gagner la gloire au combat, pour moi et mon clan. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "My family, clan, or tribe is the most important thing in my life, even when they are far from me.",
      fr: "Ma famille, mon clan ou ma tribu sont la chose la plus importante dans ma vie, même quand ils sont loin de moi.",
    },
    {
      en: "An injury to the unspoiled wilderness of my home is an injury to me.",
      fr: "Une blessure à la nature sauvage et intacte de ma maison est une blessure envers moi.",
    },
    {
      en: "I will bring terrible wrath down on the evildoers who destroyed my homeland.",
      fr: "Je ferai venir une colère terrible sur les méchants qui ont détruit ma patrie.",
    },
    {
      en: "I am the last of my tribe, and it is up to me to ensure their names enter legend.",
      fr: "Je suis le dernier de ma tribu, et c'est à moi de faire en sorte que leurs noms entrent dans la légende.",
    },
    {
      en: "I suffer awful visions of a coming disaster and will do anything to prevent it.",
      fr: "Je souffre de visions terribles d’un désastre à venir et je ferai tout pour l’empêcher.",
    },
    {
      en: "It is my duty to provide children to sustain my tribe.",
      fr: "Il est de mon devoir de fournir des enfants pour soutenir ma tribu.",
    },
  ],
  flaws: [
    {
      en: "I am too enamored of ale, wine, and other intoxicants.",
      fr: "Je suis trop amoureux de la bière, du vin et d’autres boissons enivrantes.",
    },
    {
      en: "There's no room for caution in a life lived to the fullest.",
      fr: "Il n’y a pas de place pour la prudence dans une vie vécue pleinement.",
    },
    {
      en: "I remember every insult I've received and nurse a silent resentment toward anyone who's ever wronged me.",
      fr: "Je me souviens de chaque insulte que j'ai reçue et je nourris un ressentiment silencieux envers quiconque m'a fait du tort.",
    },
    {
      en: "I am slow to trust members of other races, tribes, and societies.",
      fr: "Je suis lent à faire confiance aux membres d’autres races, tribus et sociétés.",
    },
    {
      en: "Violence is my answer to almost any challenge.",
      fr: "La violence est ma réponse à presque tous les défis.",
    },
    {
      en: "Don't expect me to save those who can't save themselves. It is nature's way that the strong thrive and the weak perish.",
      fr: "N'espérez pas que je sauve ceux qui ne peuvent se sauver eux-mêmes. C'est dans la nature que les forts prospèrent et que les faibles périssent.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Often considered rude and uncouth among civilized folk, outlanders have little respect for the niceties of life in the cities. The ties of tribe, clan, family, and the natural world of which they are a part are the most important bonds to most outlanders.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les personnes civilisées considèrent souvent les habitants des terres sauvages comme des individus rustres et grossiers. Ces derniers n'ont d'ailleurs que peu de respect pour les mondanités des citadins. Pour eux, ce qui compte, ce sont les liens avec la tribu, le clan, la famille et le monde naturel dont ils font partie.",
        ],
      },
    ],
  },
};

export const SAILOR_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.SAILOR,
  personalityTraits: [
    {
      en: "My friends know they can rely on me, no matter what.",
      fr: "Mes amis savent qu’ils peuvent compter sur moi, quoi qu’il arrive.",
    },
    {
      en: "I work hard so that I can play hard when the work is done.",
      fr: "Je travaille dur pour pouvoir jouer dur une fois le travail terminé.",
    },
    {
      en: "I enjoy sailing into new ports and making new friends over a flagon of ale.",
      fr: "J'aime naviguer vers de nouveaux ports et me faire de nouveaux amis autour d'une chope de bière.",
    },
    {
      en: "I stretch the truth for the sake of a good story.",
      fr: "J'exagère la vérité pour le bien d'une bonne histoire.",
    },
    {
      en: "To me, a tavern brawl is a nice way to get to know a new city.",
      fr: "Pour moi, une bagarre dans une taverne est une bonne façon de découvrir une nouvelle ville.",
    },
    {
      en: "I never pass up a friendly wager.",
      fr: "Je ne laisse jamais passer un pari amical.",
    },
    {
      en: "My language is as foul as an otyugh nest.",
      fr: "Mon langage est aussi sale qu'un nid d'otyugh.",
    },
    {
      en: "I like a job well done, especially if I can convince someone else to do it.",
      fr: "J'aime le travail bien fait, surtout si je peux convaincre quelqu'un d'autre de le faire.",
    },
  ],
  ideals: [
    {
      en: "<strong>Respect.</strong> The thing that keeps a ship together is mutual respect between captain and crew. (Good)",
      fr: "<strong>Respect.</strong> Ce qui maintient la cohésion d'un navire, c'est le respect mutuel entre le capitaine et l'équipage. (Bon)",
    },
    {
      en: "<strong>Fairness.</strong> We all do the work, so we all share in the rewards. (Lawful)",
      fr: "<strong>Équité.</strong> Nous travaillons tous ensemble, nous en partageons donc tous les bénéfices. (Loyal)",
    },
    {
      en: "<strong>Freedom.</strong> The sea is freedom-the freedom to go anywhere and do anything. (Chaotic)",
      fr: "<strong>Liberté.</strong> La mer, c'est la liberté – la liberté d'aller où l'on veut et de faire ce qu'on veut. (Chaotique)",
    },
    {
      en: "<strong>Mastery.</strong> I'm a predator, and the other ships on the sea are my prey. (Evil)",
      fr: "<strong>Domination.</strong> Je suis un prédateur, et les autres navires en mer sont mes proies. (Mauvais)",
    },
    {
      en: "<strong>People.</strong> I'm committed to my crewmates, not to ideals. (Neutral)",
      fr: "<strong>Autrui.</strong> Je m'engage envers mes coéquipiers, pas envers mes idéaux. (Neutre)",
    },
    {
      en: "<strong>Aspiration.</strong> Someday I'll own my own ship and chart my own destiny. (Any)",
      fr: "<strong>Aspiration.</strong> Un jour, je serai maître de mon propre navire et je tracerai mon propre destin. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "I'm loyal to my captain first, everything else second.",
      fr: "Je suis d'abord fidèle à mon capitaine, tout le reste ensuite.",
    },
    {
      en: "The ship is most important – crewmates and captains come and go.",
      fr: "Le navire est ce qui compte le plus : les membres d’équipage et les capitaines vont et viennent.",
    },
    {
      en: "I'll always remember my first ship.",
      fr: "Je me souviendrai toujours de mon premier navire.",
    },
    {
      en: "In a harbor town, I have a paramour whose eyes nearly stole me from the sea.",
      fr: "Dans une ville portuaire, j'ai un amant dont les yeux ont failli me voler à la mer.",
    },
    {
      en: "I was cheated out of my fair share of the profits, and I want to get my due.",
      fr: "J'ai été privé de ma juste part des bénéfices et je veux récupérer ce qui me revient.",
    },
    {
      en: "Ruthless pirates murdered my captain and crewmates, plundered our ship, and left me to die. Vengeance will be mine.",
      fr: "Des pirates sans pitié ont assassiné mon capitaine et mes compagnons d'équipage, pillé notre navire et m'ont abandonné à la mort. Ma vengeance sera mienne.",
    },
  ],
  flaws: [
    {
      en: "I follow orders, even if I think they're wrong.",
      fr: "Je suis les ordres, même si je pense qu'ils sont faux.",
    },
    {
      en: "I'll say anything to avoid having to do extra work.",
      fr: "Je dirais n'importe quoi pour éviter d'avoir à faire du travail supplémentaire.",
    },
    {
      en: "Once someone questions my courage, I never back down no matter how dangerous the situation.",
      fr: "Une fois que quelqu’un remet en question mon courage, je ne recule jamais, quelle que soit la dangerosité de la situation.",
    },
    {
      en: "Once I start drinking, it's hard for me to stop.",
      fr: "Une fois que je commence à boire, il m'est difficile d'arrêter.",
    },
    {
      en: "I can't help but pocket loose coins and other trinkets I come across.",
      fr: "Je ne peux pas m'empêcher de mettre dans ma poche les pièces de monnaie et autres bibelots que je trouve.",
    },
    {
      en: "My pride will probably lead to my destruction.",
      fr: "Mon orgueil mènera probablement à ma destruction.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Sailors can be a rough lot, but the responsibilities of life on a ship make them generally reliable as well. Life aboard a ship shapes their outlook and forms their most important attachments.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les marins sont parfois très rudes, mais les responsabilités liées à la vie en mer en font aussi des gens fiables. La vie en mer façonne leur vision du monde et décide de leurs attaches.",
        ],
      },
    ],
  },
};

export const SAGE_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.SAGE,
  personalityTraits: [
    {
      en: "I use polysyllabic words that convey the impression of great erudition.",
      fr: "J'utilise des mots polysyllabiques qui donnent l'impression d'une grande érudition.",
    },
    {
      en: "I've read every book in the world's greatest libraries – or I like to boast that I have.",
      fr: "J'ai lu tous les livres des plus grandes bibliothèques du monde – ou du moins j'aime me vanter de l'avoir fait.",
    },
    {
      en: "I'm used to helping out those who aren't as smart as I am, and I patiently explain anything and everything to others.",
      fr: "J'ai l'habitude d'aider ceux qui ne sont pas aussi intelligents que moi et j'explique patiemment tout et n'importe quoi aux autres.",
    },
    {
      en: "There's nothing I like more than a good mystery.",
      fr: "Il n’y a rien que j’aime plus qu’un bon mystère.",
    },
    {
      en: "I'm willing to listen to every side of an argument before I make my own judgment.",
      fr: "Je suis prêt à écouter tous les côtés d’un argument avant de me faire mon propre jugement.",
    },
    {
      en: "I… speak… slowly… when talking… to idiots,… which… almost… everyone… is… compared… to me.",
      fr: "Je… parle… lentement… quand je parle… à des idiots,… ce que… presque… tout le monde… fait… comparé… à moi.",
    },
    {
      en: "I am horribly, horribly awkward in social situations.",
      fr: "Je suis horriblement, horriblement maladroit dans les situations sociales.",
    },
    {
      en: "I'm convinced that people are always trying to steal my secrets.",
      fr: "Je suis convaincu que les gens essaient toujours de voler mes secrets.",
    },
  ],
  ideals: [
    {
      en: "<strong>Knowledge.</strong> The path to power and self-improvement is through knowledge. (Neutral)",
      fr: "<strong>Connaissance.</strong> La voie du pouvoir et de l'épanouissement personnel passe par la connaissance. (Neutre)",
    },
    {
      en: "<strong>Beauty.</strong> What is beautiful points us beyond itself toward what is true. (Good)",
      fr: "<strong>Beauté.</strong> Le beau nous oriente au-delà de lui-même vers le vrai. (Bon)",
    },
    {
      en: "<strong>Logic.</strong> Emotions must not cloud our logical thinking. (Lawful)",
      fr: "<strong>Logique.</strong> Les émotions ne doivent pas obscurcir notre raisonnement logique. (Loyal)",
    },
    {
      en: "<strong>No Limits.</strong> Nothing should fetter the infinite possibility inherent in all existence. (Chaotic)",
      fr: "<strong>Sans limites.</strong> Rien ne devrait entraver les possibilités infinies inhérentes à toute existence. (Chaotique)",
    },
    {
      en: "<strong>Power.</strong> Knowledge is the path to power and domination. (Evil)",
      fr: "<strong>Pouvoir.</strong> La connaissance est la voie du pouvoir et de la domination. (Mauvais)",
    },
    {
      en: "<strong>Self-Improvement.</strong> The goal of a life of study is the betterment of oneself. (Any)",
      fr: "<strong>Amélioration de soi.</strong> Le but d'une vie d'étude est de s'améliorer soi-même. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "It is my duty to protect my students.",
      fr: "Il est de mon devoir de protéger mes élèves.",
    },
    {
      en: "I have an ancient text that holds terrible secrets that must not fall into the wrong hands.",
      fr: "J'ai un texte ancien qui contient de terribles secrets qui ne doivent pas tomber entre de mauvaises mains.",
    },
    {
      en: "I work to preserve a library, university, scriptorium, or monastery.",
      fr: "Je travaille à la préservation d’une bibliothèque, d’une université, d’un scriptorium ou d’un monastère.",
    },
    {
      en: "My life's work is a series of tomes related to a specific field of lore.",
      fr: "L’œuvre de ma vie est une série de tomes liés à un domaine spécifique de la tradition.",
    },
    {
      en: "I've been searching my whole life for the answer to a certain question.",
      fr: "J'ai cherché toute ma vie la réponse à une certaine question.",
    },
    {
      en: "I sold my soul for knowledge. I hope to do great deeds and win it back.",
      fr: "J'ai vendu mon âme pour le savoir. J'espère accomplir de grandes actions et la regagner.",
    },
  ],
  flaws: [
    {
      en: "I am easily distracted by the promise of information.",
      fr: "Je suis facilement distrait par la promesse d’informations.",
    },
    {
      en: "Most people scream and run when they see a demon. I stop and take notes on its anatomy.",
      fr: "La plupart des gens crient et courent à la vue d'un démon. Je m'arrête et prends des notes sur son anatomie.",
    },
    {
      en: "Unlocking an ancient mystery is worth the price of a civilization.",
      fr: "Débloquer un mystère ancien vaut le prix d’une civilisation.",
    },
    {
      en: "I overlook obvious solutions in favor of complicated ones.",
      fr: "Je néglige les solutions évidentes au profit de solutions plus complexes.",
    },
    {
      en: "I speak without really thinking through my words, invariably insulting others.",
      fr: "Je parle sans vraiment réfléchir à mes mots, insultant invariablement les autres.",
    },
    {
      en: "I can't keep a secret to save my life, or anyone else's.",
      fr: "Je ne peux pas garder un secret pour sauver ma vie ou celle de quelqu'un d'autre.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Sages are defined by their extensive studies, and their characteristics reflect this life of study. Devoted to scholarly pursuits, a sage values knowledge highly – sometimes in its own right, sometimes as a means toward other ideals.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un sage se définit par ses études et sa personnalité reflète cette vie d'apprentissage. Il se consacre à l'acquisition du savoir et accorde une grande importance aux connaissances, parfois pour leur propre valeur intrinsèque, parfois parce qu'elles permettent d'accéder à d'autres idéaux.",
        ],
      },
    ],
  },
};

export const SOLDIER_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.SOLDIER,
  personalityTraits: [
    {
      en: "I'm always polite and respectful.",
      fr: "Je suis toujours poli et respectueux.",
    },
    {
      en: "I'm haunted by memories of war. I can't get the images of violence out of my mind.",
      fr: "Je suis hanté par les souvenirs de la guerre. Je n'arrive pas à chasser les images de violence de mon esprit.",
    },
    {
      en: "I've lost too many friends, and I'm slow to make new ones.",
      fr: "J'ai perdu trop d'amis et je suis lent à m'en faire de nouveaux.",
    },
    {
      en: "I'm full of inspiring and cautionary tales from my military experience relevant to almost every combat situation.",
      fr: "Je suis plein d’histoires inspirantes et édifiantes tirées de mon expérience militaire, pertinentes pour presque toutes les situations de combat.",
    },
    {
      en: "I can stare down a hell hound without flinching.",
      fr: "Je peux fixer un chien de l'enfer sans broncher.",
    },
    {
      en: "I enjoy being strong and like breaking things.",
      fr: "J'aime être fort et j'aime casser des choses.",
    },
    {
      en: "I have a crude sense of humor.",
      fr: "J'ai un sens de l'humour grossier.",
    },
    {
      en: "I face problems head-on. A simple, direct solution is the best path to success.",
      fr: "J'affronte les problèmes de front. Une solution simple et directe est la meilleure voie vers le succès.",
    },
  ],
  ideals: [
    {
      en: "<strong>Greater Good.</strong> Our lot is to lay down our lives in defense of others. (Good)",
      fr: "<strong>Le plus grand bien.</strong> Notre destin est de donner notre vie pour défendre les autres. (Bon)",
    },
    {
      en: "<strong>Responsibility.</strong> I do what I must and obey just authority. (Lawful)",
      fr: "<strong>Responsabilité.</strong> Je fais ce que je dois et obéis à l'autorité légitime. (Loyal)",
    },
    {
      en: "<strong>Independence.</strong> When people follow orders blindly, they embrace a kind of tyranny. (Chaotic)",
      fr: "<strong>Indépendance.</strong> Quand les gens obéissent aveuglément aux ordres, ils adoptent une forme de tyrannie. (Chaotique)",
    },
    {
      en: "<strong>Might.</strong> In life as in war, the stronger force wins. (Evil)",
      fr: "<strong>Puissance.</strong> Dans la vie comme à la guerre, c'est le plus fort qui l'emporte. (Mauvais)",
    },
    {
      en: "<strong>Live and Let Live.</strong> Ideals aren't worth killing over or going to war for. (Neutral)",
      fr: "<strong>Vivre et laisser vivre.</strong> Les idéaux ne valent pas la peine de tuer ou de faire la guerre. (Neutre)",
    },
    {
      en: "<strong>Nation.</strong> My city, nation, or people are all that matter. (Any)",
      fr: "<strong>Nation.</strong> Ma ville, ma nation ou mon peuple sont tout ce qui compte. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "I would still lay down my life for the people I served with.",
      fr: "Je donnerais encore ma vie pour les gens avec qui j’ai servi.",
    },
    {
      en: "Someone saved my life on the battlefield. To this day, I will never leave a friend behind.",
      fr: "Quelqu'un m'a sauvé la vie sur le champ de bataille. À ce jour, je n'abandonnerai jamais un ami.",
    },
    {
      en: "My honor is my life.",
      fr: "Mon honneur c'est ma vie.",
    },
    {
      en: "I'll never forget the crushing defeat my company suffered or the enemies who dealt it.",
      fr: "Je n'oublierai jamais la défaite écrasante subie par mon entreprise ni les ennemis qui l'ont infligée.",
    },
    {
      en: "Those who fight beside me are those worth dying for.",
      fr: "Ceux qui se battent à mes côtés sont ceux pour qui il vaut la peine de mourir.",
    },
    {
      en: "I fight for those who cannot fight for themselves.",
      fr: "Je me bats pour ceux qui ne peuvent pas se battre pour eux-mêmes.",
    },
  ],
  flaws: [
    {
      en: "The monstrous enemy we faced in battle still leaves me quivering with fear.",
      fr: "L’ennemi monstrueux auquel nous avons fait face au combat me laisse encore tremblant de peur.",
    },
    {
      en: "I have little respect for anyone who is not a proven warrior.",
      fr: "J’ai peu de respect pour quiconque n’est pas un guerrier éprouvé.",
    },
    {
      en: "I made a terrible mistake in battle that cost many lives – and I would do anything to keep that mistake secret.",
      fr: "J’ai commis une terrible erreur au combat qui a coûté de nombreuses vies – et je ferais n’importe quoi pour garder cette erreur secrète.",
    },
    {
      en: "My hatred of my enemies is blind and unreasoning.",
      fr: "Ma haine envers mes ennemis est aveugle et déraisonnable.",
    },
    {
      en: "I obey the law, even if the law causes misery.",
      fr: "J'obéis à la loi, même si la loi cause de la misère.",
    },
    {
      en: "I'd rather eat my armor than admit when I'm wrong.",
      fr: "Je préfère manger mon armure plutôt que d'admettre que j'ai tort.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The horrors of war combined with the rigid discipline of military service leave their mark on all soldiers, shaping their ideals, creating strong bonds, and often leaving them scarred and vulnerable to fear, shame, and hatred.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les horreurs de la guerre et la discipline rigide de l'armée laissent leur marque sur tous les soldats, façonnant leurs idéaux, créant des liens solides et les laissant souvent couverts de cicatrices et vulnérables à la peur, la honte et la haine.",
        ],
      },
    ],
  },
};

export const URCHIN_CHARACTERISTICS: BackgroundCharacteristics = {
  name: BackgroundName.URCHIN,
  personalityTraits: [
    {
      en: "I hide scraps of food and trinkets away in my pockets.",
      fr: "Je cache des restes de nourriture et des bibelots dans mes poches.",
    },
    {
      en: "I ask a lot of questions.",
      fr: "Je pose beaucoup de questions.",
    },
    {
      en: "I like to squeeze into small places where no one else can get to me.",
      fr: "J'aime me faufiler dans de petits endroits où personne d'autre ne peut m'atteindre.",
    },
    {
      en: "I sleep with my back to a wall or tree, with everything I own wrapped in a bundle in my arms.",
      fr: "Je dors le dos contre un mur ou un arbre, avec tout ce que je possède enveloppé dans un paquet dans mes bras.",
    },
    {
      en: "I eat like a pig and have bad manners.",
      fr: "Je mange comme un cochon et j'ai de mauvaises manières.",
    },
    {
      en: "I think anyone who's nice to me is hiding evil intent.",
      fr: "Je pense que quiconque est gentil avec moi cache une mauvaise intention.",
    },
    {
      en: "I don't like to bathe.",
      fr: "Je n'aime pas me baigner.",
    },
    {
      en: "I bluntly say what other people are hinting at or hiding.",
      fr: "Je dis sans détour ce que les autres suggèrent ou cachent.",
    },
  ],
  ideals: [
    {
      en: "<strong>Respect.</strong> All people, rich or poor, deserve respect. (Good)",
      fr: "<strong>Respect.</strong> Tous, riches ou pauvres, méritent le respect. (Bon)",
    },
    {
      en: "<strong>Community.</strong> We have to take care of each other, because no one else is going to do it. (Lawful)",
      fr: "<strong>Communauté.</strong> Nous devons prendre soin les uns des autres, car personne d'autre ne le fera. (Loyal)",
    },
    {
      en: "<strong>Change.</strong> The low are lifted up, and the high and mighty are brought down. Change is the nature of things. (Chaotic)",
      fr: "<strong>Changement.</strong> Les humbles sont élevés, et les puissants sont abaissés. Le changement est dans la nature des choses. (Chaotique)",
    },
    {
      en: "<strong>Retribution.</strong> The rich need to be shown what life and death are like in the gutters. (Evil)",
      fr: "<strong>Représailles.</strong> Il faut montrer aux riches ce que sont la vie et la mort dans les caniveaux. (Mauvais)",
    },
    {
      en: "<strong>People.</strong> I help the people who help me-that's what keeps us alive. (Neutral)",
      fr: "<strong>Autrui.</strong> J'aide ceux qui m'aident ; c'est ce qui nous maintient en vie. (Neutre)",
    },
    {
      en: "<strong>Aspiration.</strong> I'm going to prove that I'm worthy of a better life. (Any)",
      fr: "<strong>Aspiration.</strong> Je vais prouver que je mérite une vie meilleure. (N'importe lequel)",
    },
  ],
  bonds: [
    {
      en: "My town or city is my home, and I'll fight to defend it.",
      fr: "Ma ville est ma maison et je me battrai pour la défendre.",
    },
    {
      en: "I sponsor an orphanage to keep others from enduring what I was forced to endure.",
      fr: "Je parraine un orphelinat pour éviter à d’autres de subir ce que j’ai été obligé de subir.",
    },
    {
      en: "I owe my survival to another urchin who taught me to live on the streets.",
      fr: "Je dois ma survie à un autre gamin qui m’a appris à vivre dans la rue.",
    },
    {
      en: "I owe a debt I can never repay to the person who took pity on me.",
      fr: "J’ai une dette que je ne pourrai jamais rembourser envers la personne qui a eu pitié de moi.",
    },
    {
      en: "I escaped my life of poverty by robbing an important person, and I'm wanted for it.",
      fr: "J'ai échappé à ma vie de pauvreté en volant une personne importante, et je suis recherché pour cela.",
    },
    {
      en: "No one else should have to endure the hardships I've been through.",
      fr: "Personne d’autre ne devrait avoir à endurer les difficultés que j’ai traversées.",
    },
  ],
  flaws: [
    {
      en: "If I'm outnumbered, I will run away from a fight.",
      fr: "Si je suis en infériorité numérique, je fuirai le combat.",
    },
    {
      en: "Gold seems like a lot of money to me, and I'll do just about anything for more of it.",
      fr: "L’or me semble être une somme d’argent importante, et je ferais presque n’importe quoi pour en avoir davantage.",
    },
    {
      en: "I will never fully trust anyone other than myself.",
      fr: "Je ne ferai jamais entièrement confiance à personne d’autre qu’à moi-même.",
    },
    {
      en: "I'd rather kill someone in their sleep then fight fair.",
      fr: "Je préfère tuer quelqu'un dans son sommeil plutôt que de me battre loyalement.",
    },
    {
      en: "It's not stealing if I need it more than someone else.",
      fr: "Ce n’est pas du vol si j’en ai plus besoin que quelqu’un d’autre.",
    },
    {
      en: "People who can't take care of themselves get what they deserve.",
      fr: "Les gens qui ne peuvent pas prendre soin d’eux-mêmes obtiennent ce qu’ils méritent.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Urchins are shaped by lives of desperate poverty, for good and for ill. They tend to be driven either by a commitment to the people with whom they shared life on the street or by a burning desire to find a better life and maybe get some payback on all the rich people who treated them badly.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La pauvreté façonne la personnalité des enfants des rues, pour le meilleur et pour le pire. lis sont souvent animés d'une immense dévotion envers les gens avec qui ils ont partagé leur existence dans la rue ou par un ardent désir de mener une vie meilleure ... et peut-être de se venger de tous les nantis qui les ont si mal traités.",
        ],
      },
    ],
  },
};

export const BACKGROUND_CHARACTERISTICS = [
  ACOLYTE_CHARACTERISTICS,
  CHARLATAN_CHARACTERISTICS,
  CRIMINAL_CHARACTERISTICS,
  ENTERTAINER_CHARACTERISTICS,
  FOLK_HERO_CHARACTERISTICS,
  GUILD_ARTISAN_CHARACTERISTICS,
  HERMIT_CHARACTERISTICS,
  NOBLE_CHARACTERISTICS,
  OUTLANDER_CHARACTERISTICS,
  SAILOR_CHARACTERISTICS,
  SAGE_CHARACTERISTICS,
  SOLDIER_CHARACTERISTICS,
  URCHIN_CHARACTERISTICS,
];
