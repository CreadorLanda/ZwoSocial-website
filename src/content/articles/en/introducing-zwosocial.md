---
title: 'Introducing ZwoSocial: mod features in an official messenger'
description: 'Ghost mode, anti-delete, chat lock and nudges, built into an open-source messenger with end-to-end encryption and zero tracking. Free on Android and iPhone.'
lang: en
slug: introducing-zwosocial
key: introducing
date: 2026-12-17T12:00:00Z
tags: ['ZwoSocial', 'Launch', 'Privacy']
---

For years, the most popular features in messaging weren’t in the official apps. Freezing your last seen. Reading a message without the blue ticks. Keeping something the sender deleted. Locking a single conversation. To get them, millions of people installed a modified APK from a forum: GB WhatsApp, WhatsApp Plus, FM WhatsApp and the rest.

ZwoSocial is what happens when you build those features into a messenger properly, in the open, without asking anyone to trust a stranger’s file.

## The features were never the problem

Modded messengers were popular because people wanted control over how they show up: when they look online, when someone knows a message was read, what happens to a message after it is sent. That is a reasonable thing to want.

The problem was the deal. A mod is closed source, comes from a mirror link and needs “unknown sources” turned on. Nobody outside its authors can check what it does with your messages, and the service it piggybacks on can ban your account for using it. We wrote more about that in [are WhatsApp mods safe?](/articles/are-whatsapp-mods-safe/)

## What ZwoSocial includes

ZwoSocial is its own messenger, with its own accounts. Every feature below is official.

- **Ghost mode.** Your reads stay “delivered” and your typing never shows, for two hours at a time. The server enforces it, so it doesn’t depend on the app behaving.
- **Freeze last seen.** Stay on the time you choose.
- **Anti-delete.** When someone deletes a message for everyone, you can still read it.
- **Chat lock and app lock.** Lock one conversation or the whole app with a code, plus your fingerprint or Face ID. Biometrics stay on your phone.
- **Nudges and winks.** Shake a friend’s screen, MSN-style.
- **Nineteen themes.** Start from any of them and make it yours.

There is a full guide to the first three in [how to read messages without the blue ticks](/articles/read-messages-without-blue-ticks/).

## And everything a modern messenger needs

Chats, groups and channels. Voice and video calls. Stories with music, drawing, blur, polls and a close friends list. Live location for as long as you choose. Stickers, including `.wastickers` import. A game for quiet chats, Two truths and a lie. An Activity tab for replies and mentions.

And **lives**, four ways: solo, with up to eight guests on stage, voice rooms with up to eleven speakers, and screen sharing on Android. You pick who watches, bring viewers up on stage and appoint moderators.

## Private by construction

Messages are encrypted on your phone before they leave it, with keys that are created on the device and never leave it. The server stores and relays ciphertext it cannot read. Even push notifications arrive empty: your phone decrypts the message and builds the notification itself.

We are just as clear about the limits. Lives are encrypted between your phone and our server, which has to relay them to everyone watching, so they are not end-to-end encrypted, and the live screen says so before you start.

## No tracking, as a rule

There are no analytics, no telemetry and no third-party trackers in the app or on this site. That is not a setting. The project’s contributing guide turns down any change that adds tracking, and the code is public under the AGPL-3.0 licence, so anyone can check.

## Get it

ZwoSocial is free on Android and iPhone, with no ads and no subscription. Install it, confirm your number with the code we text you, and invite the people you talk to. ZwoSocial is a separate network, so your friends need it too.
