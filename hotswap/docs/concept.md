# Hotswap: game concept

Status: draft for discussion. Nothing here is built yet, apart from what's listed under
"What carries over".

## One line

Up to four tinkerers run around a sleepy, broken-down valley of very odd machines, carrying
plugs on long cables and hoses, to bring it back to life one connection at a time.

## Pillars

1. **The cable is the game.** You hold the plug in your hands and the line trails behind you.
   Its length, how it wraps around things, and where it snags are the puzzle.
2. **Calm, with the occasional rush.** Most of the time you wander, look, and figure things
   out together. Now and then the world gets urgent, usually because you caused it.
3. **You change the world by powering it.** Connections don't only light a goal lamp: they
   flood pits, raise lifts, push walls and open doors. The valley changes for good as you go.
4. **Wobbly but readable.** Physical, a bit floppy, funny when it goes wrong. You can still see
   what a machine needs and why a line won't reach.
5. **Better together.** Most problems are solvable alone but much nicer with friends, and some
   moments really need several pairs of hands.

## Core loop

1. **Explore.** Find a dead machine, a sealed area, or a flooded valley.
2. **Read it.** What does it need (power, water, steam) and what would happen if it ran?
3. **Route.** Find sources, carry plugs, wrap and unwrap lines, move or dig things out of the way.
4. **Run it.** The machine starts and the world changes: a new area opens, or a new resource
   becomes available.
5. **Build up.** The lines you laid stay where they are. Over a session, the valley fills with
   your own tangle of infrastructure.

## Cables and hoses

- **Carrying.** Grab a plug from a socket or a spool. The line unspools as you walk. You run
  slower while carrying, and slower still with a heavy hose.
- **Length is a hard limit.** At full length the line goes taut and pulls you back. If a teammate
  pulls harder, the plug pops out of your hands.
- **Wrapping.** A line takes the shortest path around whatever you walk past: posts, corners,
  machines, other players. Wrapping uses up length, so routing is a spatial puzzle ("go back
  around the pillar, you're two metres short"). It is computed exactly as a taut path around
  obstacles, not as a floppy rope, so it's deterministic and the server can own it.
- **Throwing.** You can throw a plug across a short gap to a teammate, or onto a ledge.
- **Hot-swapping.** Pulling a plug from a live socket cuts that machine off right away, which is
  sometimes exactly what you want.
- **Junctions.** Splitters, Braiders (mergers) and relay poles are physical objects you carry and
  place. A relay pole lets a line continue past its length limit, which is how long routes across
  the valley get built.
- **Ziplines (stretch goal).** A taut power line between two poles can be ridden with a hook.
  The infrastructure you build doubles as transport.

## Changing the world

The main way to alter the world is through what the resources do when they arrive somewhere:

| Resource | Example effects in the world                                                   |
|----------|---------------------------------------------------------------------------------|
| Power    | Conveyors, doors, extending bridges, magnets that pull metal crates, lifts      |
| Water    | Fill a pit so crates float up into a bridge, put out fires, fill counterweights  |
| Steam    | Pistons that push walls, pressure lifts, fans that blow players across gaps      |

Secondary: **soft voxel terrain.** The world sits on a voxel grid. Soft blocks (dirt, sand,
rubble) can be dug with a shovel and placed again. You can dig a trench to route a hose under a
wall, drain a flooded room, or build a ramp. Rock, metal and machinery can't be dug, so level
design stays in control. Water flows through the voxel grid, which ties both systems together.

## Rushes

Rushes are short, signalled and forgiving, and mostly set off by the players:

- **Overpressure.** Connecting the big boiler builds pressure. Vent it within 90 seconds by
  routing steam somewhere useful, or it blows off all its hoses (funny, not fatal).
- **Dam break.** Draining a reservoir floods the low district. Move the precious machine uphill
  before the water reaches it.
- **Tired hamster.** A dynamo only runs for so long. Cross the bridge it powers before it naps.
- **Storm.** Occasional weather knocks lines off poles across the valley and everyone scrambles
  to reconnect.

Failing a rush resets the local situation. It never costs progress or saves.

## The world

- **Setting.** A valley of abandoned workshops, mills and contraptions built by an eccentric
  inventor. Low-poly, warm colours, a bit overgrown.
- **Structure.** One connected world split into districts (Mill, Waterworks, Boiler Hill,
  Foundry, ...). Each district has a **landmark machine**. Running it permanently changes the
  valley: it drains a lake, powers the tram, or melts an ice wall, which opens the next districts.
  Inside a district, smaller machine puzzles lead up to the landmark.
- **Resources in the world.** Line budgets become physical: you find spools of cable and hose
  lying around. Sources (dynamos, springs, geysers) are fixed in place, so routes come from them.
- **Persistence.** A world is a save that belongs to the group. Lines, dug terrain and running
  machines stay as you left them. A world is only loaded on the server while someone is
  playing in it.

## Players and camera

- Each player has their own 3rd-person camera and can roam freely. Players will often split up.
- Because players split up, you need ways to communicate:
  - **pings**: point at a socket or spot to say "here!", "need power", or "help carry"
  - nameplates and coloured lines, so you can tell whose cable is whose
  - a simple valley map showing teammates and their lines
- Characters: small, chunky tinkerers with slightly floppy arms. They can run, jump, carry,
  throw, dig, and grab ledges. When you fall you respawn nearby; nobody dies.
- Solo play works. Some optional areas are much easier with more people.

## Technical direction

Server stays authoritative and stays Rust:

- **Physics.** Rapier runs natively on the server and as WASM in the browser. The server
  simulates; each client predicts its own character and held plug with the same engine, then
  corrects toward server snapshots. Other players are interpolated.
- **Tick.** About 30 Hz while players are near something active, lower when idle. The server only
  simulates chunks near players.
- **Cables.** Taut-path wrapping around obstacles (polygonal shortest path), computed on the
  server. Clients draw a cosmetic sag on top.
- **World.** A chunked voxel grid (soft terrain and water) plus placed low-poly prefabs (machines,
  props). The server streams chunks and diffs to clients by distance. Clients build chunk meshes
  in a web worker.
- **Persistence.** World saves on disk (SQLite or plain files), loaded when the first player
  joins and saved periodically.
- **Cost.** Heavier than the click prototype (physics runs all the time), but four players in one
  world is still small. Rooms idle at near zero.

## What carries over from the prototype

- the machine kinds, ports and resources (power, water, steam)
- the flow simulation, splitters and mergers
- rooms, joining, player colours, and the Rust server shell
- the low-poly look and the procedural machine models

Replaced: the top-down table, click-to-connect controls, and the four starter puzzles.

## Prototype milestones

Each milestone is small enough to playtest and should answer one question.

1. **"Is running with a plug fun?"** *(built; see README)* One small yard: character controller, pick up and carry a
   plug, line length limit with the pull-back, wrapping around posts, plugging in, 2–4 players
   networked with prediction. A dynamo, a lamp and some posts.
2. **"Does powering the world feel good?"** Water raises a floating crate bridge, steam pushes a
   piston wall, power opens a door. Plus throwing, and one rush (overpressure).
3. **"Does digging add enough to justify it?"** Soft voxel terrain, a shovel, trench routing,
   water flowing in the voxel grid.
4. **"Does a bigger world hold together?"** Two districts, chunk streaming, persistence, relay
   poles, pings and a map, one landmark machine that opens the second district.

### Simplification in milestone 1

Each client moves its own character and reports its pose. The server owns cables: wrapping,
length (dragging loose ends, stopping or yanking held ones), plugging, and the simulation. The
client clamps its own movement to the length limit, using the server's latest wrap anchors.
This was the fastest way to a playtest. Server physics with prediction is planned for
milestone 2, when thrown plugs and floating crates need real physics.

## Open questions

- Voxel look: blocky but chamfered, or smoothed (marching cubes)? Blocky reads better for
  digging; smooth looks more like the low-poly style.
- Should machines also be carriable and buildable (players build their own kettles), or only
  found in the world?
- How big is a district, and how many in a first playable version?
- Do players ever have tools other than the shovel (wrench, grappling hook)?
- Sessions: drop in and out any time, or a host who owns the world save?
- Name: "Hotswap" still fits. Keep it?
