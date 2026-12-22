# Docker Cheat Sheet

Type commands in the terminal: **PowerShell** (Windows), **Terminal** (Mac, Linux).
Small letters. A space between each word. Two dashes in `--name`, one dash in `-d`, `-p`, `-v`, `-e`.

## 1. Check Docker

| I want to... | Command |
|---|---|
| See if Docker is installed | `docker --version` |
| Test that it works | `docker run hello-world` |
| See if Compose is installed | `docker compose version` |

## 2. Images (the recipes on the shelf)

| I want to... | Command |
|---|---|
| List my images | `docker images` |
| Download an image | `docker pull nginx:alpine` |
| Remove an image | `docker rmi nginx:alpine` |
| Build an image from a Dockerfile in this folder | `docker build -t coop-app .` (note the dot!) |
| Save images to a file (for USB) | `docker save -o images.tar nginx:alpine alpine:3` |
| Load images from a file | `docker load -i images.tar` |

## 3. Containers (the running boxes)

| I want to... | Command |
|---|---|
| Start a box in the background, with a name | `docker run -d --name shop1 nginx:alpine` |
| Start a box and type inside it | `docker run -it alpine:3 sh` |
| Start a box that removes itself when it stops | `docker run --rm alpine:3 echo hello` |
| List running boxes | `docker ps` |
| List all boxes, also stopped | `docker ps -a` |
| Read a box's diary | `docker logs shop1` |
| Go inside a running box | `docker exec -it shop1 sh` (leave with `exit`) |
| Stop a box | `docker stop shop1` |
| Start it again | `docker start shop1` |
| Remove a stopped box | `docker rm shop1` |
| Stop and remove in one go | `docker rm -f shop1` |
| Remove a box and its unnamed volume | `docker rm -f -v tempdb` |

## 4. Ports, volumes, settings

**Ports:** `-p LAPTOP:CONTAINER` (laptop first, container second)
```
docker run -d --name farmweb -p 8080:80 nginx:alpine
```
Open `http://localhost:8080`. From a phone on the same Wi-Fi: `http://<laptop IP>:8080`.

**Lend a folder** (your website):

Mac / Linux:
```
docker run -d --name farmweb -p 8080:80 -v "$(pwd)/farm-site":/usr/share/nginx/html:ro nginx:alpine
```
Windows PowerShell:
```
docker run -d --name farmweb -p 8080:80 -v "${PWD}\farm-site:/usr/share/nginx/html:ro" nginx:alpine
```

**Named volume** (a store room that survives) and **environment variable** (a delivery note):
```
docker run -d --name coopdb -e POSTGRES_PASSWORD=practice-only-123 -v coopdata:/var/lib/postgresql/data postgres:16-alpine
docker exec -it coopdb psql -U postgres
```

| I want to... | Command |
|---|---|
| List volumes | `docker volume ls` |
| Delete a volume (**deletes the data!**) | `docker volume rm coopdata` |

## 5. Dockerfile for the co-op app

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["flask", "--app", "app", "run", "--host=0.0.0.0", "--port=5000"]
```
```
docker build -t coop-app .
docker run -d --name coopapp -p 5000:5000 coop-app
```

## 6. Docker Compose (run inside the folder with `compose.yaml`)

| I want to... | Command |
|---|---|
| Build and start everything | `docker compose up -d --build` |
| Start again (nothing changed) | `docker compose up -d` |
| List the boxes | `docker compose ps` |
| Read one box's diary | `docker compose logs web` |
| Storage console (RustFS) | Browser: `http://localhost:9001`, log in with the keys from `.env` |
| Run a command in a box | `docker compose exec db psql -U coop -d coop` |
| Stop and remove boxes, **keep data** | `docker compose down` |
| Stop, remove boxes **and delete data** | `docker compose down -v` |

## 7. Cleaning up

| I want to... | Command |
|---|---|
| See how much space Docker uses | `docker system df` |
| Remove stopped boxes | `docker container prune` |
| Remove old unnamed images | `docker image prune` |
| Remove unnamed volumes no box uses (named ones stay) | `docker volume prune` |
| Big clean (ask the trainer first on a shared laptop) | `docker system prune` |

## 8. When something goes wrong

| Message | What it means / fix |
|---|---|
| `command not found` / `not recognized` | Docker not installed, or Docker Desktop not open |
| `Cannot connect to the Docker daemon` | Docker is not running. Open Docker Desktop, or on Linux `sudo systemctl start docker` |
| `permission denied ... docker.sock` (Linux) | Use `sudo docker ...`, or ask the trainer to add you to the `docker` group, then log out and in |
| `port is already allocated` | That laptop door is taken. Use another left number, e.g. `-p 8081:80` |
| `name ... is already in use` | `docker rm -f <name>`, then try again |
| `Unable to find image ... locally` | Not an error: Docker is downloading it |
| `pull access denied` / `not found` | Wrong image name or tag, or the image is not available. Check spelling |
| Container shows `Exited (1)` | It crashed. Read `docker logs <name>` |

## 9. Good habits

1. Use **official** or **verified** images. Read the image page first.
2. **Never** put passwords in a Dockerfile or image. Use a `.env` file.
3. Put `.env` in `.gitignore` and `.dockerignore`. Share only `.env.example`.
4. Keep images small: `slim` or `alpine`, `.dockerignore`, `--no-cache-dir`.
5. Open only the doors (ports) visitors need. Never open a database to the internet.
6. Clean up, but read every "Are you sure?" question before typing `y`.
