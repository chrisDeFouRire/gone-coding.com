---
title: "Attackers got to ML-KEM before most enterprises did"
description: "A Lazarus-linked loader now uses ML-KEM-1024 for its command channel. The notable part is not the threat, it is who shipped post-quantum cryptography first."
pubDate: 2026-10-23
heroImage: "/blog/attackers-ml-kem.jpg"
tags: ["cryptography", "pqc", "security"]
---

In October, Kaspersky published analysis of a campaign it attributes to Lazarus, tracked as Operation FlashHole, affecting at least three South Korean organisations. The detail that travelled was the cryptography: an updated build of LPEClient, a loader long associated with the group, uses ML-KEM-1024 to establish its channel to the command-and-control server. It receives public keys, derives a shared secret, and uses it to decrypt payloads that then run in memory.

Some of the coverage around this is overheated. Claims that the malware is undetectable because it uses post-quantum cryptography do not hold up, and the broader characterisations of what every component does are not corroborated by the underlying research. Treat the Kaspersky findings as the reliable layer and the commentary above it with care.

What is left after that trimming is still worth sitting with.

## The uncomfortable comparison

ML-KEM was standardised in 2024. A survey this year put enterprise post-quantum deployment in the single digits against planning figures around 87%.

A malware author shipped it.

They did not need a steering committee, a crypto inventory, an HSM vendor with a FIPS 140-3 validation, or a change window. They needed a library and a reason, and the reason was good: their traffic is being recorded by defenders, and a key exchange that resists future decryption protects their operation from retrospective analysis.

That is harvest-now-decrypt-later, used by the other side. The asymmetry is that the threat model which feels abstract in a planning document is concrete and immediate when the thing you are protecting is your own tradecraft.

## What it does and does not mean for defenders

It does not make the malware stronger in any way you encounter operationally. The payload still has to execute, the loader still has to get in, and detection does not depend on reading the channel. The initial access vector in this campaign has not been confirmed, which is the part that would actually matter to a defender.

It does change two things at the margin.

Network defence that leans on decrypting or fingerprinting command-and-control traffic gets a little less effective each time a toolkit modernises its cryptography. That has been true since attackers started using TLS properly, and this is the same trend with a new primitive.

And it quietly removes an argument. "The algorithms are too new, let us wait for the ecosystem to mature" is harder to say about a primitive that is already in production in hostile hands. The maturity question was answered by someone with a lower risk tolerance than yours.

## The honest takeaway

This is not a reason to accelerate anything. If a nation-state loader using ML-KEM is what moves your post-quantum programme, the programme was not driven by risk in the first place.

It is a reasonable prompt to check one thing: whether the parts of your estate that already support hybrid key exchange actually have it switched on. For most organisations that is a configuration question, not a migration, and it is the cheapest post-quantum work available.
