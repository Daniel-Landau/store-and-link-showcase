# Store And Link : présentation du système de caisse

> **🌐 Présentation interactive :** [https://Daniel-Landau.github.io/store-and-link-showcase](https://Daniel-Landau.github.io/store-and-link-showcase)
> Basculez entre la vue **Commerçant** (bénéfices et usages) et la vue **Technique** (architecture et ingénierie).
> English version: [README.en.md](README.en.md)

---

## À propos de ce dépôt

Ce dépôt héberge la **documentation produit**, la **description de l'architecture technique** et les **démonstrations visuelles** de Store And Link.

> **Note :** le code source de Store And Link est **propriétaire** et maintenu en privé. Ce dépôt ne contient aucun code métier, aucune configuration et aucune donnée de production.

---

## Vue d'ensemble des fonctionnalités

| Module | Ce qu'il fait |
|---|---|
| **Encaissement** | Recherche instantanée (code-barres, nom, référence), panier, remises, retours, paiements multiples, mise en attente |
| **Stocks** | Mouvements tracés en temps réel, alertes de seuil, synchronisation avec la boutique en ligne |
| **Fidélité** | Carte client, points automatiques, conversion des points en bon d'achat, journal immuable |
| **Clôture & comptabilité** | Fond de caisse, mouvements de caisse, rapport Z journalier, exports CSV |
| **Impression** | Tickets thermiques 80 mm, duplicata, étiquettes code-barres |
| **Services** | Cartes cadeaux, avoirs, réservations, retouches, articles libres |

---

## Architecture (vue conceptuelle)

Diagramme de flux de haut niveau. Il ne représente ni les tables internes, ni les points d'accès privés.

```mermaid
flowchart LR
    subgraph Magasin
        T[Terminal de caisse<br/>navigateur]
        S[Lecteur code-barres]
        P[Imprimante ticket<br/>et étiquettes]
        CB[Terminal de paiement carte]
    end

    subgraph Serveur_applicatif[Serveur applicatif]
        A[Logique métier<br/>encaissement, stock, fidélité]
        DB[(Base de données<br/>transactions)]
    end

    subgraph Externe[Services externes]
        E[Boutique en ligne<br/>synchronisation stock]
        PAY[Service de paiement carte]
    end

    S --> T
    T <--> A
    A <--> DB
    A --> P
    T --> CB
    CB --> PAY
    A <--> E
```

---

## Points techniques clés

- **Intégrité transactionnelle :** chaque vente est enregistrée dans une transaction, avec verrouillage des lignes pour éviter les écritures concurrentes sur les stocks.
- **Sécurité des terminaux :** chaque poste est appairé par une clé cryptographique, et les sessions expirent automatiquement après une période d'inactivité.
- **Recherche rapide :** les articles les plus récents sont préchargés pour une réponse immédiate au comptoir, avec repli sur une recherche sur l'ensemble des articles.
- **Traçabilité :** les connexions, les ventes et les corrections sont journalisées.

---

## Démonstrations visuelles

Captures d'une instance de démonstration, avec des données fictives. Elles figurent dans la section « Démonstration » du site.

---

## Contact

- Demander une démonstration : [daniel.landau@outlook.com](mailto:daniel.landau@outlook.com)
- Profil GitHub : [https://github.com/Daniel-Landau](https://github.com/Daniel-Landau)
