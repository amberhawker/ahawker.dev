---
title: "Mesh Sketch"
year: 2026
role: "Hackathon project · design & development"
imgs:
  - path: "/assets/projects/meshsketch/home.png"
    alt: "Mesh Sketch home screen with nearby peers, unread sketches, and Pictochat-style draw and inbox buttons"
  - path: "/assets/projects/meshsketch/draw.png"
    alt: "Mesh Sketch drawing canvas with pixel art tools and mesh broadcast send panel"
shortDescription: "A Pictochat-inspired Flutter app for sending sketches to nearby devices over a peer-to-peer mesh, with direct end-to-end encrypted messages."
highlights:
  - "Peer-to-peer sync with Ditto over Bluetooth and local network transports"
  - "Broadcast mode that keeps one active sketch and delivers it to newly discovered peers"
  - "Direct sketches encrypted end to end with key pairs"
  - "Raster drawing canvas with ink colors, brush sizes, text placement, zoom, undo/redo, and reactions"
  - "Pictochat-style pixel UI with stepped transitions, retro fonts, and sound effects"
tags: ["Flutter", "Dart", "Ditto", "P2P mesh networking", "End-to-end encryption", "iOS", "Android"]
repo: "https://github.com/amberhawker/BCHACKS-26"
featured: true
order: 4
---

Mesh Sketch came out of BC Hacks 2026. My team wanted to create something like Pictochat, but for the modern day. We were hoping to reconnect people and help them meet others over local areas.

Mesh Sketch is a Flutter app for Android and iOS. Ditto handles local peer discovery and sync, so once the app is set up, messages can be sent between nearby devices without internet access. Broadcasts are used to keep one active drawing and sends it to new peers as they appear. Direct messages use key pairs, keeping each message end-to-end encrypted. As well, messages and broadcasts can be sent over multiple hops, increasing the range of the Mesh.

The UI uses chunky pixel panels, stepped transitions, retro fonts, and little sound effects. The drawing surface is a custom raster canvas with ink colors, brushes, text, zoom, undo/redo, and reactions in one-on-one threads.

Even though it is just a hackathon app, we immediately discovered how fun Mesh Sketch is to use. We hope to further develop it, and potentially bring it to the public.
