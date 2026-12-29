---
published: true
title: Flappy Bird Clone > Week 1 Progress
topic: Coding
layout: post
excerpt: "The first week of a Flappy Bird clone in p5.js, based on Daniel Shiffman's Coding Train video: gravity, lift and keeping the bird on the screen."
---
## Overview

- Based on Daniel Shiffman's [Coding Train YouTube Channel](https://www.youtube.com/user/shiffman/featured), I've been following his [Coding Challenge 31 - Flappy Bird](https://www.youtube.com/watch?v=cXgA1d_E-jY) video tutorial and [CC 31 GitHub Repository](https://github.com/CodingTrain/Flappy-Bird-Clone) to develop my own Flappy Bird Clone.
- My daily progress can be found at [github.com/mvpoirier](https://github.com/mvpoirier/Javascript/tree/master/flappyBirdClones).

## Key Changes

- Set up `bird.js` and `sketch.js` and html wrapper for development using my [p5.js template](https://github.com/mvpoirier/Javascript/tree/master/TEMPLATE) (2026 note: that folder is now called `TEMPLATE` in the same repository).

- Modified the Bird object's gravity and lift values (tweaking to continue):
```javascript
this.gravity = 0.4;
this.lift = -15;
```

- Modified it so that the bird cannot go off the screen:
```javascript
if (!(this.y < 0 + this.height / 2) && !(this.y > height - this.height / 2)) {
    this.velocity += this.lift;
} else {
    this.velocity = 0;
}
```

- Disabled the user's ability to use the spacebar to scroll the browser, *[source on Stack Overflow](https://stackoverflow.com/questions/8916620/disable-arrow-key-scrolling-in-users-browser)*:
```javascript
window.addEventListener("keydown", function (e) {
    // spacebar = 32
    if ([32].indexOf(e.keyCode) > -1) {
        e.preventDefault(); // prevents default browser behaviour when interacting with p5.js
    }
}, false);
```

## Current State

<!--Added additional pixels to width and height to remove iframe scrolling -->
<iframe loading="lazy" title="Flappy Bird Clone, Week 1 sketch" 
width="875" height="700"
frameborder="0" 
src="https://mvpoirier.github.io/Javascript/flappyBirdClones/WEEK1/flappybird_mp.html">
</iframe>

[Open the sketch in its own tab ↗](https://mvpoirier.github.io/Javascript/flappyBirdClones/WEEK1/flappybird_mp.html)

## Next Steps

- Tweak size/scale of the game objects
- Background & parallax motion
- Pipes / obstacles (difficulty levels)
- Scoring
- Graphics (toggle between shapes or icons)