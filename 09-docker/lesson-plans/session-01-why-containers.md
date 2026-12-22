# Session 1: Why Containers?

**Time:** 75 minutes · **Computer needed:** No for learners (one short trainer demo if possible) · **Internet:** Not needed · **Handouts:** [Docker Words and Pictures](../handouts/docker-words-and-pictures.md)

## Objectives

By the end, learners can:
- Tell the "it works on my computer" problem in their own words. **(DK1)**
- Explain how a shipping container fixes the problem for goods, and how a software container fixes it for programs. **(DK1)**
- Say the difference between an **image** (the design, the recipe, the sealed box plan) and a **container** (a real box, running). **(DK2)**
- Explain a **registry** (Docker Hub) as a depot where box designs are kept and collected. **(DK2)**
- Compare a container with a virtual machine: a flat in a building vs a whole house. **(DK8)**

## Materials

- 6-10 cardboard boxes (shoe boxes are fine), markers, tape.
- Small items to "pack": a bottle top, a pen, a folded paper "recipe", a few beans, a small cup.
- 4 large paper signs: **SHIP**, **LORRY**, **PORT**, **DEPOT (REGISTRY)**.
- 3 paper "recipe cards" (see the activity).
- Flip chart and markers.
- Videos 9.1 "It works on my computer" and 9.2 "Images and containers" (see [video scripts](../videos/video-scripts.md)), if you have a screen.
- Optional: trainer laptop with Docker and a projector, to show `docker run hello-world` at the end (only if Docker is already installed; otherwise wait for session 2).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Story: "It works on my computer" (the mandazi recipe that fails in another kitchen) |
| 10-25 min | Role-play 1: goods without containers vs goods in containers |
| 25-40 min | Role-play 2: image vs container (recipe card vs boxes), and the depot (registry) |
| 40-50 min | A flat vs a whole house: container vs virtual machine |
| 50-60 min | Link back: our website, Flask app, PostgreSQL and RustFS, all in boxes |
| 60-75 min | Check for understanding, homework |

## Trainer script

**Story: it works on my computer (start here, minute 0):**

> "Amina makes the best mandazi in the village. Her cousin in town asks for the recipe. Amina writes it down: flour, sugar, milk, fry. The cousin tries it. It fails. Why? The cousin's flour is a different type. Her oil is different. Her cooker is gas, not charcoal. Amina says: 'But it works in **my** kitchen!'
>
> Programs have the same problem. In topic 08 we made the co-op Flask app. On our laptop it works. We give the folder to a friend. On their laptop: error! They have a different Python, or Flask is missing, or a different version. Programmers say: **'But it works on my computer!'** This is one of the oldest problems in computing."

Ask: "How could Amina make sure her cousin gets the **same** mandazi?" Let them answer. Good answers: send the same flour and oil, send the cooker, or send the mandazi already made.

> "Yes. Send the recipe **and** the exact ingredients **and** the cooker, all packed together. That is what Docker does for programs. It packs the program **with everything it needs** into one box."

**Shipping containers:**

> "Long ago, ships carried sacks, barrels, crates, bicycles and goats, all different shapes. At each port, workers had to carry each item by hand. Slow. Things got lost or broken.
>
> Then someone had an idea: put everything into **steel boxes of the same size**. Now any crane can lift any box. Any ship, any lorry, any train can carry any box. The ship does **not care** what is inside: maize, phones or shoes. It only knows: 'this is a standard box'.
>
> Docker does the same for programs. A Docker **container** is a standard box. Inside is the program and everything it needs. Any computer with Docker can run any container. Docker does not care if inside is a website, a database or a storage server."

**Image vs container:**

> "There are two words we will use every day: **image** and **container**.
>
> An **image** is the design and the sealed contents, like a recipe card plus the packed ingredients, ready to copy. It does not move. It is a plan.
>
> A **container** is a real box made from that image, and **running**: the program inside is working.
>
> From **one** image we can make **many** containers, like one mandazi recipe making many batches. If you throw one container away, the image is still there. You can make a new one in a second."

**Registry / Docker Hub:**

> "Where do images come from? From a **registry**: a big depot where box designs are stored. The biggest public one is called **Docker Hub**. When you say 'give me the nginx image', Docker goes to the depot, collects it, and keeps a copy on your laptop. Next time, it uses the copy. No need to go back to the depot. That saves data bundles!"

**Container vs virtual machine:**

> "Some of you have heard of a **virtual machine**, a whole pretend computer inside your computer. Think of houses.
>
> A **virtual machine** is like building a **whole house** for each family: its own walls, roof, water tank, toilet, kitchen. Strong, but costly and slow to build.
>
> A **container** is like a **flat in one building**: each family has its own locked rooms, but they **share** the same roof, the same water pipe and the same foundation. Quick to build and cheap. The shared foundation is the computer's operating system core (called the kernel)."

**Link to the course (minute 50):**

> "In this topic we will put **everything we built** into boxes: the farm website from topic 08, the Flask co-op app, the PostgreSQL database from topic 04, and the RustFS storage server from topic 05. At the end, **one command** will start the whole co-op system on any computer."

## Hands-on activity (role-play, step by step)

This session is unplugged so everyone gets the idea before touching a laptop. It starts at minute 10.

**Role-play 1: Before and after containers (15 min)**

Roles: 2 **Shippers**, 1 **Ship** (holds the SHIP sign), 1 **Lorry**, 2 **Port workers**, the rest watch and time it.

1. **Round A, no containers:** the Shippers hand loose items (bottle top, pen, beans, cup, recipe paper) to the Port workers. The Port workers carry them one by one to the Ship, then the Ship hands them one by one to the Lorry. A watcher counts time. Some beans fall. That is the point.
2. **Round B, containers:** the Shippers pack all items into one box and write a label on it: `farm-shop`. The Port worker lifts the box once to the Ship, the Ship passes it once to the Lorry. Time it.
3. Ask: "Which was faster? Did the Ship need to know what was inside the box?" (No. It only needs a standard box.)
4. Swap the label: write `website`, `database`, `storage` on three boxes. Say: "The ship carries them all the same way. Docker runs them all the same way."

**Role-play 2: Image vs container, and the depot (15 min)**

Make 3 recipe cards on paper. These are **images**:

| Card (image) | Written on it |
|---|---|
| `nginx` | "A box that shows web pages. Door 80." |
| `postgres` | "A box that keeps tables of data. Door 5432." |
| `hello-world` | "A box that says Hello and then stops." |

Roles: 1 **Depot keeper** (Docker Hub) at a table with the 3 cards and the DEPOT sign; 1 **Laptop** (a learner with an empty shelf, a chair); 3-4 **Containers** (learners who will "run").

1. The trainer says the command out loud: **"docker run hello-world"**.
2. The Laptop looks on its shelf: no `hello-world` card. The Laptop walks to the Depot, asks for `hello-world`, and **copies** the card onto a new paper (the Depot keeps the original). This is a **pull**.
3. The Laptop gives the copied card to a Container learner. That learner stands up, reads the card and says "Hello!", then sits down. The container ran and **stopped**.
4. Trainer says: **"docker run nginx"**. The Laptop pulls the nginx card, and gives it to a Container learner, who stands and **stays standing** (a web server keeps running), holding up a sign "door 80".
5. Trainer says **"docker run nginx"** again. The Laptop **does not** go to the Depot this time (it already has the card) and gives a copy to a second Container learner. Now there are **two** running containers from **one** image.
6. Trainer says: "Remove the first nginx container." That learner sits down and tears up their copy. Ask: "Is the nginx image gone?" (No. The card is still on the Laptop's shelf.)

**Paper fallback (if space is too small to move about):** do the same on a desk with sticky notes. The depot is one corner of the desk, the laptop shelf is another, and containers are sticky notes stood up (running) or laid flat (stopped).

**Optional trainer demo (5 min, only if Docker is ready on the trainer laptop):** project and run:
```
docker run hello-world
```
Point at the line `Hello from Docker!`. Say: "That is exactly what our hello-world learner did." Do not explain everything now; session 2 goes slowly.

## Check for understanding (with answers)

1. **Why do programs often fail on another person's computer?** Answer: the other computer has different versions of things, or missing parts (a different Python, missing Flask, a different database version).
2. **Does a ship need to know what is inside a container?** Answer: no. It only needs a standard box. Docker is the same: it runs any container the same way.
3. **Which is the recipe and which is the meal: image or container?** Answer: the image is the recipe (the plan); the container is the meal being cooked (it is running).
4. **Can one image make many containers?** Answer: yes, like one recipe for many batches.
5. **If I delete a container, is the image deleted?** Answer: no. The image stays on the laptop.
6. **What is Docker Hub?** Answer: a registry, a depot where images are stored and from which we download (pull) them.
7. **A virtual machine is like a ___; a container is like a ___.** Answer: a whole house; a flat in a shared building.

## Practice / homework

- Draw on paper: a ship carrying 3 boxes labelled `website`, `database`, `storage`. Under it write "Docker" next to the ship and "my laptop" next to the sea.
- Tell someone at home the mandazi story and how sending the whole kitchen in a box would fix it. Come back with one question they asked.
- Read pages 1-2 of [Docker Words and Pictures](../handouts/docker-words-and-pictures.md).

## Trainer tips

- Keep the words **image** and **container** on the flip chart for the whole topic, with a small drawing next to each (a recipe card; a box with a running person).
- Many learners mix image and container for weeks. Every time someone says "container", ask: "Is it the recipe or the box that is running?"
- Do not go into Linux kernels, namespaces or cgroups. "The flats share one foundation" is enough.
- If anyone asks "Is Docker the same as a virtual machine?", use the house vs flat comparison. Both are useful; containers are lighter.
- Check before session 2 which laptops can run Docker (RAM, 64-bit, virtualisation). See the [overview](00-overview.md) low-RAM fallback.
