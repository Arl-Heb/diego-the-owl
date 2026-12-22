<p align="center">
<a href="https://diego-the-owl.vercel.app"><picture><source media="(max-width: 768px)" srcset="./readme/m-chat.svg"><img src="./readme/chat.svg" width="100%" alt="A chat with Diego the owl. He says: hoo's there? Oh. A visitor. I'm Diego. Ask me things, I'm not busy. Press to spin him in 3D."></picture></a>
</p>

<details>
<summary><picture><img src="./readme/ask-made.svg" height="46" align="middle" alt="What are you made of?"></picture></summary>
<br>
<picture><source media="(max-width: 768px)" srcset="./readme/m-made.svg"><img src="./readme/made.svg" width="100%" alt="Diego: 328 balls, 108 gems, 7 cones, 4 rings, 2 discs and 2 tubes. That's 451 bits. I counted. It was a slow day."></picture>
</details>

<details>
<summary><picture><img src="./readme/ask-fly.svg" height="46" align="middle" alt="Can you fly?"></picture></summary>
<br>
<picture><source media="(max-width: 768px)" srcset="./readme/m-fly.svg"><img src="./readme/fly.svg" width="100%" alt="Diego: no. My wings are two squashed balls. Thanks for bringing it up."></picture>
</details>

<details>
<summary><picture><img src="./readme/ask-sleep.svg" height="46" align="middle" alt="Do you ever sleep?"></picture></summary>
<br>
<picture><source media="(max-width: 768px)" srcset="./readme/m-sleep.svg"><img src="./readme/sleep.svg" width="100%" alt="Diego: I blink every 3 to 7 seconds. Does that count? That was one."></picture>
</details>

<details>
<summary><picture><img src="./readme/ask-spin.svg" height="46" align="middle" alt="Can you do a spin?"></picture></summary>
<br>
<a href="https://diego-the-owl.vercel.app"><picture><source media="(max-width: 768px)" srcset="./readme/m-spin.svg"><img src="./readme/spin.svg" width="100%" alt="Diego: finally. A good question. Wheeeee. Your turn. Come and drag me round. Press to open him in 3D."></picture></a>
</details>

<details>
<summary><picture><img src="./readme/ask-game.svg" height="46" align="middle" alt="Are you in a game?"></picture></summary>
<br>
<picture><source media="(max-width: 768px)" srcset="./readme/m-game.svg"><img src="./readme/game.svg" width="100%" alt="Diego: maybe one day. Nobody tells me anything. I'm an owl on a branch."></picture>
</details>

# Diego the Owl

A little 3D owl you can spin around and zoom in on in your web browser. He isn't a drawing or a photo. He's built out of 451 simple 3D shapes, stacked and arranged to look like an owl. He might show up in a future game.

**Meet him:** [diego-the-owl.vercel.app](https://diego-the-owl.vercel.app). Drag to turn him, scroll or pinch to zoom.

<details>
<summary><b>How he's made</b></summary>

There's no owl model or artwork involved. Everything you see is made of plain shapes:

- **Body and head**: two stretched balls, a bigger one for the body and a smaller one for the head.
- **Face**: flat round discs layered on top of each other make the owl's classic round face, with thin rings for the eye markings.
- **Eyes**: each eye is a few small balls stacked together, a white part, an orange part, a dark center, and a tiny bright dot to make it look glossy. Every so often the eyes squash flat for a moment to blink.
- **Sparkly bits**: small gem-like shapes are placed around the eyes and scattered on the back feathers for a bit of shine.
- **Feathers**: lots of small flattened balls wrapped around the body so they curve naturally with his shape, like scales on a pinecone.
- **Wings, tufts, and feet**: more shaped balls and cones for the folded wings, the little tufts on his head, and his legs and toes gripping the branch.
- **Branch and trees**: tube shapes for the branch he sits on, small berry clusters, and a few background cherry trees made from clumps of round shapes for the leaves. The trees further away are given a lighter, hazier color so they look further off in the distance.
- **Clouds and sparkles**: soft cloud shapes drift in the sky, and tiny floating specks give the background a bit of atmosphere.

### The scene

Behind Diego there's a simple set up: lighting to make him look soft and warm, a bit of haze in the distance, and a camera you can drag to rotate and scroll to zoom. He also gently rotates on his own, bobs up and down like he's breathing, and blinks now and then, so he feels a little alive even when nobody is touching the screen.

<img width="1503" height="959" alt="Diego on his branch with cherry trees behind him" src="https://github.com/user-attachments/assets/73d4d7d9-5224-4e9c-bcc9-0dd3d81cd1c2" />

</details>

<details>
<summary><b>For developers</b></summary>

Everything is in `owl.html`, with no build step. It loads Three.js from a CDN, so open it in a browser while you're online.

`node scripts/readme.mjs` redraws the chat in `readme/`. To give Diego something new to say, add a question to `QUESTIONS` in that file and a matching fold in this README. The photos of him in `scripts/readme/` are the real model at different angles. The lettering is [Baloo 2](https://fonts.google.com/specimen/Baloo+2), an open source font.

</details>
