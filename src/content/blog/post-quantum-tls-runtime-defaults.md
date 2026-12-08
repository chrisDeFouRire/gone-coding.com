---
title: "Your runtime turned on post-quantum TLS quietly"
description: "Go, Node and Java now negotiate X25519MLKEM768 by default. Three ordinary configuration habits turn it back off, and none look like a crypto decision."
pubDate: 2026-10-29
heroImage: "/blog/runtime-pq-defaults.jpg"
tags: ["cryptography", "pqc", "engineering"]
---

Hybrid key exchange arrived in the major runtimes without a migration project. If you are on a current Go, Node or JDK, your outbound TLS 1.3 connections are probably negotiating X25519MLKEM768 already.

Probably. The interesting part is how easily you can be on a recent runtime and still get classical key exchange, for reasons that never looked like cryptography decisions when someone made them.

## Where the line falls

**Go** negotiates X25519MLKEM768 by default from 1.24. The catch is that the default is tied to the `go` line in your go.mod rather than the toolchain you compile with. Build a module that still declares `go 1.23` using a 1.25 toolchain and you get the old behaviour, quietly and by design.

**Node** inherits this from OpenSSL, so the Node version alone does not tell you. You need OpenSSL 3.5 or later underneath. Recent 22.x, 24.x and 26.x lines ship with it; the 20.x line, still on OpenSSL 3.0, does not. Checking from inside the process is unhelpfully hard: on some builds `getEphemeralKeyInfo()` returns an empty object on a connection that is in fact post-quantum.

**Java** got it in JDK 27, which reached general availability in September 2026, via JEP 527. X25519MLKEM768 goes to the front of the default group list, so existing `javax.net.ssl` code picks it up with no changes. The other two hybrid groups, SecP256r1MLKEM768 and SecP384r1MLKEM1024, are off by default. If you are on an older LTS, backports are not expected to arrive quickly.

## The three ways it gets switched off

Every one of these is a reasonable-looking line of configuration.

**Pinning a curve list.** Setting `CurvePreferences` in Go, `ecdhCurve` or `tls.DEFAULT_ECDH_CURVE` in Node, or an explicit named-group list in Java *replaces* the default rather than adding to it. A list written in 2021 that reads `X25519:P-256` is now an instruction to avoid post-quantum key exchange. This is the most common cause by a wide margin, and it usually lives in a hardening guide someone followed carefully.

**A stale module or base image declaration.** The go.mod case above, and the equivalent in container images where the app is current but the base image's OpenSSL is not.

**Terminating TLS somewhere else.** If connections end at a load balancer, a service mesh sidecar or a CDN, your application's runtime version is irrelevant to what was negotiated on the wire. The thing to check is the terminator.

There is also a limit worth stating plainly: this is key exchange only, and TLS 1.3 only. It addresses harvest-now-decrypt-later for the session. It does nothing about the signatures in your certificate chain, which is a separate and much harder problem.

## How to actually know

Do not infer it from version numbers. The only answer that means anything is what got negotiated on a real connection to the endpoint as deployed, from outside, including the hosts you forgot about. Version inventories tell you what should happen. Handshakes tell you what did.
