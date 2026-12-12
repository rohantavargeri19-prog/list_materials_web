// Parts still to buy. Edit this file to change the list; the page rebuilds itself from it.
// lo/hi: price per unit in INR incl. GST (same number = one checked price).
// v: 1 = price read from the shop page on CHECKED date, 0 = estimate.
// o: 1 = optional, left out of totals.
// phase: buying phase 1-5 (see window.PHASES). img: photo key in assets/img (.jpg unless it has an extension) or a full URL. imgs: 1 = similar part, not the exact one.
window.CHECKED = "5 Dec 2026";

window.ORDERS = [
  ["Order 1 (6 items): ESP32-S3 DevKit, LD2410C-P, 12 V adapter, LM2596 buck, barrel jack, WS2812 ring", 2127],
  ["Order 2 (18 items): ESP32-C3, MC-38, caps, diodes, TFT, 18650 kit, breadboards, wires and more", 1290]
];

window.SCHEDULES = [
  { k: "hub", no: "I", h: "The Hub",
    w: "The wall base station and the node carrier PCB that every unit is built on. Covers the Week 0 prototype order and the first board run." },
  { k: "dock", no: "II", h: "The Door Dock",
    w: "Phase 1 door hub (reed switch, radar, iPhone check, Telegram alert) and phase 2 lights. Runs on a spare ESP32 you already own until the node PCB arrives." },
  { k: "drone", no: "III", h: "The Drone Guard",
    w: "Version 1: a custom brushed ESP32 drone with the camera on board. It sits on a pad on the platform above the PC, lifts off when the alarm fires, turns to the door, sends the photo, and lands back on the pad." },
  { k: "wire", no: "IV", h: "Upgrades: Sensors and Wiring",
    w: "Better than the HC-SR04 and better than loose Dupont jumpers. The radar is the real upgrade for Desk Sentinel; the rest makes the wiring tidy, latched and easy to unplug. Prices checked 10 Dec 2026." },
  { k: "extra", no: "V", h: "Already Bought, Off the Plan",
    w: "Bench stock from the same two orders, for breadboard tests and the battery door node. Paid, so counted in the money spent." }
];

window.PARTS = [
  // ---- I. Hub ----
  { s: "hub", phase: 1, img: "s3mini", urg: 1, w: "online", n: "ESP32-S3 SuperMini", p: "Wall gateway: hears the units over ESP-NOW and serves the dashboard the Samsung tab shows", q: 1, lo: 450, hi: 700, v: 0,
    shop: "Robu", u: "https://robu.in/?s=ESP32-S3+super+mini" },
  { s: "hub", phase: 3, w: "online", n: "ZORBES wall tablet mount (4.7–13\")", p: "Holds your Samsung tab on the wall; use the tab's own charger and a long USB-C cable (set Protect battery to 85%)", q: 1, lo: 794, hi: 794, v: 1,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=ZORBES+wall+tablet+mount", st: "Deal price" },
  { s: "hub", phase: 5, img: "crowpanel", w: "online", o: 1, n: "Elecrow CrowPanel 7.0\" ESP32-S3 HMI display", p: "Not needed now: the Samsung tab is the screen. Only if you want a dedicated panel later", q: 1, lo: 4619, hi: 4619, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/elecrow-7-0-esp32-hmi-display-arduino-lvgl-micropython-platformio-compatible", st: "In stock",
    alt: "4.3\" version, ₹2,739 (sold out)", au: "https://robocraze.com/products/crowpanel-4-3-inch-esp32-hmi-display-with-rgb-tft-touch-screen" },
  { s: "hub", phase: 1, img: "s3devkit", n: "ESP32-S3 DevKit (WROOM-1 N16R8)", p: "Breadboard twin of the node carrier PCB, same chip", q: 1, lo: 849, hi: 849, v: 1, paid: 849, on: "Order 1 (6 items)",
    shop: "Robo Bazar", u: "https://robobazar.in/product/esp32-s3-devkit-n16r8-development-board/" },
  { s: "hub", dmg: 1, phase: 1, img: "c3", n: "ESP32-C3 SuperMini", p: "Radio buddy beside the Uno", q: 1, lo: 259, hi: 259, v: 1, paid: 259, on: "Order 2 (18 items)",
    shop: "Robocraze", u: "https://robocraze.com/products/esp32-c3-super-mini-development-board-unsoldered" },
  { s: "hub", phase: 3, img: "c3", w: "local", n: "ESP32-C3 SuperMini (second)", p: "Spare sensor node; the plan had two", q: 1, lo: 259, hi: 259, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/esp32-c3-super-mini-development-board-unsoldered", st: "In stock" },
  { s: "hub", phase: 1, img: "adapter12", n: "12 V 2 A adapter + DC barrel jack", p: "One supply for the wall station; also runs the LiPo charger", q: 1, lo: 421, hi: 421, v: 1, paid: 421, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=12V+2A+adapter" },
  { s: "hub", phase: 1, img: "lm2596", n: "LM2596 buck converter with voltmeter", p: "12 V down to 5 V for the bench and the first node", q: 1, lo: 129, hi: 129, v: 1, paid: 129, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=LM2596" },
  { s: "hub", phase: 1, img: "mp1584", urg: 1, w: "local", n: "MP1584 buck converter modules", p: "Small 12 V to 5 V / 3.3 V bucks for the other devices", q: 3, lo: 50, hi: 90, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MP1584" },
  { s: "hub", phase: 1, imgs: 1, img: "ring", n: "WS2812 24-LED ring", p: "Status lights on one data pin; fixes Unit B's RGB trouble", q: 1, lo: 139, hi: 139, v: 1, paid: 139, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=WS2812+ring" },
  { s: "hub", phase: 5, img: "https://static.tp-link.com/upload/image-line/Tapo_L920-5(EU)_1.20-201x180x70mm-7022510520_compressed_large_20241101032002j.png", w: "online", n: "TP-Link Tapo L920-5 smart Wi-Fi RGBIC light strip, 5 m", p: "Workspace and hub ambient light; runs on the Tapo app and works with Home Assistant later", q: 1, lo: 2799, hi: 2799, v: 1,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=TP-Link+Tapo+L920-5", st: "Deal price (MRP ₹5,799)" },
  { s: "hub", phase: 5, img: "wipro", imgs: 1, w: "online", n: "Wipro Next smart Wi-Fi LED batten, 20 W (CCT + RGB)", p: "Replaces the tubelight behind you: 2700–6500 K dimmable reading light, and bright even light for the drone camera. Works with Alexa / Google", q: 1, lo: 1199, hi: 1199, v: 1,
    shop: "Zepto / Amazon.in", u: "https://www.amazon.in/s?k=Wipro+Next+smart+wifi+LED+batten+20W", st: "Deal price (MRP ₹2,690)" },
  { s: "hub", phase: 5, img: "wiz", imgs: 1, w: "online", n: "Philips WiZ smart Wi-Fi bulb, 9 W, B22, full colour + tunable white", p: "For the tripod floor lamp. Local control over your Wi-Fi (Home Assistant's WiZ integration, no cloud needed), so the hub can switch it too. 9 W keeps the fabric shade cool", q: 1, lo: 599, hi: 599, v: 1,
    shop: "Philips Smart Light Hub (official)", u: "https://in.shop.lighting.philips.com/products/philips-wiz-smart-led-bulbs-full-color-wi-fi-series", st: "Pick B22 · 9 W",
    alt: "TP-Link Tapo L530B, B22 (Amazon, ~₹846)", au: "https://www.amazon.in/s?k=Tapo+L530B" },
  { s: "hub", phase: 3, img: "qwiic", w: "online", n: "Qwiic JST-SH 4-pin cable (150 mm) + JST-PH 4-pin headers", p: "Plug-in wiring between boards and sensors: ₹175 cable, ₹22 per header", q: 1, lo: 263, hi: 400, v: 1,
    shop: "Robu", u: "https://robu.in/?s=STEMMA+QT+Qwiic+JST+SH+4-pin+cable", st: "In stock" },
  { s: "hub", phase: 3, img: "pcb.svg", w: "online", n: "Node carrier PCB rev A, 5 assembled", p: "JLCPCB order, including shipping and customs", q: 1, lo: 3000, hi: 6000, v: 0,
    shop: "JLCPCB", u: "https://jlcpcb.com/" },
  { s: "hub", phase: 1, img: "bench", urg: 1, w: "local", n: "Flux, solder wick, USB power meter", p: "Bench basics for bring-up", q: 1, lo: 400, hi: 700, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=solder+flux+wick+usb+power+meter" },
  { s: "hub", phase: 5, img: "max3485", w: "online", o: 1, n: "MAX3485 RS-485 module", p: "Later: wired bus and Modbus practice (phase 5)", q: 2, lo: 80, hi: 150, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MAX3485" },
  { s: "hub", phase: 5, img: "rpi4", w: "online", o: 1, n: "Raspberry Pi 4 (2 GB)", p: "Later: Home Assistant so the PC can sleep (phase 4)", q: 1, lo: 4000, hi: 6000, v: 0,
    shop: "Robu", u: "https://robu.in/?s=raspberry+pi+4" },

  // ---- II. Door Dock ----
  { s: "dock", phase: 1, img: "ld2410c", n: "HLK-LD2410C-P mmWave radar", p: "Confirms someone actually walked in", q: 1, lo: 589, hi: 589, v: 1, paid: 589, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=LD2410C" },
  { s: "dock", phase: 1, img: "mc38", n: "MC-38 magnetic reed switch", p: "Door open or closed", q: 1, lo: 57, hi: 57, v: 1, paid: 57, on: "Order 2 (18 items)",
    shop: "Robocraze", u: "https://robocraze.com/search?q=MC-38" },
  { s: "dock", phase: 2, img: "https://oakter.com/assets/mini-ups-plus-hero-BR3VVkkM.jpg", imgs: 1, w: "online", n: "Oakter Mini UPS, 12 V", p: "Router and hub stay up through a power cut", q: 1, lo: 1299, hi: 1299, v: 1,
    shop: "Oakter", u: "https://oakter.com/mini-ups", st: "From ₹1,299" },
  { s: "dock", phase: 1, n: "100 µF caps, 1N5819 Schottky diodes, ceramic cap box", p: "Part of the brownout protection kit", q: 1, lo: 80, hi: 80, v: 1, paid: 80, on: "Order 2 (18 items)",
    shop: "Robocraze", u: "https://robocraze.com/search?q=1N5819" },
  { s: "dock", phase: 1, img: "ptc", urg: 1, w: "local", n: "470 µF cap, PTC resettable fuse, SMBJ15A TVS", p: "12 V input protection. Polyfuse = \"PTC resettable fuse\", 1.1 A hold, 16 V or more (e.g. MF-R110 / RXEF110). If you can't find one, a 2 A glass fuse in a holder does the same job, it just needs replacing after a fault. SMBJ15A is ₹16", q: 1, lo: 60, hi: 120, v: 0,
    shop: "Robu", u: "https://robu.in/?s=ptc+resettable+fuse", alt: "SMBJ15A (Robu)", au: "https://robu.in/?s=SMBJ15A" },
  { s: "dock", phase: 1, img: "wire2c", urg: 1, w: "local", n: "2-core wire, JST-PH leads, ABS case", p: "Door wiring: any 2-core 0.5 sq mm flexible wire (or red-black wire) from a local electrical shop. Case: Robu's ₹164 ABS Pi 3 case works as the hub box", q: 1, lo: 250, hi: 400, v: 0,
    shop: "Local electrical shop", u: "https://robu.in/?s=red+black+wire", alt: "ABS case (Robu)", au: "https://robu.in/?s=raspberry+pi+3+abs+case" },
  { s: "dock", phase: 2, img: "ws2812strip", w: "local", n: "SK6812 / WS2812B 5 V strip, 60 LED/m, 2 m", p: "Welcome light and alarm light in one, driven by the hub", q: 1, lo: 400, hi: 900, v: 0,
    shop: "Robu", u: "https://robu.in/?s=WS2812B+strip" },
  { s: "dock", phase: 2, img: "adapter12", imgs: 1, w: "local", n: "5 V 4–6 A adapter (barrel jack)", p: "Strip power, kept off the ESP32 rail. The listed one is out of stock: any 5 V adapter rated 4 A or more works", q: 1, lo: 400, hi: 700, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=5V+5A+adapter+DC+barrel" },
  { s: "dock", phase: 2, img: "ahct125", w: "local", n: "74AHCT125N (DIP-14) + 330 Ω + 1000 µF", p: "Clean 5 V data for the strip. Get the DIP-14 (\"N\") package: the BQ one is a tiny QFN you can't breadboard or hand-solder", q: 1, lo: 60, hi: 120, v: 0,
    shop: "Robu", u: "https://robu.in/?s=74AHCT125N" },
  { s: "dock", phase: 2, w: "online", o: 1, n: "Aluminium LED channel + diffuser (pack of 10)", p: "Not needed: it only makes the light look smoother. Skip it for now", q: 1, lo: 999, hi: 999, v: 1,
    shop: "Amazon.in", u: "https://www.amazon.in/Aluminum-Diffuser-Mounting-LED-Strip/dp/B0GVDH1LRW" },
  { s: "dock", phase: 2, img: "a7670c", w: "online", n: "SIM A7670C 4G LTE board + 4G antenna", p: "Alerts still go out when broadband is down", q: 1, lo: 2184, hi: 2184, v: 1,
    shop: "123Projects", u: "https://123projects.in/product/sim-a7670c-4g-lte-development-board-with-4g-antenna/", st: "10 in stock",
    alt: "Ktron (board only, ₹1,160)", au: "https://ktron.in/product/sim-a7670c-4g-lte-development-board/" },

  // ---- III. Drone Guard: custom brushed ESP32 camera drone, V1 ----
  { s: "drone", phase: 4, img: "https://quartzcomponents.com/cdn/shop/files/LiteWing_Drone_Positioning_Module.jpg?v=1778924585", w: "online", n: "Optical flow + ToF height module (PMW3901 + VL53L1X)", p: "Holds the hover over the pad; same sensors as the Crazyflie flow deck that ESP-Drone firmware supports", q: 1, lo: 2095, hi: 2095, v: 1,
    shop: "Quartz Components", u: "https://quartzcomponents.com/products/litewing-drone-positioning-module-optical-flow-tof-sensor-for-height-hold-indoor-position-hold-vl53l1x-pmw3901", st: "In stock" },
  { s: "drone", phase: 4, img: "xiao", w: "online", n: "Seeed XIAO ESP32S3 Sense (on the drone)", p: "The built-in camera; it goes on last, after the drone flies well, so wait for a restock at about ₹1,600. Don't pay ₹5,000 on Amazon.", q: 1, lo: 1599, hi: 1599, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/seeed-studio-xiao-esp32s3-sense", st: "Sold out",
    alt: "Hubtronics", au: "https://hubtronics.in/communication-modules/wireless-modules/seeed-studio-xiao-esp32s3-sense" },
  { s: "drone", phase: 4, img: "s3mini", w: "online", n: "ESP32-S3 SuperMini (flight controller)", p: "Runs Espressif's open ESP-Drone firmware; separate from the camera board so flying never waits on Wi-Fi photos", q: 1, lo: 450, hi: 700, v: 0,
    shop: "Amazon", u: "https://www.amazon.in/Generic-ESP32-S3-Supermini/dp/B0HKD67RF3" },
  { s: "drone", phase: 4, img: "mpu6050", w: "online", n: "MPU-6050 3-axis gyro + accelerometer", p: "Gyro and accelerometer for the flight controller (I2C)", q: 1, lo: 199, hi: 199, v: 1,
    shop: "Robu", u: "https://robu.in/product/mpu-6050-gyro-sensor-2-accelerometer/", st: "In stock" },
  { s: "drone", phase: 4, img: "motors", w: "online", n: "8520 coreless motors (CW + CCW) with 65 mm props", p: "Brushed 1S motors, 39,000 rpm. You need four (2 CW red/blue + 2 CCW black/white): the page doesn't say how many are in a pack, so ask the shop and buy two packs if it's a pair", q: 1, lo: 698, hi: 1397, v: 1,
    shop: "The Engineer Store", u: "https://www.theengineerstore.in/products/65mm-blade-propeller-prop-with-8520-cw-ccw-coreless-brushed-motor-for-indoor-racing-drone-quad-copter", st: "In stock",
    alt: "Amazon (Invento)", au: "https://www.amazon.in/Invento-8-5x20mm-Coreless-Propeller-Drones/dp/B07FQZ27GB" },
  { s: "drone", phase: 4, img: "props", w: "online", n: "65 mm spare propellers", p: "Bumps break props", q: 1, lo: 100, hi: 250, v: 0,
    shop: "Amazon (Invento)", u: "https://www.amazon.in/Invento-8-5x20mm-Coreless-Propeller-Drones/dp/B07FQZ27GB" },
  { s: "drone", phase: 4, img: "ao3400", w: "local", n: "AO3400 (A09T) N-MOSFET, SOT-23", p: "One low-side switch per motor; buy 6 (2 spare) plus SOT-23 adapter boards. 100 Ω gate and 10 kΩ pull-down from your resistor kit, 1N5819 flyback from your pack", q: 6, lo: 5, hi: 15, v: 1,
    shop: "iFuture", u: "https://ifuturetech.org/product/ao3400-a09t-n-channel-mosfet-smd-sot-23/", st: "In stock" },
  { s: "drone", phase: 4, img: "lipo", w: "online", n: "1S 3.7 V 1000 mAh 30C drone LiPo", p: "Must say 25C or 30C: a phone-style cell (like KP 503450) cuts out under 4 motors and the drone drops", q: 1, lo: 400, hi: 649, v: 0,
    shop: "Robu (Orange 30C)", u: "https://st.robu.in/?p=70120", st: "Restock 25–30 days" },
  { s: "drone", phase: 4, img: "q100", w: "online", o: 1, n: "Q100 brushed quadcopter frame (100 mm, 8520 mounts, 65 mm props)", p: "Optional until the drone phase starts. Has a front camera mount; boards go on a 4 × 4 cm perfboard deck on top, flow sensor underneath, battery strapped below", q: 1, lo: 877, hi: 877, v: 1,
    shop: "The Engineer Store", u: "https://www.theengineerstore.in/products/q100-brushed-quad-copter-frame", st: "Low stock",
    alt: "Techtonics (₹340, check stock)", au: "https://techtonics.in/product/q100-brushed-quadcopter-frame/" },
  { s: "drone", phase: 4, img: "pad.svg", w: "local", n: "Landing pad (make it yourself)", p: "Foam board about 25 cm square with a 1–2 cm raised rim, and a printed black-and-white checker pattern so the flow sensor can see movement", q: 1, lo: 100, hi: 200, v: 0,
    shop: "Local stationery", u: "https://www.amazon.in/s?k=foam+board+A3" },
  { s: "drone", phase: 4, img: "litewing", w: "online", o: 1, n: "LiteWing drone + positioning module combo", p: "Ready-made alternative: flies out of the box but too small to carry the camera", q: 1, lo: 5230, hi: 5230, v: 1,
    shop: "Quartz Components", u: "https://quartzcomponents.com/products/litewing-indoor-positioning-drone-combo-esp32-dev-board-optical-flow-tof-module", st: "In stock" },

  // ---- IV. Already bought, not on the plan ----
  { s: "extra", phase: 3, img: "tft", n: "1.8\" TFT LCD module", p: "Small colour screen for a node", q: 1, lo: 309, hi: 309, v: 1, paid: 309, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=1.8+inch+TFT" },
  { s: "extra", phase: 3, img: "tp4056", n: "18650 cell 2600 mAh + 1S BMS + holder + TP4056 USB-C charger", p: "Battery door node power", q: 1, lo: 250, hi: 250, v: 1, paid: 250, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=18650" },
  { s: "extra", phase: 1, img: "mb102", n: "MB102 830-point breadboards", p: "Breadboard tests before the PCB", q: 2, lo: 69, hi: 69, v: 1, paid: 138, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=MB102" },
  { s: "extra", phase: 1, img: "jumpers", n: "Jumper wires: 2× M-F 40 pcs, 1× M-M 20 pcs", p: "Breadboard wiring", q: 1, lo: 129, hi: 129, v: 1, paid: 129, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=jumper+wires" },
  { s: "extra", dmg: 1, phase: 1, img: "lvl4", n: "Logic level converters (4-ch + 7Semi BSS138)", p: "Fine for I2C and UART; not for LED strip data", q: 1, lo: 56, hi: 56, v: 1, paid: 56, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=logic+level+converter" },
  { s: "extra", phase: 1, img: "bc558", n: "BC558 transistors, pack of 5", p: "Buzzer and LED drivers", q: 1, lo: 12, hi: 12, v: 1, paid: 12, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=BC558" },

  // ---- Rebuys: damaged on the bench, 9 Dec 2026 (kept at the end so saved ticks don't shift) ----
  { s: "dock", phase: 1, img: "c3", urg: 1, w: "local", rb: 1, n: "ESP32-C3 SuperMini (replacement)", p: "Damaged, rebuy. Buy this one first: it runs the door node", q: 1, lo: 259, hi: 259, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/esp32-c3-super-mini-development-board-unsoldered" },
  { s: "hub", phase: 1, img: "lvl4", urg: 1, w: "local", rb: 1, n: "4-channel I2C/SPI logic level converter (replacement)", p: "Damaged, rebuy. 3.3 V to 5 V for I2C and UART on the breadboard", q: 1, lo: 28, hi: 45, v: 0,
    shop: "Robocraze", u: "https://robocraze.com/search?q=logic+level+converter" },
  { s: "hub", phase: 1, imgs: 1, img: "bss138", urg: 1, w: "local", rb: 1, n: "7Semi BSS138 logic level converter (replacement)", p: "Damaged, rebuy. Fine for I2C and UART; not for LED strip data", q: 1, lo: 28, hi: 45, v: 0,
    shop: "Robocraze", u: "https://robocraze.com/search?q=7Semi+BSS138" },

  // ---- IV. Upgrades: sensors and wiring, added 10 Dec 2026 (appended so saved ticks don't shift) ----
  { s: "wire", phase: 3, img: "ld2410c", w: "online", n: "HLK-LD2410C mmWave radar (for Desk Sentinel)", p: "Replaces the HC-SR04. The HC-SR04 only measures distance to whatever is in front of it, so a chair back or a still body fools it; the radar sees a person sitting still (breathing) up to 5 m. Same model as your door radar, so one driver for both. UART, 5 V power, 3.3 V logic: wires straight to the ESP32", q: 1, lo: 439, hi: 589, v: 0,
    shop: "Robu", u: "https://robu.in/product/hlk-ld2410-24ghz-human-presence-body-induction-distance-detection-radar-sensor-module-support-gpio-and-uart-ports/", st: "₹439 listed; you paid ₹589 for the -P",
    alt: "Probots, ₹495 (out of stock)", au: "https://probots.co.in/hlk-ld2410c-24ghz-mmwave-human-presence-sensor-bluetooth.html" },
  { s: "wire", phase: 3, img: "vl53l1x", w: "online", o: 1, n: "VL53L1X time-of-flight laser distance sensor (4 m)", p: "Only if you still want an exact distance in cm (e.g. a \"too close to the screen\" warning). Narrow beam, mm accuracy, 3.3 V I2C so it shares the bus with the TFT/LCD; no 5 V echo pin to level-shift like the HC-SR04. Pairs with the radar: radar says someone is there, ToF says how far", q: 1, lo: 499, hi: 499, v: 1,
    shop: "Probots", u: "https://probots.co.in/tof-vl53l1x-laser-time-of-flight-range-finder-distance-sensor-module.html", st: "In stock",
    alt: "Robokits, ₹402", au: "https://robokits.co.in/sensors/lidar-laser-rangefinders/vl53l1x-laser-time-of-flight-tof-4-meters-ranging-sensor-module-i2c-interface" },
  { s: "wire", phase: 3, img: "us100", w: "online", o: 1, n: "US-100 ultrasonic sensor (3.3 V, temperature-compensated)", p: "Cheapest drop-in if you want to keep ultrasonic: same size as the HC-SR04, but runs on 3.3 V, has temperature compensation and a UART mode (no timing the echo pulse). Still can't see a person sitting still", q: 1, lo: 192, hi: 192, v: 1,
    shop: "ElectroPi", u: "https://www.electropi.in/us-100-ultrasonic-sensor-distance-measuring-module-with-temperature-compensation", st: "179 in stock (₹163 + GST)" },
  { s: "wire", phase: 3, img: "ld2450", w: "online", o: 1, n: "HLK-LD2450 24 GHz tracking radar", p: "Later: gives X/Y position and speed of up to 3 people, so the hub knows where in the room someone is (could tell the drone which way to turn). UART at 256000 baud; 1.25 mm connector, so check a cable is included", q: 1, lo: 999, hi: 999, v: 1,
    shop: "Probots", u: "https://probots.co.in/hlk-ld2450-24ghz-mmwave-tracking-radar-sensor.html", st: "In stock" },
  { s: "wire", phase: 3, img: "jstxh", w: "local", n: "JST-XH 2.54 mm 4-pin pre-crimped lead + header", p: "Latched, polarised, can't be plugged in backwards and won't fall out like Dupont. 2.54 mm pitch fits perfboard, so use them on the Mark 2 desk unit and the door node: solder the header on the board, plug the sensor lead in. (The node PCB keeps its JST-PH and Qwiic ports from the Hub list.) Buy one per sensor plus spares", q: 6, lo: 35, hi: 35, v: 1,
    shop: "Probots", u: "https://probots.co.in/4-pin-jst-xh-polarised-connector-254mm-wire-harness.html", st: "In stock",
    alt: "Robu, 4-pin XH with 30 cm cable, pack of 5", au: "https://robu.in/?p=530820" },
  { s: "wire", phase: 1, img: "ujumper", w: "local", n: "Pre-cut U-shape breadboard jumper kit, 140 pcs", p: "Flat, cut-to-length solid 22 AWG wires that lie on the breadboard: no loops of Dupont jumpers, easy to follow and photograph. Keep the Dupont leads only for off-board parts", q: 1, lo: 113, hi: 113, v: 1,
    shop: "The Engineer Store", u: "https://www.theengineerstore.in/products/solderless-breadboard-jumper-wire-connectors-140pcs", st: "Sale price, check stock",
    alt: "Robocraze 350 pcs, ₹244", au: "https://robocraze.com/products/350pcs-breadboard-assorted-copper-jumper-wire-kit" },
  { s: "wire", phase: 3, img: "wago", w: "local", n: "WAGO 221-412 lever connectors (2-way)", p: "For the 12 V and 5 V power runs on the wall: lift the lever, push the wire in, close. Safer than twisted wire and tape, and reusable. 221-413 (3-way) is out of stock at Zbotic", q: 4, lo: 44, hi: 44, v: 1,
    shop: "Zbotic", u: "https://zbotic.in/product/wago-221-412-connection-terminal/", st: "In stock" },
  { s: "wire", phase: 3, img: "kf301", w: "local", n: "KF301 2-pin 5.08 mm screw terminals, pack of 5", p: "Solder onto perfboards where power comes in (12 V from the adapter, 5 V to the LED strip) so the thick wires screw down instead of hanging off header pins", q: 1, lo: 30, hi: 60, v: 0,
    shop: "Robu", u: "https://robu.in/?p=501266" },
  { s: "wire", phase: 3, img: "silicone", w: "local", o: 1, n: "22 AWG silicone wire, several colours", p: "Soft, doesn't melt under the iron and bends without fatigue: nicer than PVC for the drone and for wiring inside cases. Red/black for power, one colour per signal", q: 1, lo: 300, hi: 600, v: 0,
    shop: "Robu", u: "https://robu.in/product-category/wires-and-cables/silicone-wires/",
    alt: "Zbotic, ₹578 per 2 m (out of stock)", au: "https://zbotic.in/product/22awg-high-temperature-flexible-silicone-wire-black/" },
  { s: "wire", phase: 3, img: "sleeve", w: "local", o: 1, n: "Braided sleeving 6 mm (5 m) + adhesive cable-tie mounts", p: "Finishing touch for the wall: one neat sleeve from the 12 V adapter to the hub, and stick-on mounts to hold runs along the desk and door frame", q: 1, lo: 250, hi: 450, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=braided+cable+sleeve+6mm+5m" },
  { s: "wire", phase: 3, img: "https://probots.co.in/pub/media/catalog/product/cache/891768098d9d90472b8b3c7afc6da23f/p/r/promax_crimping_tool_kit_7_x_replaceable_dies_kit-1.jpg", w: "online", o: 1, n: "Ratcheting crimper (SN-28B type) + JST-XH / Dupont housing kit", p: "Only if you want to make your own leads at exact lengths instead of buying pre-crimped ones. Worth it once you are building several nodes", q: 1, lo: 1000, hi: 1800, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=SN-28B+crimping+tool+JST+XH+dupont+kit" },

  // ---- LoRa long-range pair, added 10 Dec 2026 (appended so saved ticks don't shift) ----
  { s: "hub", phase: 5, img: "e22", w: "online", n: "EBYTE E22-900T22D LoRa module (SX1262, 22 dBm, UART)", p: "A pair for a kilometre-range link (about 5 km in open line of sight, roughly 1–2 km through buildings): one on the hub, one on a far node such as a gate, terrace or garage sensor, or a pocket alarm pager. Talks plain UART to any ESP32, with no LoRa driver to write. India's licence-free band is 865–867 MHz: set the channel to 15–16 (865.125–866.125 MHz) in Ebyte's config tool. 22 dBm is well under the legal limit", q: 2, lo: 998, hi: 1368, v: 1,
    shop: "Robu", u: "https://robu.in/product/lora-868mhz-wireless-module-uart/", st: "₹1,159 listed",
    alt: "ElectroPi, ₹846 + GST (2 in stock)", au: "https://www.electropi.in/ebyte-e22-900t22d-v2-sx1262-lora-868mhz-wireless-module-uart-22dbm-5km-long-range-fec-sma-k-antenna-rf-wireless-transmitter" },
  { s: "hub", phase: 5, img: "https://cdn.zbotic.in/wp-content/uploads/2023/01/Lora-Antenna-868mhz.jpg", w: "online", n: "868 MHz SMA antenna for the LoRa modules", p: "Never power a LoRa module without its antenna: it can burn the RF stage. Check whether your seller includes one; if not, a 5 dBi stick for the far node, and for the hub the suction-cup one on its 3 m cable so the antenna sits high on a window instead of behind the wall panel", q: 2, lo: 150, hi: 399, v: 0,
    shop: "Amazon.in (868 MHz SMA stick)", u: "https://www.amazon.in/s?k=868MHz+LoRa+antenna+SMA+male+5dBi",
    alt: "5 dBi suction-cup antenna, 3 m cable, ₹399", au: "https://hubtronics.in/5dbi-868mhz-lora-suction-cup-antenna" },
  { s: "hub", phase: 5, img: "heltec", w: "online", o: 1, n: "Heltec WiFi LoRa 32 V3 (ESP32-S3 + SX1262 + OLED), 863–928 MHz", p: "All-in-one alternative for the far end: ESP32, LoRa radio, screen and battery charger on one board, so a pocket pager is just this plus a LiPo. Also runs Meshtastic (set the region to IN). Buy the 863–928 MHz version, not 433 MHz; the LoRa antenna is on a U.FL socket", q: 1, lo: 2299, hi: 2955, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/v3-version-863mhz-928mhz-sx1262-esp32-wifi-bluetooth-lora-with-0-96-oled-display", st: "In stock" }
];

// Swaps already made to get here: [what, was, now, saving, why]
window.ECONOMIES = [
  ["Your Samsung tab as the wall screen, with an ESP32-S3 SuperMini gateway, instead of the 7\" CrowPanel", 4619, 1025, "Gateway plus a wall mount. The tab shows the dashboard in a kiosk browser; the units and alarm keep working if Wi-Fi drops."],
  ["Custom brushed ESP32 camera drone (V1) instead of the DIY 3.5\" brushless build", 41500, 6900, "Same job, camera on board, about 70 g on 65 mm props. Shorter flights (3–4 min) and you tune the firmware yourself."],
  ["Fly from the phone app instead of buying a FlySky FS-i6X", 8999, 0, "ESP-Drone flies from its Wi-Fi phone app; the hub sends launch over the same link."],
  ["LED strip as the welcome light too, no WiZ bulb", 850, 0, "The hub drives the strip directly, even with Wi-Fi down."],
  ["No BLE key fob", 300, 0, "Keypad PIN and Telegram /disarm already cover a dead phone."]
];
