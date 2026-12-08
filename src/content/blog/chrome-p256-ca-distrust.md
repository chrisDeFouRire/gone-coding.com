---
title: "Chrome's P-256 deadline is probably not about you"
description: "From March 2027 Chrome stops trusting chains with an ECDSA P-256 CA key. The trigger is the intermediate, not your leaf, and most sites will roll through it."
pubDate: 2026-12-05
heroImage: "/blog/chrome-p256-distrust.jpg"
tags: ["cryptography", "tls", "sslboard"]
---

On 3 December Google announced that from 00:00 UTC on 15 March 2027, Chrome will refuse any certificate chain that contains a CA certificate using an ECDSA P-256 key. Microsoft followed with the same date for Edge, and an earlier one, 23 February 2027, for P-256 roots in Windows. Mozilla has not committed to a date and says it is still weighing options.

The announcement produced a week of posts telling you to check whether your certificate uses P-256. That is the wrong thing to check.

## The trigger is above you

The rule applies to CA certificates in the chain, which in practice means the intermediate that signed you. Your own leaf key is not what Chrome is looking at. A site with a P-256 leaf behind a P-384 intermediate is fine. A site with an RSA leaf behind a P-256 intermediate is not.

This is why single-host checkers mislead here. They answer a question about the host you typed, and the thing that will break is a property of a CA you did not choose and probably cannot name.

## Why most sites will not notice

Google's own framing is that more than 99% of affected certificates expire before the enforcement date. That is not optimism, it is arithmetic. Since the 200-day cap took effect in March 2026, almost nothing issued today survives thirteen months. If your renewal is automated, your chain gets replaced several times before March 2027 and you will cross the line on a compliant intermediate without doing anything.

The figure being passed around as alarming, that CAs with P-256 keys signed around 27.5% of new TLS certificates in November 2026, is a share of issuance. It is not a forecast of broken sites. It tells you the ecosystem has real work to do; it does not tell you that a quarter of the web goes dark in March.

## What is actually worth doing

Two things, neither urgent.

Find out which intermediates you currently chain through, across every hostname you own rather than the handful you remember. The ones to look at are endpoints that do not renew automatically: appliances, load balancers with manually installed chains, anything with a pinned bundle. Those are the certificates that can still be sitting there in March 2027, and pinning to a chain that is about to be distrusted is the failure mode worth hunting.

Then leave it alone. If your CA is competent it is already migrating, and if it is not, that is a reason to change CA rather than a reason to reissue today.

## The part that generalises

P-256 is not broken. Nothing has happened to it. This is a trust store deciding that the floor should be higher, which is the same kind of decision as dropping SHA-1, dropping 1024-bit RSA, and capping lifetimes at 47 days.

Each time, the organisations that suffered were the ones who could not answer "what do we have and what signed it" in less than a week. The algorithm changes. The inventory problem does not.
