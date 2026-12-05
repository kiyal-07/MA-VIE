const annee = 2026;

/* ===== À PERSONNALISER ===== */
const surnom = "MA DEMOISSELLE"; // comment tu l'appelles
const signature = "TON PRÉNOM ✨🫶🏾"; // comment tu signes
const numeroWhatsApp = "TONNUMERO"; // ton numéro, format international, sans + ni espaces (ex : 22507000000)
const photos = [
  "picture/fond1.jpg",
  "picture/fond2.jpg",
  "picture/fond3.jpg",
  "picture/fond4.jpg",
  "picture/fond5.jpg",
  "picture/fond6.jpg",
];
/* =========================== */

document.getElementById("nom").textContent = surnom.toUpperCase();

/* ----- Fond : défilement d'images ----- */
const fond = document.getElementById("fond");
const diapos = [];
photos.forEach(function (chemin) {
  const diapo = document.createElement("div");
  diapo.className = "diapo";
  diapo.style.backgroundImage = `url("${chemin}")`;
  fond.appendChild(diapo);
  diapos.push(diapo);
});
let courante = 0;
diapos[0].classList.add("active");
setInterval(function () {
  diapos[courante].classList.remove("active");
  courante = (courante + 1) % diapos.length;
  diapos[courante].classList.add("active");
}, 6000);

/* ----- Calendrier ----- */
const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const jourFinal = new Date(annee, 11, 25);
const nouvelAn = new Date(annee + 1, 0, 1);

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  `Bienvenue dans ton calendrier, ${surnom} 💙 Je suis vraiment désolé du retard, ma vie : je voulais tellement que le tien soit spécial. J'espère que tu l'apprécieras. 24 petits mots, un par jour, rien que pour toi. — ${signature}`,
  "Tout a commencé ce fameux jour où j'ai bu l'eau de la fille la plus cruelle de toute la terre. J'étais nouveau, inconscient. Ses anciennes connaissances ont essayé de me prévenir, mais c'était sans savoir mon côté maso…",
  "De ce qu'ils disaient, elle était capable de me faire subir les pires horreurs parce que j'avais bu son eau sans sa permission. Leurs arguments étaient même soutenus par des témoignages, histoire de crédibiliser leurs dires…",
  "Moi ? Cela m'excitait, dans le sens où je voulais voir ce qu'elle allait me faire. Je n'arrivais pas à me faire à l'idée qu'elle puisse être celle citée dans leurs témoignages, mais bon : « Méfiez-vous de l'eau qui dort », n'est-ce pas ?…",
  "Des jours ont suivi et je commençais à me dire qu'elle n'allait rien me faire, jusqu'au jour où elle m'a écrit… Je ne m'y attendais vraiment pas. Nos premiers échanges étaient ceux de deux gosses, et je l'ai enregistrée sous « ELLE ME GUETTE ». J'avais retrouvé l'espoir qu'elle me montre qui elle était vraiment, et c'est ce qui fut, mais…",
  "…loin de ce que je pensais. Au fil de nos conversations, nous avons développé une certaine intimité. Elle me partageait ses maux et je fus forcé de reconnaître que cette FILLE était une FEMME FORTE. Au départ, c'était une simple amie qui me racontait ses problèmes ; plus tard, je ne supportais plus son absence, je m'inquiétais pour elle, et égoïstement, je voulais la garder dans ce qu'elle voulait fuir. Puis je me suis rendu compte que je l'aimais. Même certain de n'avoir aucune chance, je le lui ai fait savoir dès les premiers temps. Bien évidemment…",
  "…comme on le dit ici : « J'ai tapé, poto ». Je m'y attendais, donc ça ne m'a pas affecté tant que ça, et, pour être honnête, « comment un gars comme moi aurait-il pu avoir un diamant comme elle ? ». Toutefois, nous avons gardé notre folie et notre complicité. J'adorais sa compagnie, au point que moi aussi j'ai commencé à m'ouvrir à elle, et ce fut vraiment une libération. C'est ainsi qu'elle est devenue MA THÉRAPEUTE. Le pire, c'est que je pense qu'elle ne se rend pas compte de son impact sur moi. Je l'aimais toujours, mais je respectais son choix et je commençais à me défaire de cette possibilité, jusqu'au jour où…",
  "…elle m'a proposé de pactiser. Rien de bien sorcier, je dirais même une promesse : si, jusqu'à la fin de l'année, j'étais célibataire, on se mettrait en couple. J'y croyais ? Pas vraiment, mais j'espérais. Les jours ont passé et un jour, elle m'a partagé une conversation qu'elle avait avec un de ses amis, qui se plaignait de notre complicité. En effet, en classe comme sur WhatsApp, on aurait dit qu'on se connaissait depuis nos premiers cris. Il n'était pas le premier à s'en plaindre et j'ai reconnu qu'il n'avait pas tort. Alors j'ai arrêté de lui parler, autant sur WhatsApp qu'à l'école. Ce fut progressif, mais nous sommes devenus de vrais inconnus. Aujourd'hui, je ne comprends pas mon choix : c'est certainement ma nature. Bref, ce sont des lettres qui nous ont réconciliés après un mois d'ignorance.",
  "Je ne supportais plus son absence. C'est à ce moment que j'ai compris qu'elle comptait vraiment pour moi, pas comme les autres. C'est pour ça que je lui ai écrit, et aussi pour m'excuser, car entre-temps j'avais été con avec elle. Elle m'a répondu par écrit aussi et m'a laissé plein de beaux mots, comme elle. On recommençait à se parler progressivement et son anniversaire est arrivé. À cette occasion, j'ai décidé de me reconnecter à WhatsApp pour lui souhaiter joyeux Noël. Grande fut ma surprise quand j'ai constaté qu'elle avait continué de m'écrire, sachant que je n'allais pas répondre. Bien que les messages n'étaient pas empreints de joie, le geste m'a touché, et tellement. Je le lui ai souhaité et je lui ai promis ses cadeaux pour quand on serait en classe.",
  "Je lui ai promis un câlin et une boîte de Cérélac : « C'est une gamine dans le fond. » Timide, j'hésitais à lui donner son câlin. Je l'ai écartée du groupe, puis je lui ai tendu sa boîte de Cérélac. C'était si agréable de voir à quel point elle se réjouissait de si peu… J'ai évité le câlin et elle me l'a rappelé. C'était notre premier câlin, ç'aurait pu être le deuxième, mais bon… Les examens approchaient et les cours de préparation nous ont séparés par la distance. Nous avons retrouvé notre complicité, mais entre-temps j'avais oublié la promesse d'après-bac. À chaque fois qu'on se voyait, on se faisait des câlins, et un jour…",
  "…au dernier jour de préparation, elle m'a fait un câlin et un bisou sur la joue. Je ne le lui ai pas rendu, perplexe, mais c'était incroyable. L'effet de surprise y était pour beaucoup. Cela m'a perturbé, je voulais savoir ce que cela représentait et, avec le bac et tout, j'ai arrêté d'y penser. Dieu faisant grâce, nous avons validé le bac : « Elle est si intelligente !! » Après cela, nous avons continué à parler et j'ai repensé à la promesse. J'avais peur de la lui demander comme ça, de peur d'être rejeté, alors je ne l'ai pas fait, du moins pas vraiment…",
  "Pendant cette période, j'étais complètement à fond sur Pinterest. Les pins que j'avais étaient certes un mélange de plusieurs thèmes, mais majoritairement sur la romance, je dirais même un peu sexualisée. Je ne cache pas que cela me convenait bien. Un soir, on s'était dit bonne nuit et moi, je n'avais pas sommeil, alors j'ai scrollé sur Pinterest et j'ai vu un pin qui disait : « La prochaine fois qu'on se verra, pécho-moi », un truc du genre. Avec hésitation, je le lui ai envoyé ; je voulais tellement le supprimer… Au matin, elle m'a répondu : « Tu es sérieux ? » Dans ma tête, ça faisait : « Tu as une chance de revenir en arrière, saisis-la. » Mais j'ai continué. « Oui », ai-je répondu, et à ma grande surprise, elle m'a dit : « Pourquoi tu ne le ferais pas toi ? » Je ne savais pas trop comment réagir, mais j'étais heureux…",
  "On s'est embrassés un soir, des jours après, et c'était indescriptible. Elle était là, dans mes bras, et je ne pensais plus à rien. Je n'arrivais même pas à me séparer d'elle. C'était mon premier baiser : « Premier baiser sur AB1, ehh ouais ! » Après ça, elle a eu peur d'officialiser. Elle m'a fait part de choses dont je me doutais, elle a fait montre d'honnêteté et on est partis sur de bonnes bases. Elle est devenue MON PREMIER AMOUR.",
  "Aujourd'hui, bientôt 5 mois de couple et deux ans d'amitié, et je ne suis toujours pas prêt à te laisser quitter ma vie. Tu te rappelles, à cette période de 2025, tu me disais que j'étais ta meilleure rencontre ? Sache que, pour moi, tu l'es à vie. Je t'aime tellement.",
  "N'hésite surtout pas à me partager tes peines, tes maux et tes souffrances : tu n'es pas seule. Te voir sourire est quelque chose que je ne voudrais pas avoir seulement en souvenir ; je veux que ce soit un quotidien. Tu es si belle quand tu souris, et encore plus quand tu ris aux éclats.",
  "Je n'oublierai jamais notre premier tête-à-tête. On était convoqués dans le bureau du directeur pour cette histoire de téléphone, et tu m'as fait voir à quel point tu sais mentir. Ce fut un moment très drôle « qui pourtant ne devait pas l'être ». Nous ne sommes pas normaux.",
  "🫦\n\nJe te désire tellement, tu n'imagines pas à quel point. T'écouter me laisse bouche bée devant ton intellect. T'avoir dans mes bras, c'est comme un rêve si tendre ; avoir ta peau contre ma peau, c'est comme avoir consommé de la molly. Je donnerais tout pour être constamment dans tes bras. Promener mon regard sur ta personne, parcourir les reliefs de ton corps de mes doigts, t'embrasser comme à la folie, te chuchoter que je t'aime encore et encore. Tu m'excites vraiment.",
  "Évite de trop te mettre la pression, tu sais que ça ne te va pas. Prends du temps pour toi, respire. Prends soin de toi. Tu n'en peux plus ? N'arrête pas tout, ralentis. Écoute-toi et, si tu ne vas pas bien, écris, appelle ou viens voir ton CHATI : je verrai ce que je peux faire pour t'aider.",
  "Vous êtes si belle, n'en doutez point. Je pense que KIYAL ne réalise pas à quel point il a de la chance de vous avoir. Vous êtes une merveille. MAÎTRESSE VÉNÉRÉE, évitez de vous complexer. Soyez narcissique de votre personne, car il y a de quoi l'être. KIYAL dit qu'il veut plus de photos.",
  "Te rencontrer a changé ma vie. J'ai rencontré une personne lambda et aujourd'hui, elle est mon premier amour. J'espère que ce ne sera pas le début d'une énumération et que tu seras l'amour de ma vie. Bisouuuuuuuu 💋",
  "Tu me manques terriblement…",
  "Finalement, les autres avaient raison : moi qui voulais voir ce que tu allais me faire, voilà que je sais. Tu m'as rendu fou de toi. Quel beau châtiment !",
  "De « ELLE ME GUETTE » à « BOSS LADY », on en a fait du chemin. Merci d'être là et de m'aimer. Je t'aimeeeeeeee ❤️",
  `Demain, c'est Noël, mais moi, je l'ai déjà, mon cadeau : c'est toi. Un cadeau d'exception, une pièce unique 💍, une beauté rien que pour moi. Je ne suis pas prêt à ce que ça s'arrête, mais on s'en tient à ce qu'on s'était dit : « On s'aime jusqu'à ne plus s'aimer. » Tu m'es précieuse, ne l'oublie jamais. Joyeux Noël, ${surnom}. — ${signature}`,
];

for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message = `Pas encore, ${surnom} 💙\nCe petit mot t'attend, il sera là à sa date.`;
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});

if (dateDuJour.getTime() === jourFinal.getTime()) {
  messageFinal.textContent = `Joyeux Noël, ${surnom} 🎄\n\nNe l'oublie jamais, mon cadeau… c'est TOI.\n\n— ${signature}`;
} else if (dateDuJour > jourFinal && dateDuJour < nouvelAn) {
  messageFinal.textContent = `Noël est passé, mais les petits mots, eux, restent.\n\nToutes les cases sont ouvertes : reviens relire ceux que tu aimes, autant de fois que tu veux. 💙`;
} else if (dateDuJour >= nouvelAn) {
  messageFinal.textContent = `Une nouvelle année commence, ${surnom}.\n\nTu sais c'est quoi mon rêve niche?\n\nC'est de pouvoir te donner tout le bonheur que tu mérites.\n\nBonne année ✨🫶🏾! 🎉\n\n— ${signature}`;
} else {
  messageFinal.textContent = "Un petit mot t'attend chaque jour. 💙";
}

/* ===== BON DU JOUR ===== */
const bons = [
  "Bon pour un câlin de 10 minutes 🫂",
  "Bon pour choisir le film (sans discussion)",
  "Bon pour un plat de ton choix",
  "Bon pour un massage des épaules",
  "Bon pour un message vocal rien que pour toi",
  "Bon pour une sortie de ton choix",
  "Bon pour une heure rien que pour toi, sans téléphone",
  "Bon pour une lettre écrite à la main",
  "Bon pour une chanson dédiée",
  "Bon pour un « oui » à ta demande (dans la limite du raisonnable)",
  "Bon pour une boîte de Cérélac, comme au bon vieux temps",
  "Bon pour un cadeau de ton choix",
  "Bon pour un compliment par heure pendant une journée",
  "Bon pour un jeu de ton choix",
  "Bon pour une promenade main dans la main",
  "Bon pour un baiser 💋",
  "Bon pour un vœu exaucé",
  "Bon pour avoir raison sans discuter",
  "Bon pour un snack de ton choix",
  "Bon pour un me dire tout ce que tu veux que je change chez moi",
];

const premierDecembre = new Date(annee, 11, 1);
const joursEcoules = Math.max(
  0,
  Math.round((dateDuJour - premierDecembre) / 86400000),
);
const bonDuJour = bons[joursEcoules % bons.length];

document.getElementById("bonTexte").textContent = bonDuJour;
document.getElementById("bonBouton").addEventListener("click", function () {
  const texte = `Coucou 💙 J'utilise mon bon du jour : « ${bonDuJour} » — ${surnom}`;
  window.open(
    "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(texte),
    "_blank",
  );
});

/* ===== UNE RAISON DE T'AIMER ===== */
const raisons = [
  "Parce que tu es une FEMME FORTE, même quand tu ne le crois pas.",
  "Parce que ton rire aux éclats est mon son préféré.",
  "Parce que tu as su me faire confiance quand je me suis ouvert à toi.",
  "Parce que tu es la seule personne qui me fait rire sans le vouloir.",
  "Parce que tu m'as écrit alors que je ne répondais plus.",
  "Parce que tu es si belle quand tu souris.",
  "Parce que ton intellect me laisse bouche bée.",
  "Parce que tu es intelligente, et que tu ne t'en rends même pas compte.",
  "Parce que tu es ma THÉRAPEUTE.",
  "Parce que tu as un cœur immense, même quand tu es fatiguée.",
  "Parce que tu es la meilleure rencontre que j'aie faite.",
  "Parce que tu sais mentir comme personne, et que ça me fait rire.",
  "Parce que tu me donnes envie d'être meilleur.",
  "Parce que tu as été honnête avec moi, dès le début.",
  "Parce que tu as su pardonner mes silences.",
  "Parce que tes lettres sont les plus beaux mots qu'on m'ait écrits.",
  "Parce que tu es toujours là quand j'en ai besoin.",
  "Parce que tu transformes les petits moments en souvenirs.",
  "Parce que tu es, et tu resteras, mon premier amour.",
  "Parce que tu me comprends avant même que je parle.",
  "Parce que tu as osé dire « pourquoi tu ne le ferais pas toi ? ».",
  "Parce que tu es la BOSS LADY de ma vie.",
  "Parce que, avec toi, même le silence est agréable.",
  "Parce que tu es belle dedans comme dehors.",
  "Parce que tu es toi, tout simplement.",
];

const raisonBouton = document.getElementById("raisonBouton");
const raisonTexte = document.getElementById("raison");
let dernierIndice = -1;

raisonBouton.addEventListener("click", function () {
  let indice;
  do {
    indice = Math.floor(Math.random() * raisons.length);
  } while (indice === dernierIndice);
  dernierIndice = indice;
  raisonTexte.textContent = raisons[indice];
});
