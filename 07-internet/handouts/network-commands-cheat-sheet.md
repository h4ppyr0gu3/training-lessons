# Network Commands Cheat Sheet

**Open a terminal** (the same one as in Programming): Windows: press the **Windows key**, type `terminal`, **Enter** (older Windows: `powershell`). Linux: **Ctrl+Alt+T**. Mac: **Cmd+Space**, type `terminal`, **Enter**. Every Windows command below also works in the old Command Prompt (`cmd`).

**Stop a command that keeps running:** **Ctrl+C**. **Bring back the last command:** **↑**.

## 1. The commands

| I want to... | Windows | Linux | Mac |
|---|---|---|---|
| See my IP address | `ipconfig` | `ip addr` (or `ip a`) | `ipconfig getifaddr en0` |
| See my router (gateway) | `ipconfig` → *Default Gateway* | `ip route` → `default via ...` | `netstat -rn` → *default* |
| Ask "are you there?" | `ping 192.168.1.1` | `ping -c 4 192.168.1.1` | `ping -c 4 192.168.1.1` |
| See the routers on the road | `tracert -d wikipedia.org` | `traceroute wikipedia.org` or `tracepath wikipedia.org` | `traceroute wikipedia.org` |
| Turn a name into an IP | `nslookup wikipedia.org` | `nslookup wikipedia.org` | `nslookup wikipedia.org` |
| Ask a different phonebook | `nslookup wikipedia.org 1.1.1.1` | same | same |
| See open doors (ports) | `netstat -an \| findstr LISTENING` | `ss -tln` | `netstat -an \| grep LISTEN` |
| Make this computer a small web server (port 8000) | `python -m http.server 8000` (or `py -m http.server 8000`) | `python3 -m http.server 8000` | `python3 -m http.server 8000` |

`-c 4` = send 4 pings and stop (Windows sends 4 by itself). `-d` = don't look up router names (faster).

## 2. Reading `ipconfig` (Windows)

```
Wireless LAN adapter Wi-Fi:

   IPv4 Address. . . . . . . . . . . : 192.168.1.23      <-- MY ADDRESS
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1       <-- MY ROUTER
```

## 3. Reading `ip addr` and `ip route` (Linux)

```
2: wlp2s0: <BROADCAST,MULTICAST,UP,LOWER_UP> ... state UP ...
    inet 192.168.1.23/24 brd 192.168.1.255 scope global dynamic noprefixroute wlp2s0
         ^^^^^^^^^^^^ MY ADDRESS (ignore /24)
```
`lo` with `127.0.0.1` = this computer itself. Look for the card starting `wl` (Wi-Fi) or `en`/`eth` (cable).

```
default via 192.168.1.1 dev wlp2s0 proto dhcp src 192.168.1.23 metric 600
            ^^^^^^^^^^^ MY ROUTER
```

## 4. Reading `ping`, line by line

```
Pinging 192.168.1.100 with 32 bytes of data:                <-- I am shouting now
Reply from 192.168.1.100: bytes=32 time=4ms TTL=64          <-- they answered, in 4 ms
...
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),        <-- summary
```
```
PING 192.168.1.100 (192.168.1.100) 56(84) bytes of data.    <-- I am shouting now (Linux)
64 bytes from 192.168.1.100: icmp_seq=1 ttl=64 time=3.81 ms  <-- answer 1, in 3.81 ms
...
4 packets transmitted, 4 received, 0% packet loss, time 3004ms   <-- summary
rtt min/avg/max/mdev = 2.950/3.487/4.120/0.492 ms           <-- fastest / middle / slowest
```
- `time=` = how long the trip there and back took. *ms* = millisecond, 1/1000 of a second.
- Small time (1-10 ms) = near, same LAN. Bigger time = far away.
- `TTL` / `ttl` = a counter inside the packet. Ignore it.
- `Request timed out` / `100% packet loss`: the computer may be set not to answer ping, or it's off, or the address is wrong, or your Wi-Fi is off.

## 5. Reading `tracert` / `traceroute`

Windows:
```
  1     2 ms     1 ms     2 ms  192.168.1.1      <-- hop 1: my own router
  2    25 ms    31 ms    22 ms  10.20.0.1        <-- hop 2: the ISP
  3     *        *        *     Request timed out.   <-- a quiet router (still works)
  4    40 ms    38 ms    41 ms  ...
```
Linux:
```
 1  _gateway (192.168.1.1)  5.818 ms  5.900 ms  6.003 ms     <-- hop 1: my own router
 2  100.64.0.1 (100.64.0.1)  42.543 ms  42.764 ms  42.997 ms
 3  * * *                                                   <-- a quiet router
```
**Each line = one router = one bus stage.** The three times are three tries. On Linux, if the last lines are all `* * *`, press **Ctrl+C**.

## 6. Reading `nslookup`, line by line

Windows:
```
Server:  router.home            <-- who I asked (may say UnKnown: fine)
Address:  192.168.1.1           <-- the phonebook's address

Non-authoritative answer:       <-- from a copy of the book: normal
Name:    wikipedia.org          <-- the name I asked about
Addresses:  2a02:ec80:600:ed1a::1   <-- THE ANSWER (IPv6, with colons)
          185.15.58.224             <-- THE ANSWER (IPv4, with dots)
```
Linux:
```
Server:		127.0.0.53          <-- who I asked (a helper on this laptop)
Address:	127.0.0.53#53       <-- its address, door 53

Non-authoritative answer:
Name:	wikipedia.org
Address: 185.15.58.224           <-- THE ANSWER
```
`Non-existent domain` (Windows) / `NXDOMAIN` (Linux) = no such name in the phonebook. Your numbers may be different: big websites have many servers.

## 7. Small web server: steps

1. In the terminal: `mkdir share`, then `cd share`.
2. Put only files you want to share in it, e.g. `prices.txt` saved from Thonny.
3. Run `python -m http.server 8000` (Windows; or `py -m http.server 8000`) or `python3 -m http.server 8000` (Linux/Mac). You see `Serving HTTP on ... port 8000 ...`.
4. Same laptop: open `http://localhost:8000`.
5. Phone on the **same Wi-Fi**: open `http://<laptop IP>:8000`, e.g. `http://192.168.1.23:8000`.
6. Each visit adds a line: who asked, what, and `200` (= OK).
7. Finished? **Ctrl+C**. Never leave it running on public Wi-Fi.

## 8. Doors (ports) to know

| Port | Door for |
|---|---|
| 80 | Web pages (HTTP) |
| 443 | Secure web pages (HTTPS, padlock) |
| 22 | SSH: typing commands on a far-away computer |
| 53 | DNS, the phonebook |
| 5432 | PostgreSQL database |
| 9000 | RustFS storage bucket (S3 API, for programs) |
| 9001 | RustFS console (for people, in the browser) |

## 9. Private or public address?

| Starts with | Type |
|---|---|
| `192.168.` | Private (home, office, classroom) |
| `10.` | Private |
| `172.16.` to `172.31.` | Private |
| `127.` | This computer (localhost) |
| `169.254.` | No address from the router: check the Wi-Fi |
| Anything else | Usually public |

## 10. Android: find my IP address

**Settings → Wi-Fi → tap your network (or ⚙) → IP address** (maybe under *Advanced*).
Or **Settings → About phone → Status → IP address**.
Menus differ between phone brands. Search Settings for "IP address".
