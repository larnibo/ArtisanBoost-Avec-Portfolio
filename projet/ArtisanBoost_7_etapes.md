# ArtisanBoost : la campagne réseaux sociaux des artisans tunisiens

**Projet : De l'idéation à la conception d'une application intelligente en Marketing Digital (Chapitre 2)**

Mohamed Taha Soltani · 2e année Informatique de gestion · ESSECT · 2026

> **En une phrase :** l'artisan choisit un produit, un objectif, un public et une plateforme ; trois agents IA (**Stratège**, **Rédacteur**, **Contrôleur**) préparent une campagne Instagram, Facebook ou TikTok en darija, en français ou en anglais, **vérifient chaque prix et chaque promesse** dans son catalogue, et l'artisan **valide avant de publier lui-même**.

**Démo interactive :** https://artisanboost-tn.vercel.app · **Dépôt GitHub :** https://github.com/larnibo/Portfolio

---

## Étape 1 : du problème à l'idée

| Élément | Réponse |
|---|---|
| **Problème** | Les artisans tunisiens (potiers de Nabeul, tisseuses de Kairouan, petits producteurs d'huile d'olive) ont des produits de qualité, mais **ni le temps, ni le budget, ni les compétences** pour faire du marketing sur les réseaux sociaux. Ils publient rarement, sans plan, avec des photos sans texte, ou paient une agence trop chère. Quand ils utilisent un outil d'IA générique, celui-ci **invente** parfois un prix, une promo ou une « livraison gratuite » qui n'existe pas. |
| **Cible** | **Utilisateurs :** artisans et petits ateliers tunisiens (céramique, tissage, cuir, huile d'olive, poterie…), souvent seuls ou en famille, actifs sur Instagram, Facebook ou TikTok. **Leurs clients :** touristes, **diaspora tunisienne** à l'étranger, familles tunisiennes. **Partenaires possibles :** ONAT (Office national de l'artisanat), coopératives, associations d'artisans. |
| **Solution** | Une **application web mobile** qui transforme 4 choix simples (produit, objectif, public, plateforme) en **campagne prête à publier** : plan de publication, légende, hashtags et appel à l'action, dans la langue choisie. Tout est vérifié sur le **catalogue** et les **documents de l'artisan**, puis validé par l'artisan. |
| **Nom** | **ArtisanBoost** : « donner un coup de pouce à l'artisan ». Le nom est court, compréhensible en français et en anglais, et dit ce que fait l'application. |

---

## Étape 2 : fonctionnalités et originalité

### Trois fonctionnalités (services concrets)

1. **Stratégie de campagne en 4 étapes.** L'artisan choisit le **produit** dans son catalogue, l'**objectif** (vendre plus, lancer une nouveauté, promo saisonnière), le **public** (touristes, diaspora, familles) et la **plateforme** (Instagram, Facebook, TikTok). Le Stratège propose le format (carrousel, vidéo de 15 s…), l'angle, la meilleure heure de publication, un calendrier sur 5 jours et les indicateurs à suivre.
2. **Génération de contenu en 3 langues.** Légende, hashtags et appel à l'action en **darija**, en **français** ou en **anglais**, avec un ton au choix (chaleureux, élégant, fun) et l'histoire de l'artisan, adaptés à chaque plateforme.
3. **Vérification des faits (fact-check).** Avant d'afficher le post, le Contrôleur compare **chaque prix, chaque remise, chaque promesse de livraison et la mention « fait main »** avec le catalogue et les documents. Ce qui est faux est corrigé ; ce qui manque (par exemple un stock non renseigné) est **demandé à l'artisan**.

### Originalité (la valeur ajoutée, pas seulement « il y a de l'IA »)

- **Zéro promesse inventée :** un outil comme ChatGPT peut écrire « livraison offerte » ou « -30 % » sans le savoir. Ici, chaque fait vient du catalogue ou d'un document de l'artisan, et un agent séparé le vérifie.
- **Pensé pour l'artisan tunisien :** darija, prix en dinars (DT), public « diaspora » avec livraison à l'étranger, règles de remise propres à chaque atelier (aucune remise sur une pièce unique, par exemple).
- **L'humain reste le maître :** ArtisanBoost **ne publie jamais à la place de l'artisan**. Il relit, modifie, et le Contrôleur revérifie ce qu'il a changé.
- **Simple :** 4 choix, des boutons larges, utilisable sur téléphone en quelques minutes, sans compétences en marketing.

---

## Étape 3 : choisir et justifier l'approche IA

**Choix : combinaison multi-agents + RAG.**

| Approche | Pourquoi elle est utile ici |
|---|---|
| **RAG** | Les agents doivent utiliser les **connaissances propres à chaque atelier** : charte de marque (ton, mots interdits), histoire de l'artisan, conditions de livraison et de retour, règles d'offres. Ces documents sont découpés en passages, transformés en vecteurs (embeddings) et rangés dans une **base vectorielle** ; le RAG retrouve les passages utiles et les donne au modèle, qui n'invente donc rien. |
| **Multi-agents** | Trois missions différentes : **1. Agent Stratège** (lit le formulaire, interroge le catalogue et le RAG, définit le plan) ; **2. Agent Rédacteur** (écrit le post à partir du plan et des faits trouvés) ; **3. Agent Contrôleur** (compare le texte aux sources et **renvoie au Rédacteur** s'il trouve une erreur, **2 boucles maximum**). |

**Justification :** il faut à la fois des **connaissances spécifiques** (catalogue et documents de l'atelier, donc RAG) et une **collaboration entre rôles** (planifier, rédiger, contrôler, donc agents). C'est le cas « Combinaison » du cours. Séparer le Contrôleur du Rédacteur est essentiel : celui qui écrit ne doit pas être celui qui vérifie.
**Alternative simple :** un seul agent avec RAG pourrait rédiger le post, mais il serait moins fiable sur les prix et les promesses. Les vérifications simples (prix exact, remise ≤ maximum) sont faites par du **code classique**, l'IA sert à rédiger et à comprendre.

---

## Étape 4 : données, connaissances et outils

| Données | Source | Utilité |
|---|---|---|
| Produit, objectif, public, plateforme, langue, ton | Formulaire en 4 étapes | Comprendre ce que veut l'artisan |
| Nom, prix (DT), stock, matière, fait main oui/non | **Catalogue** de l'atelier (saisi par l'artisan) | Écrire et vérifier les faits |
| Charte de marque (ton, couleurs, mots interdits) | Document de l'artisan (**RAG**) | Respecter l'image de l'atelier |
| Histoire de l'artisan | Document de l'artisan (**RAG**) | Raconter une histoire vraie |
| Livraison et retours (Tunisie, étranger, délais) | Document de l'artisan (**RAG**) | Ne pas promettre une livraison fausse |
| Règles d'offres (remise maximale, occasions) | Document de l'artisan (**RAG**) | Ne pas inventer de promo |
| Résultats des posts (messages, commandes, partages) | Statistiques de la plateforme | Mesurer et améliorer |

- **Modèle IA :** un modèle de langage (GPT, Gemini ou Claude) pour planifier et rédiger en darija, en français et en anglais.
- **Outils :** base vectorielle pour le RAG, recherche dans le catalogue, **vérificateur de faits** (prix, remises, livraison, « fait main », mots interdits), **cache** des résultats, application web mobile (HTML, CSS, JavaScript).
- **Données fictives dans la démo :** 3 ateliers (Fakhar Salma à Nabeul, Dar Houda Margoum à Kairouan, Zitouna El Khir à Sfax), 7 produits et 12 documents.

---

## Étape 5 : schéma de fonctionnement

```
Entrées : produit · objectif · public · plateforme · langue · ton
                               ↓
Agent Stratège : lit le formulaire, interroge le catalogue
          et le RAG (histoire, livraison, offres, charte) → plan de campagne
                               ↓
Agent Rédacteur : écrit le post (légende, hashtags, appel à l'action)
                               ↓
Agent Contrôleur : compare chaque prix, remise, livraison, « fait main »
          et mot interdit avec le catalogue et les documents
          ↺ si erreur, il renvoie au Rédacteur (2 boucles maximum)
          ! si une information manque, il la demande à l'artisan
                               ↓
Validation humaine : l'artisan relit, modifie (le Contrôleur revérifie),
          confirme les informations manquantes et APPROUVE
                               ↓
Résultat : post « prêt à publier » + plan sur 5 jours ;
          l'artisan copie le texte et publie lui-même
```

**Entrées → rôles → interactions (boucle de correction) → validation humaine → résultat** : tous les éléments demandés par la checklist sont présents.

---

## Étape 6 : scénario concret d'utilisation

**Salma, potière à Nabeul, veut vendre son bol « Jasmin » à la diaspora (données fictives).**

1. Salma ouvre ArtisanBoost sur son téléphone. Elle choisit le **bol « Jasmin » peint main** (45 DT, 12 en stock, fait main : oui), l'objectif **« Vendre plus »**, le public **« Diaspora »**, la plateforme **Instagram**, la langue **français** et le ton **chaleureux**.
2. Le **Stratège** lit le catalogue et trouve 3 passages dans le RAG (son histoire, la livraison à l'étranger, la charte). Plan : carrousel de 3 photos + 2 stories, angle « un bout de Tunisie chez vous », publication entre 20 h et 22 h (soirée en Europe).
3. Le **Rédacteur** écrit un premier brouillon, mais il ajoute « Livraison offerte partout dans le monde ! ».
4. Le **Contrôleur** vérifie : prix **45 DT = catalogue** ✓, « fait main » **confirmé** ✓, mais la livraison gratuite à l'étranger est **fausse** (document : 45 DT, 7 à 10 jours). Il renvoie le texte au Rédacteur (**boucle 1/2**).
5. Le Rédacteur corrige : « Livraison à l'étranger : 45 DT, 7 à 10 jours, emballage renforcé anti-casse. » Le Contrôleur valide.
6. Salma relit le post, l'**approuve** (« Yaatik essaha ! Votre post est prêt à publier »), copie le texte et le publie elle-même sur Instagram.

**Exemple de post final :**
> « Un petit bout de Tunisie chez vous 🇹🇳 Bol « Jasmin » peint main : argile de Nabeul, émail sans plomb. Fait main par Salma à Nabeul. Prix : 45 DT. Livraison à l'étranger : 45 DT, 7 à 10 jours, emballage renforcé anti-casse. Commandez en DM 📩 #Nabeul #PoterieTunisienne #FakharSalma »

---

## Étape 7 : contraintes et responsabilité

### Contrainte technique / économique

**Problème :** chaque appel au modèle IA coûte de l'argent, et un artisan a un très petit budget. Il faut aussi une connexion internet, parfois faible.
**Mesures :**
- Les **vérifications simples sont faites par du code** (prix, remise maximale, mots interdits) ; l'IA n'est appelée que pour planifier et rédiger.
- **Cache :** la même demande ne relance pas les agents (0 nouvel appel), et le plan du Stratège est réutilisé quand seul le ton ou la langue change.
- **2 boucles maximum** entre Contrôleur et Rédacteur, et un modèle léger.
- Modèle économique : version **gratuite** limitée (quelques campagnes par mois) et **abonnement** bas prix, ou financement par l'ONAT ou une coopérative. Application web légère, sans installation.

### Enjeux éthiques

1. **Jamais de fausse information :** aucun prix, aucune remise, aucun stock, aucune promesse (« bio », « fait main », « livraison gratuite ») qui ne soit dans le catalogue ou un document. Sinon le Contrôleur le bloque ou le demande à l'artisan. C'est une question de **protection du consommateur**.
2. **Transparence :** le contenu est marqué **« généré par IA, à relire »**, et chaque fait affiche sa **source** (catalogue ou document).
3. **Validation humaine et pas de publication automatique :** l'artisan reste responsable de ce qu'il publie ; ArtisanBoost ne poste jamais à sa place.
4. **Données privées :** le catalogue et les documents de l'atelier ne sont utilisés que pour cet atelier, jamais partagés ni utilisés pour entraîner un modèle, conformément à la loi organique tunisienne n°2004-63 (INPDP).
5. **Respect de la culture :** pas de clichés ni de manipulation (fausse urgence, faux avis) ; l'histoire racontée est celle que l'artisan a écrite.

---

## Checklist finale

- [x] Problème, cible et solution clairement nommée (**ArtisanBoost**)
- [x] Trois fonctionnalités + une valeur ajoutée
- [x] Approche IA adaptée et justifiée (**multi-agents + RAG**)
- [x] Données, sources et outils identifiés
- [x] Schéma : entrées, rôles, interactions, résultat
- [x] Scénario concret (Salma, Nabeul, bol à 45 DT, Instagram, diaspora)
- [x] Mesures face à une contrainte (coût) et à des enjeux éthiques (faux prix, transparence, données)

---

## Préparation à l'oral : réponses courtes (30 secondes chacune)

**Q1. Quel problème résolvez-vous, et pour qui ?**
Les artisans tunisiens ont de beaux produits mais pas le temps, le budget ni les compétences pour faire de la publicité sur les réseaux sociaux. ArtisanBoost leur prépare une campagne complète en quelques minutes, et vérifiée.

**Q2. Quelles sont vos trois fonctionnalités et qu'est-ce qui est original ?**
1. La stratégie de campagne en 4 choix.
2. La rédaction en darija, en français ou en anglais.
3. La vérification des faits.

L'originalité : aucune promesse inventée, car tout est vérifié sur le catalogue de l'artisan, et c'est l'artisan qui valide et publie.

**Q3. Pourquoi multi-agents + RAG ?**
RAG, parce que l'IA doit utiliser les vraies informations de l'atelier (histoire, livraison, offres, charte) sans inventer. Multi-agents, parce qu'il y a trois missions : planifier, rédiger, contrôler. Le Contrôleur est séparé du Rédacteur pour être fiable, et il peut lui renvoyer le texte 2 fois au maximum.

**Q4. Quelles données et quels outils ?**
Le formulaire en 4 étapes, le catalogue (prix, stock, matière, fait main), 4 documents de l'artisan dans une base vectorielle, et les statistiques des posts. Outils : modèle de langage (GPT, Gemini ou Claude), base vectorielle, vérificateur de faits, cache, application web mobile.

**Q5. Expliquez votre schéma.**
Formulaire → Stratège (catalogue + RAG) → Rédacteur → Contrôleur (qui renvoie au Rédacteur en cas d'erreur, 2 fois maximum) → l'artisan relit et approuve → post prêt à publier.

**Q6. Donnez un exemple concret.**
Salma, potière à Nabeul : bol à 45 DT, Instagram, diaspora, en français. Le Rédacteur écrit « livraison offerte partout », le Contrôleur voit que c'est faux (45 DT à l'étranger) et le fait corriger. Salma approuve et publie elle-même.

**Q7. Quelles contraintes et quels risques éthiques ?**
Le coût des appels IA : vérifications simples par du code, cache, 2 boucles maximum, modèle léger. L'éthique : jamais de faux prix ni de fausse promo, contenu marqué « généré par IA », sources affichées, validation humaine, données de l'atelier protégées (loi 2004-63).

**Questions pièges possibles**

- *« Ça existe déjà ? »* Des outils de rédaction IA existent (Canva, ChatGPT), mais ils ne connaissent ni le catalogue ni les règles de l'artisan et peuvent inventer. ArtisanBoost vérifie chaque fait, parle darija et est pensé pour l'artisanat tunisien.
- *« Et si l'IA se trompe quand même ? »* Trois sécurités : le Contrôleur compare aux sources, les vérifications chiffrées sont faites par du code, et l'artisan valide avant de publier.
- *« Pourquoi ne pas publier automatiquement ? »* Parce que l'artisan est responsable de ce qu'il promet à ses clients ; la validation humaine évite les erreurs et garde la confiance.
- *« Comment mesurer le succès ? »* KPI : nombre de campagnes créées, messages reçus, commandes, partages, et taux d'erreurs bloquées par le Contrôleur.

## Résumé pour l'oral (5 lignes)

1. Les artisans tunisiens ont de beaux produits mais pas le temps ni les compétences pour faire du marketing sur les réseaux sociaux.
2. ArtisanBoost transforme 4 choix (produit, objectif, public, plateforme) en campagne prête à publier, en darija, en français ou en anglais.
3. Trois agents IA travaillent ensemble : le Stratège planifie, le Rédacteur écrit et le Contrôleur vérifie chaque fait grâce au RAG.
4. Aucun prix, aucune promo ni aucune promesse n'est inventé : tout vient du catalogue et des documents de l'artisan.
5. L'IA prépare la campagne, mais c'est l'artisan qui valide et qui publie.
