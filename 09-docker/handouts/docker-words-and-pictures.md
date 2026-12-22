# Docker Words and Pictures

## 1. The problem: "It works on my computer"

Amina's mandazi recipe works in her kitchen. In her cousin's kitchen it fails: different flour, different oil, different cooker.

A program can work on one laptop and fail on another: a different Python, a missing package, a different version.

**Docker's answer:** pack the program **with everything it needs** into one box. The box runs the same everywhere.

## 2. The shipping container

```
   Before containers:                 With containers:
   sacks, barrels, bicycles,          the same steel box for everything
   all different shapes
                                       +--------+ +--------+ +--------+
   [sack] (barrel) [crate] o-o         | maize  | | phones | | shoes  |
   slow to load, things get lost       +--------+ +--------+ +--------+
                                       any crane, any ship, any lorry
```

The ship does **not care** what is inside. Docker does not care if the box holds a website, a database or a storage server.

## 3. The words

| Word | Simple meaning | Like... |
|---|---|---|
| **Docker** | The program that builds, carries and runs boxes | The ship, lorry and port together |
| **Image** | A sealed box design with everything inside, ready to copy. It does not run | A recipe card plus packed ingredients |
| **Container** | A real box made from an image, **running** | The meal being cooked from the recipe |
| **Registry** | A store of images to download from | A depot or market for container designs |
| **Docker Hub** | The biggest public registry | The biggest depot |
| **Pull** | Download an image from a registry | Collect a box design from the depot |
| **Tag** | The version name after the `:` (e.g. `nginx:alpine`) | The size or type on a seed packet |
| **Dockerfile** | The written recipe to build an image | A recipe written step by step |
| **Layer** | One step of the recipe, saved | One egg tray in a stack |
| **Port** (`-p`) | Connects a laptop door to a container door | A counter at the compound gate, joined to a flat's door |
| **Volume** (`-v`) | A store room outside the box; data survives when the box is removed | A locked store room |
| **Environment variable** (`-e`) | A setting given to a box when it starts | A delivery note with the box |
| **Compose** | One plan to start many boxes together | The plan for market day |
| **Service** | One box in the Compose plan (`web`, `db`, `storage`) | One person with a job on market day |
| **`.env`** | A file with passwords and settings, kept private | A sealed envelope that stays in the office |
| **Daemon** | The Docker worker that runs in the background | The worker who does what you order |

## 4. Image vs container

```
        IMAGE (recipe)                    CONTAINERS (running boxes)
   +---------------------+           +----------+  +----------+
   |  nginx:alpine       |  ----->   |  shop1   |  |  shop2   |
   |  (on the shelf)     |  docker   | running  |  | running  |
   +---------------------+   run     +----------+  +----------+

   One image  ->  many containers.
   Remove a container  ->  the image is still on the shelf.
```

## 5. Life of a container

```
   docker run        docker stop        docker rm
  ------------> RUNNING ------------> STOPPED ------------> REMOVED
                   ^                     |
                   +---- docker start ---+
```

## 6. Container vs virtual machine

```
   VIRTUAL MACHINES = whole houses          CONTAINERS = flats in one building
   +------+  +------+  +------+             +----------------------------+
   | roof |  | roof |  | roof |             |          one roof          |
   | app  |  | app  |  | app  |             | +------+ +------+ +------+ |
   | own  |  | own  |  | own  |             | | app  | | app  | | app  | |
   |system|  |system|  |system|             | +------+ +------+ +------+ |
   +------+  +------+  +------+             |  shared water, shared base |
    heavy, slow to build                    +----------------------------+
                                             light, quick to build
```

A container shares the computer's core (the "foundation"). A virtual machine brings its whole own system.

## 7. Ports: `-p 8080:80`

```
   VISITOR                LAPTOP (the compound)
   (browser,        +--------------------------------------+
    phone)          |  gate counter 8080                   |
      |             |       |                              |
      +--- 8080 --->|       +-------> [ container ]        |
                    |                 [ door 80 ]          |
                    |                 [ nginx   ]          |
                    +--------------------------------------+

   -p 8080:80   =   laptop 8080  goes to  container 80
                    LAPTOP FIRST, CONTAINER SECOND
```

Same laptop: `http://localhost:8080` · Phone on the same Wi-Fi: `http://192.168.x.x:8080`

## 8. Volumes: `-v coopdata:/var/lib/postgresql/data`

```
   WITHOUT a volume                       WITH a volume
   +-------------+                        +-------------+     +-----------+
   |  container  |                        |  container  |---->| coopdata  |
   |  [orders]   |                        |             |     | [orders]  |
   +-------------+                        +-------------+     +-----------+
   remove it -> orders GONE               remove it -> store room stays
                                          new container + same volume
                                          -> orders still there
```

## 9. The whole co-op system (Compose)

```
                          LAPTOP
   phone / browser   +--------------------------------------------------+
         |           |                                                  |
         +-- 5000 -->|  [ web ]  Flask app (topic 08)                   |
                     |     |                                            |
                     |     +-- "db" -------> [ db ] PostgreSQL (04)     |
                     |     |                    |  (dbdata volume)      |
                     |     |                                            |
                     |     +-- "storage" --> [ storage ] RustFS (05)    |
                     |                          |  (photodata volume)   |
   console --- 9001 -|------------------------->+                       |
                     +--------------------------------------------------+

   Boxes find each other by NAME (db, storage): Docker's own phonebook (DNS).
   Passwords come from the .env envelope.
```

## 10. Remember

- **Image** = recipe. **Container** = running box.
- **`-p` laptop:container**, laptop first.
- **Volume** = store room. Data inside a box dies with the box.
- **`-e`** = delivery note. Passwords go in **`.env`**, never in the image.
- **`docker compose down`** keeps data. **`down -v`** deletes it.
- Use **official** images. Keep them **small**. Open only the **doors** you need.
