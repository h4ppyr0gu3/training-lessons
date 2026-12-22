# Network Shapes

## The three boxes

| Box | Its job | Remember |
|---|---|---|
| **Switch** | Joins devices **inside one** network, by cable | Sends to the right socket only |
| **Router** | Joins **one network to another** | The way out to the internet |
| **Access point** | Turns a cable into **Wi-Fi** | For phones and laptops without a cable |

Your home Wi-Fi box is usually all three in one.

**From a phone at school to the internet:**

```
phone  ~ ~ ~  access point ───  switch  ───  router  ───  internet
       Wi-Fi               cable        cable        cable
```

## The shapes (topology)

**Star**: one switch in the middle. Most rooms use this.

```
  PC      PC
    \    /
PC ─ SWITCH ─ PC
    /    \
  PC      PC
```

**Tree**: stars joined together. Good for a school with many rooms.

```
            router
              │
         main switch
         /         \
     switch       switch
     / | \       / | | \
   PC PC PC    PC PC PC PC
    office       classroom
```

**Mesh**: many links, so there is another road if one breaks. The internet's big routers use it.

```
 R ─── R ─── R
 │ \   │   / │
 │   \ │ /   │
 R ─── R ─── R
```

**Bus** (old): one long cable.

```
 PC    PC    PC
 │     │     │
═══════════════════
    │     │
    PC    PC
```

**Ring** (old): a circle.

```
 PC ─── PC ─── PC
 │             │
 PC ─── PC ─── PC
```

## What stops when something breaks?

| Shape | One cable breaks | The middle box breaks |
|---|---|---|
| **Star** | Only that computer | Everybody on that switch |
| **Tree** | One computer, or one room | One room, or the links between rooms |
| **Mesh** | Nobody: messages take another road | There is no single middle box |
| **Bus** | Everybody | There is no middle box |
| **Ring** (simple) | Everybody | There is no middle box |

**Single point of failure** = one part that can stop everything. Keep a spare.

## How many cables for 6 computers?

- Star: **6**
- Full mesh, everyone joined to everyone: **15** (6 × 5 ÷ 2)

## My network

Draw your home or school here. Circle the router. Put a star next to the single point of failure.

&nbsp;

&nbsp;

&nbsp;
