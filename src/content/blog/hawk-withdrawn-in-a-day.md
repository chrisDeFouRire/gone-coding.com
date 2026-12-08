---
title: "A signature scheme was withdrawn in a day"
description: "HAWK left NIST's additional signatures process a day after the attack went public. The speed is the interesting part, and so is the argument over who found it."
pubDate: 2026-11-10
heroImage: "/blog/hawk-withdrawn.jpg"
tags: ["cryptography", "pqc", "security"]
---

HAWK was a lattice signature scheme in NIST's additional signatures process, the track running alongside the finalised standards to find something that is not ML-DSA. On 29 July 2026 its own authors withdrew it, roughly a day after an attack became public.

The flaw is structural rather than an implementation slip. HAWK's lattice admits a nontrivial automorphism, a symmetry in the problem that the security estimate did not account for. Exploiting it roughly halves the dimension an attacker has to work in. The published analysis gives a polynomial-time reduction to a shortest vector problem in dimension about n/2+1, and puts the cost of recovering an equivalent private key for Hawk-512 at something near 2^108 operations rather than the 2^150 the parameters were chosen for.

That is not a break in the sense of "forge a signature this afternoon". It is a break in the sense that matters for standardisation: the security argument was wrong, so the scheme is finished.

## Three things worth taking from it

**The process worked, visibly and fast.** A scheme under public evaluation was analysed in the open and withdrawn by its own designers within a day. This is what the multi-year competition structure exists to produce, and it is the strongest available argument against anyone who wants to invent their own primitive and skip the queue.

**The finalists are not affected.** ML-KEM and ML-DSA do not share the structure the attack relies on. If you are deploying hybrid key exchange today, nothing here changes your plan. If anything it is mild evidence for hybrids: a classical and a post-quantum primitive in combination, so that a surprise in either one is not the whole of your security.

**Attribution is already contested.** Most coverage credits an AI system at Anthropic with finding the weakness. The academic write-up of the reduction credits two named researchers and does not mention it. Both can be partly true, and the public record does not currently settle it. We write this as a company whose products sit downstream of these decisions, not as anyone with inside knowledge, and we would rather say "unclear" than pick the version that makes a better headline.

## The part that should land

The lesson usually drawn from this episode is about artificial intelligence. We think the more durable one is about shelf life.

The schemes in front of us today have been examined for a decade. That examination is now running faster, by whatever means, and the realistic expectation is not that no further surprises arrive but that some do, with less warning than before.

The practical response to that is not to pick a better algorithm. It is to be able to change the one you have. An organisation that can swap a key exchange group across its estate in a week is in a different position from one where that takes two quarters and a change advisory board, and the gap between them widens every time something like HAWK happens.
