# Perch & Prosper

An original play-money fishing slot machine for the browser. It's a nod to the cartoon fishing slots on Las Vegas floors in the 2000s, with its own name, art, math and sounds. It isn't affiliated with any slot maker or casino.

## [Play it now](https://hardwaremack-prog.github.io/perch-and-prosper/)

Or download `index.html` and open it. One file, no install. It works offline (the title font falls back to a system font).

## How it plays

- 5 reels, 20 lines, wins pay left to right. The bobber is wild on reels 2, 3 and 4.
- **3 or more lures:** go fishing. You get 3 to 5 casts from a drifting boat. Tap to drop your line, and the first fish you touch bites. Sturgeon sit on the bottom and pay 30 to 75 times your bet. One golden fish each trip pays double, and sometimes a bigger fish swallows your catch on the way up. Every fish gets weighed on the dock.
- **3 moons:** 8 free night spins with extra bobbers and double line wins.
- The catch log keeps your count and heaviest fish. Out of credits? Refills are free.
- **Hot bet buttons:** tap 20, 40, 60, 100, 200 or Max (500) to set the bet and spin in one go. Max bets the most your credits cover. Keys 1 to 5 and M do the same.
- Space bar spins, stops the reels early and drops your line.

## Sound

All music and effects are original and synthesised in the browser (plucked strings, water, reel clicks, crickets, a loon). There are no audio files.

## The math

`node test/sim.js` plays millions of spins using the engine inside `index.html`. With casts dropped at random times it pays back about 97%: 53% from lines, 12% from night spins and 32% from fishing. Good timing on the lake does better. Spins use the browser's `crypto` random numbers.

Credits have no cash value and can't be bought.
