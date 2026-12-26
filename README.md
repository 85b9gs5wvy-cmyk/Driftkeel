# Driftkeel

An original low-poly island survival and crafting game that runs in a web browser. Wash ashore, build a life, and sail into a world that keeps going.

![Islander camps](screenshots/camps.jpg)

## Play

Open `index.html` in a current browser that supports WebGL 2. There is nothing to install, and it works offline.

To play it as a website, turn on GitHub Pages for this repository:

1. Open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then **Save**.

After a few minutes, GitHub shows the link on that same page.

### Full screen on an iPhone

Open the game's link in Safari, tap **Share**, then **Add to Home Screen**. It opens without the browser bars and also works offline after the first visit. Upload every file in this folder for that to work, including `sw.js`, `manifest.json` and `icon.png`.

## What is in it

- **Zones of three islands.** Sail off any edge of the map to reach a new zone. The further out you go, the tougher it gets and the better the materials.
- **Crafting and skills.** Gather, craft, and learn skills with materials and field notes. Tools go from flint to copper, iron and starmetal.
- **Shaping the land.** Dig, raise, level, smooth and paint the ground. Clay, stone and ore lie under the turf.
- **Building.** Place pieces by hand, or copy a building as a plan, colours included, and have it raise itself from the materials you bring. Plans can be shared as a code.
- **Smart machines.** Mining drills, electric smelters, a sorter, bolt turrets, and levers, sensors, timers and logic gates to control them.
- **Music.** Play a flute, lute, drum or organ, learn three tunes, and record your own for a music box.
- **Breaking down.** Turn old gear back into parts at a breaking bench.
- **Ships and vehicles.** Three standard hulls, or design your own section by section and share it as a code. There is also a steam engine, cannons, a steam buggy, build-your-own rigs and a glider.
- **Animals and farming.** Tame, name, ride and breed animals. Grow crops, milk goats and cook.
- **Vaults and guardians.** Every zone hides a sealed vault with puzzles, traps, sentries and a boss with its own gear.
- **Fighting.** Shields with timed blocks, a dodge roll, bows and a crossbow, traps you build, and fire, frost, blast and smoke flasks.
- **Places to find.** Twenty-five kinds, from hermit huts and climbable towers to spiked temples, frozen ships and a ghost ship at night. The Explorer's log tracks them, and five ranks unlock new things to make.
- **Play with a friend.** Share a code and live in the same world from different houses: trees, digging, buildings, chests and the ship all match, and you can hand things over. Fight the same animals, raiders and bosses side by side, help each other up, and share jobs, stories and events. Free, with a built-in check that tells you what is wrong if you can't connect.
- **A home worth building.** Over 120 pieces, from plaster walls and slate roofs to fireplaces, aquariums and garden swings. Sit down, sleep well, and raise your home's comfort.
- **Random events.** Stars fall and can be mined, travellers shout for help, lost animals need leading home, trade ships land, tempests roll in, and every seventh day is a festival.
- **Side missions.** Notice boards at the camps offer fresh jobs every few days. Follow treasure maps by their landmarks, and play four longer stories with rewards you can't get anywhere else.
- **Raider ships.** Crews land on your beach to fight you and rob your chests. At sea they board you, or trade cannon fire if your ship is armed. Beat them and take their loot.
- **Rare creatures.** Five glowing beasts come out in their own weather or hour from zone 2 on. Most can be tamed and ridden.
- **People and places.** Island camps, jobs, trading, caves, drowned halls, puzzles and sea monsters.
- **Creative mode, dyes, diving, wind power, weather, and an original soundtrack.**

![Four zones](screenshots/zones.jpg)

![Vault guardians](screenshots/guardians.jpg)

![Flasks, traps and the crossbow](screenshots/combat.jpg)

![Smart machines and the steam engine](screenshots/machines.jpg)

![Playing music](screenshots/music.jpg)

![Ships made in the designer](screenshots/ships.jpg)

![New creatures and places](screenshots/wild.jpg)

![Places to find](screenshots/places.jpg)

![Play with a friend](screenshots/friend.jpg)

![Your home](screenshots/home.jpg)

![Random events](screenshots/events.jpg)

![Side missions](screenshots/missions.jpg)

![Raider ships](screenshots/raiders.jpg)

![Farm](screenshots/farm.jpg)

## Controls

| Action | Phone | Keyboard |
|---|---|---|
| Move | Left thumb, push further to run | WASD, Shift to run |
| Look | Drag the right side, pinch to zoom | Drag the mouse, scroll to zoom |
| Use, chop, fight | Yellow button | E or F |
| Jump | Jump button | Space |
| Block (needs a shield) | Hold Block | Hold Q or the right mouse button |
| Dodge roll | Jump while blocking | Space while blocking |
| Throw a flask | Round flask button | G |
| Play an instrument | Tap the keys | Number keys |
| Bag, Craft, Build, Map, Journal | Top buttons (Journal is under More) | B, C, V, M, J |
| Rotate while building | Rotate button | R |

## Saves

The game saves in the browser on the device you play on. Saves do not follow you to another browser, device or web address. To move a game, open **More**, copy the save code, and load it in the other place. The Home Screen version keeps its own saves, so move yours across the same way.

## How it is made

The whole game is in `index.html`: plain JavaScript and WebGL 2, with no libraries, no build step and no downloaded assets. The models, islands, sounds and music are all generated by code when the game starts.

See [ROADMAP.md](ROADMAP.md) for what is planned next.

## Playing with a friend

One of you plays, then taps **More**, **Play with a friend**, **Start a game** and sends the code. The other opens the game and taps **Join a game**. No server is needed.

### Your own server (optional)

The `netlify` folder and `netlify.toml` hold a small server that helps your phones find each other. To use it:

1. In Netlify, choose to add a project from GitHub and pick this repository. Leave the settings as they are and deploy.
2. Open the address Netlify gives you. It should say the server is working.
3. In the game, open **Play with a friend**, paste the address under **Your server** and tap **Save and check**.

Your friend gets the address from you by joining. If the server is ever down, the game uses free public services instead.
