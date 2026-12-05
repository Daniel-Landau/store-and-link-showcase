# Store And Link: point-of-sale system overview

> **🌐 Interactive presentation:** [https://Daniel-Landau.github.io/store-and-link-showcase/en/](https://Daniel-Landau.github.io/store-and-link-showcase/en/)
> Switch between the **Merchant** view (benefits and uses) and the **Technical** view (architecture and engineering).
> Version française : [README.md](README.md)

---

## About this repository

This repository hosts the **product documentation**, the **technical architecture description** and the **visual demonstrations** of Store And Link.

> **Note:** the source code of Store And Link is **proprietary** and kept private. This repository contains no business code, no configuration and no production data.

---

## Feature overview

| Module | What it does |
|---|---|
| **Checkout** | Instant search (barcode, name, reference), cart, discounts, returns, split payments, parked sales |
| **Stock** | Real-time traced movements, threshold alerts, synchronisation with the online store |
| **Loyalty** | Customer card, automatic points, points converted into vouchers, immutable ledger |
| **Closing & accounting** | Float, cash movements, daily Z report, CSV exports |
| **Printing** | 80 mm thermal receipts, duplicates, barcode labels |
| **Services** | Gift cards, credit notes, bookings, alterations, off-catalogue items |

---

## Architecture (conceptual view)

High-level flow diagram. It shows neither internal tables nor private endpoints.

```mermaid
flowchart LR
    subgraph Shop[Shop]
        T[Till terminal<br/>browser]
        S[Barcode scanner]
        P[Receipt and label<br/>printer]
        CB[Card payment terminal]
    end

    subgraph AppServer[Application server]
        A[Business logic<br/>sales, stock, loyalty]
        DB[(Database<br/>transactions)]
    end

    subgraph External[External services]
        E[Online store<br/>stock synchronisation]
        PAY[Card payment service]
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

## Key technical points

- **Transactional integrity:** each sale is recorded in a transaction, with row locking to prevent concurrent writes on stock.
- **Terminal security:** each till is paired with a cryptographic key, and sessions expire automatically after a period of inactivity.
- **Fast search:** the most recent items are preloaded for an instant response at the till, with a fallback search across the full catalogue.
- **Traceability:** logins, sales and corrections are logged.

---

## Visual demonstrations

Screenshots from a demo instance, with fictitious data. They appear in the "Demonstration" section of the website.

---

## Contact

- Request a demonstration: [daniel.landau@outlook.com](mailto:daniel.landau@outlook.com)
- GitHub profile: [https://github.com/Daniel-Landau](https://github.com/Daniel-Landau)
