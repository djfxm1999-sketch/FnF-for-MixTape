# Tallowmere

A fifth-edition (2024 rules) tabletop that runs on Gemini: AI game master, world building, tactical battles, long-term memory, voices, pictures, and play for up to six.

## Move it into Google AI Studio

1. Unzip the project. Create a new, empty **private** repository on GitHub.
2. On the repository page choose **uploading an existing file**, and drag in everything inside the `tallowmere` folder. Drag the contents, not the folder itself: `package.json` must sit at the top level.
3. In AI Studio open **Build**. In the prompt box open the **+** (Add files) menu, choose **Import from GitHub**, and pick the repository.
4. If AI Studio asks what to do, paste this:

   > This is a finished full-stack app: an Express server in server.ts on port 3000 that also serves the React front end through Vite. Run it with `npm install` and `npm run dev`. Do not rewrite it, replace the server, or move Gemini calls to the browser. Only fix what stops it from starting.

5. Open Settings, then Secrets, and check that `GEMINI_API_KEY` is there.
6. Before you share a link, add a secret called `TABLE_PASSWORD`. Everything players do is billed to your key.

## Run it on your own computer

Install Node.js 22 or newer. Copy `.env.example` to `.env.local`, put your key in it, then:

    npm install
    npm run dev

Open http://localhost:3000. People on the same network can join at your computer's address.

## Where your games are kept

The server writes to the `data` folder. A hosting service such as Cloud Run can wipe that folder when it restarts. Three things protect you:

- The host's browser keeps a recent copy of each campaign. If the server loses it, the home page offers **Restore**.
- **Settings > Export campaign** saves everything, pictures included, in one file.
- `server/store.ts` is the only file that touches storage, so it can be swapped for Firestore. In AI Studio you can ask: "Replace the Table class in server/store.ts with Firestore, keeping the same methods."

There are no logins. Each browser holds a private key; the home page shows how to copy it to another device.

## What to change where

| To change | Edit |
| --- | --- |
| Models | `server/gemini.ts` or the variables in `.env.example` |
| How the game master behaves | `systemPrompt` in `server/gm.ts` |
| What the game master can do | `TOOLS` and `callTool` in `server/gm.ts` |
| Classes, species, spells, feats, gear | `shared/data/extra.ts` and `shared/rules.ts` |
| Battle rules and monster tactics | `server/combat.ts` |
| Starter worlds | `server/starters.ts` |
| Look | `src/styles.css` |

## The rules library

| | Full text | Short summary | Name only |
| --- | --- | --- | --- |
| Spells | 339 | 53 | 64 |
| Subclasses | 12 | 54 | 11 |
| Classes | 12 | Artificer | |

It also holds 331 creatures with their actions, about 900 magic items and pieces of gear, 88 rules entries, 16 full backgrounds and every species in the 2024 Player's Handbook, and the names of the feats, backgrounds and species from later books.

- **Full text** comes from the System Reference Document 5.2.1, which is free to reuse.
- **Short summary** means the names, levels and numbers are there, described in this project's own words. The books' text is copyrighted and is not included. Check a summary against your book before you rely on a detail.
- **Name only** options can be chosen, but have no rules yet.

To fill in the last two, open a character and choose **Add from a book**, then paste the text or add photos of your own pages. For spells, open the spell and choose **Add its full text**.

The game master can look up the exact text of any rule, spell, item, creature or feature in the library before ruling on it.

To rebuild `shared/data` from a newer release of the open rules, run `python3 tools/build-srd.py path/to/open5e-api`. Hand-written options live in `shared/data/extra.ts`.

## What battles handle

Movement, difficult ground, cover, opportunity attacks, grappling and shoving, weapon masteries, two-weapon fighting, concentration, conditions, exhaustion, lasting spell areas, summoned spirits, Wild Shape, Metamagic, Shield, Uncanny Dodge and Deflect Attacks as automatic reactions, breath weapons, multiclass slots, one spell slot per turn, death saves, and the main powers of many subclasses and feats.

These are left to the story or the host: Counterspell and other reactions with a choice, flight, legendary actions and resistances, monsters' own spells, walls and other shaped barriers, Polymorph, and subclass powers or feats that do not have a button. The game master sees all of them on the sheet and can rule on them.

## Tests

`npm test` checks the whole library, casts every combat spell, plays 240 simulated battles and a full two-player session against a stand-in Gemini server.
