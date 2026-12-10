# ArtisanBoost : la campagne réseaux sociaux des artisans tunisiens

Mohamed Taha Soltani · 2e année Informatique de gestion · ESSECT 2026 · Démo : https://artisanboost-tn.vercel.app

> L'artisan choisit un **produit**, un **objectif**, un **public** et une **plateforme**. Trois agents IA préparent la campagne, **vérifient chaque prix et chaque promesse** dans son catalogue, et l'artisan **valide avant de publier lui-même**.

## 1. Du problème à l'idée

- **Problème :** les artisans tunisiens ont de beaux produits mais ni le temps, ni le budget, ni les compétences pour le marketing sur les réseaux sociaux. Les outils d'IA génériques inventent parfois des prix ou des promos.
- **Cible :** artisans et petits ateliers (céramique, tissage, huile d'olive…) ; leurs clients : touristes, diaspora, familles tunisiennes.
- **Solution :** une application web mobile qui crée une campagne vérifiée en 4 choix.
- **Nom :** **ArtisanBoost**, « un coup de pouce pour l'artisan ».

## 2. Fonctionnalités et originalité

1. **Stratégie :** format, angle, heure de publication, calendrier sur 5 jours et indicateurs.
2. **Contenu en 3 langues :** légende, hashtags et appel à l'action en darija, en français ou en anglais.
3. **Vérification des faits :** prix, remises, livraison, « fait main » et mots interdits comparés au catalogue et aux documents.

**Originalité :** **aucune promesse inventée**, pensé pour l'artisan tunisien (darija, dinars, diaspora) et **jamais de publication automatique** : l'artisan valide.

## 3. Approche IA : multi-agents + RAG

- **RAG :** charte de marque, histoire de l'artisan, livraison et règles d'offres dans une base vectorielle ; l'IA n'utilise que ces sources et le catalogue.
- **3 agents :** **Stratège** (plan), **Rédacteur** (post), **Contrôleur** (vérifie et renvoie au Rédacteur, **2 boucles maximum**).
- **Pourquoi :** connaissances propres à l'atelier (RAG) **et** trois rôles séparés (agents) ; celui qui écrit n'est pas celui qui vérifie.

## 4. Données et outils

| Données | Source | Utilité |
|---|---|---|
| Produit, objectif, public, plateforme, langue | Formulaire en 4 étapes | Comprendre la demande |
| Prix (DT), stock, matière, fait main | Catalogue de l'atelier | Écrire et vérifier les faits |
| Charte, histoire, livraison, offres | Documents de l'artisan (RAG) | Respecter les règles |
| Messages, commandes, partages | Statistiques des posts | Mesurer |

**Modèle :** GPT, Gemini ou Claude. **Outils :** base vectorielle, vérificateur de faits, cache, application web mobile.

## 5. Schéma de fonctionnement

```
Entrées (produit, objectif, public, plateforme, langue, ton)
  → Agent Stratège (catalogue + RAG) → plan
  → Agent Rédacteur → post
  → Agent Contrôleur (renvoie au Rédacteur si erreur, 2 fois max ;
    demande à l'artisan si une information manque)
  → Validation humaine : l'artisan relit, modifie, approuve
  → Résultat : post prêt à publier, publié par l'artisan
```

## 6. Scénario concret

Salma, potière à Nabeul, choisit son **bol « Jasmin » à 45 DT** (12 en stock, fait main), « vendre plus », public **diaspora**, **Instagram**, en français. Le Rédacteur écrit « livraison offerte partout dans le monde » ; le Contrôleur confirme le prix et le « fait main » mais bloque la livraison gratuite (document : **45 DT, 7 à 10 jours**) et renvoie le texte (boucle 1/2). Salma approuve le post corrigé et le publie elle-même.

## 7. Contraintes et responsabilité

- **Coût :** les appels IA coûtent cher. **Mesure :** vérifications simples par du code, cache, 2 boucles maximum, modèle léger, version gratuite + petit abonnement.
- **Fausses informations :** aucun prix, stock ou promo inventé ; sinon blocage ou question à l'artisan.
- **Transparence :** mention « généré par IA, à relire » et sources affichées.
- **Validation humaine :** jamais de publication automatique.
- **Données privées :** catalogue et documents protégés (loi tunisienne 2004-63).

## Résumé pour l'oral (5 lignes)

1. Les artisans tunisiens ont de beaux produits mais pas le temps ni les compétences pour le marketing sur les réseaux sociaux.
2. ArtisanBoost transforme 4 choix en campagne prête à publier, en darija, en français ou en anglais.
3. Trois agents IA : le Stratège planifie, le Rédacteur écrit et le Contrôleur vérifie chaque fait grâce au RAG.
4. Aucun prix, aucune promo ni aucune promesse n'est inventé.
5. L'IA prépare la campagne, mais c'est l'artisan qui valide et qui publie.
