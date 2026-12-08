---
title: "Merkle Tree Certificates: signing less, not smaller"
description: "Post-quantum signatures are too big for every handshake. The IETF answer is to stop sending a signature per certificate and send an inclusion proof instead."
pubDate: 2026-11-24
heroImage: "/blog/merkle-tree-certificates.jpg"
tags: ["cryptography", "tls", "pqc"]
---

Hybrid key exchange was the easy half of post-quantum TLS. X25519MLKEM768 costs about a kilobyte extra in the handshake, it is on by default in most current runtimes, and nobody noticed.

Authentication is the hard half. Replace the signatures in a certificate chain with ML-DSA and the chain goes from roughly a kilobyte and a half to something in the region of fourteen kilobytes. That lands in the first round trip of every connection, on every cold start, on every mobile network. You cannot ship that as a default.

## The move

Merkle Tree Certificates, being standardised in the IETF's PLANTS working group with authors from Google, Cloudflare and Geomys, change which thing gets signed.

Instead of the CA producing one signature per certificate, it batches many certificates into a Merkle tree and signs only the tree head. A relying party that already has the tree head does not need the signature at all. It needs proof that your certificate is in the tree, which is a path of hashes: logarithmic in the batch size, and hashes are already post-quantum.

Reported numbers put the authentication payload at a few hundred bytes against roughly fourteen and a half kilobytes for a naive post-quantum chain. Cloudflare and Chrome have been running it against real traffic, with a reported single-digit percentage improvement in median handshake time over classical chains, which is the detail that should make you look twice. The post-quantum option is not merely tolerable. It is smaller than what we do today.

## What it costs

The trick only works if the client already has the tree head, and that is the whole design constraint. Clients fetch tree heads out of band, on a schedule, the way they already fetch CRLSets and root store updates. A client that is too far behind, or that has never been online, cannot verify an inclusion proof and has to fall back to a conventional X.509 chain.

So MTC is not a replacement for the Web PKI. It is a fast path for the common case, with the old path still underneath for everything else. That means the ecosystem carries both for a long time, and "both" is where complexity and bugs live.

It also shifts a trust assumption. Today a browser verifies a signature it can check by itself. With MTC it verifies membership in a batch whose head it was told about earlier, which puts more weight on the distribution channel for those heads.

## Where this is going

Chrome has said MTC is its preferred route for post-quantum certificates on the public web. Let's Encrypt has committed to it, with a staging environment issuing them around now and production in 2027. Cloudflare has announced a public CA that will issue them.

Nothing here requires you to act. No ACME client supports MTC in production, and the trust stores are not ready. The reason to understand it now is that it tells you what the next PKI migration looks like, and it is not the migration most roadmaps are written for. The assumption in those documents is usually "swap the algorithm, keep the shape". This changes the shape.
