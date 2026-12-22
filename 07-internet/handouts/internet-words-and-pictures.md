# Internet Words and Pictures

*Keep this sheet. You will use these words in Websites and Docker too.*

## 1. The chain: from your phone to the website

```
 YOUR PHONE  ~~air~~>  WI-FI ROUTER  ---->  ISP  ====fibre====>  more networks  ====undersea cable====>  DATA CENTRE
     or      ~~air~~>  MOBILE MAST   ---->                                                              (servers)

 |<------ LAN: one place ------>|<----------------------- THE INTERNET: a network of networks -------------------->|
```

Only the first step goes through the air. The rest is mostly **cables** on the ground and under the sea.

## 2. Words

| Word | Means | Like... |
|---|---|---|
| **Network** | Computers or phones connected so they can share | Villages joined by roads |
| **LAN** | A small network in one place (home, shop, classroom) | One homestead |
| **Internet** | A network of networks, all over the world | All the roads of all countries |
| **Router** | Box that passes messages on, one step at a time | The stage worker at the bus stage |
| **Switch** | Box that joins devices by cable inside one network, and sends each message to the right socket only | The school secretary with named letter boxes |
| **Access point** | Box that turns a cable into Wi-Fi | A tap at the end of a water pipe |
| **MAC address** | The number of a network card, e.g. `A4:5E:60:12:9B:07`; switches use it | The number stamped on a bicycle frame |
| **Topology** | The shape of a network: star, tree, mesh, bus or ring | The shape of the roads in a town |
| **Wi-Fi router** | The router in your home or shop; gives out addresses | The courtyard / the school clerk |
| **Mobile mast** | Tall tower that talks to phones by radio | The bus stage on the main road |
| **ISP** | The company that connects you (bundles, Wi-Fi line) | The matatu company |
| **Data centre** | Building full of servers running day and night | The big warehouse in the city |
| **IP address** | The address of a device, e.g. `192.168.1.23` | House number / P.O. Box |
| **Private address** | Used only inside a LAN: `192.168.x.x`, `10.x.x.x`, `172.16-31.x.x` | Dorm and bed number in a school |
| **Public address** | Unique on the whole internet | The school's P.O. Box |
| **localhost / 127.0.0.1** | This same computer | A note to yourself |
| **IPv6** | Newer, longer addresses, e.g. `2001:db8::1` | A longer house number |
| **Packet** | A small numbered piece of a message | One piece of a bed sent by matatu |
| **Hop** | One step from one router to the next | One bus stage |
| **DNS** | Turns a name into an IP address | The phonebook / your Contacts |
| **Client** | The one who asks | The customer |
| **Server** | The one who answers, waiting all day | The shopkeeper |
| **Port** | A numbered door on a computer, one for each program | A numbered door (counter) in the District Office |
| **Protocol** | Rules everyone agrees on | Greeting rules; the rules of the post |
| **TCP** | Every piece counted, missing pieces sent again | Registered letter with receipt |
| **UDP** | Fast, no checking, no resending | Loudspeaker announcement at the market |
| **HTTP** | Rules for asking for web pages | Asking the shopkeeper for an item |
| **HTTPS** | HTTP in a sealed envelope; shows a padlock | A sealed letter, not a postcard |
| **Bandwidth** | How much can travel at once | How big the lorry / how wide the road |
| **Latency** | How long one trip takes (in ms) | How far the journey is |
| **ms** | Millisecond = 1/1000 of a second | A blink is much longer |
| **bit / byte** | Speed is in bits (Mbps); bundles in bytes (MB, GB). 8 bits = 1 byte | |

## 3. A packet is like an envelope

```
+-----------------------------------------------+
| TO:   203.0.113.5   port 443                  |
| FROM: 192.168.1.10                            |
| PIECE: 3 of 8                                 |
|                                               |
|   "...TEN BAGS..."                            |
+-----------------------------------------------+
```

The message is torn into pieces. Pieces may take different roads. The receiver puts them back in order and asks again for any missing piece.

## 4. Address and port: building and door

```
        192.168.1.100 : 5432
        ^^^^^^^^^^^^^   ^^^^
        the building    the door
        (IP address)    (port)
```

| Port | Door for |
|---|---|
| 80 | Web pages (HTTP) |
| 443 | Secure web pages (HTTPS, padlock) |
| 22 | SSH: typing commands on a far-away computer |
| 53 | DNS, the phonebook |
| 5432 | PostgreSQL database |
| 9000 | RustFS storage bucket (S3 API): the door for programs like rclone and Python |
| 9001 | RustFS console: the door for people, in the browser |
| 8000, 5000, 8080 | Often used for small test servers in class |

## 5. What happens when you open a website

1. You type `tumaini-coop.example`.
2. Phone asks **DNS**: "What is the number?" → `203.0.113.5`.
3. Phone sends **packets** to `203.0.113.5`, **port 443**.
4. **Routers** pass them hop by hop.
5. The **server** answers. **TCP** checks all pieces arrived. **HTTPS** keeps them sealed.
6. Your phone puts the pieces together and shows the page.

## 6. Wi-Fi or mobile data?

| | Wi-Fi | Mobile data |
|---|---|---|
| Talks to | A router nearby | A mast |
| Pays | The owner of the line | You (bundle) |
| Use for | Updates, big downloads, video | On the move, money and passwords when there's no trusted Wi-Fi |

**Biggest data eaters:** video (watching and calls), updates, big downloads. **Smallest:** text messages.

**Save data:** updates on Wi-Fi only · turn off video auto-download in WhatsApp · lower video quality · Data Saver · set a data warning.

## 7. Staying safe

- Before typing a password: look for **`https://`** (padlock) **and** the **right name**.
- The padlock means *sealed*, not *honest*. Fake sites can have a padlock.
- The real name is the part just before the first `/`, at its end: in `https://mybank.example.win-prize.example/login` the real site is `win-prize.example`.
- On public Wi-Fi: use mobile data for money and passwords; don't share folders or run servers (close your doors); forget the network after.
- Don't click links in surprise messages. Open the official app or type the address yourself.
- Turn the hotspot off when you finish, and always give it a password.

*(`.example` names and `203.0.113.x` addresses are made-up names and numbers used only for teaching.)*
