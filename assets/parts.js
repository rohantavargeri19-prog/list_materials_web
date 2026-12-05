// Parts still to buy. Edit this file to change the list; the page rebuilds itself from it.
// lo/hi: price per unit in INR incl. GST (same number = one checked price).
// v: 1 = price read from the shop page on CHECKED date, 0 = estimate.
// o: 1 = optional, left out of totals.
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
    w: "Phase 3: a LiteWing ESP32-S3 drone that pops up from its pad, plus a XIAO camera on the wall that takes the intruder's photo. Flown from the phone app; launched by the hub over Wi-Fi." },
  { k: "extra", no: "IV", h: "Already Bought, Off the Plan",
    w: "Bench stock from the same two orders, for breadboard tests and the battery door node. Paid, so counted in the money spent." }
];

window.PARTS = [
  // ---- I. Hub ----
  { s: "hub", n: "ESP32-S3 SuperMini", p: "Wall gateway: hears the units over ESP-NOW and serves the dashboard the Samsung tab shows", q: 1, lo: 450, hi: 700, v: 0,
    shop: "Robu", u: "https://robu.in/?s=ESP32-S3+super+mini" },
  { s: "hub", n: "Tablet wall mount + long USB-C cable", p: "Holds your Samsung tab on the wall, always on charge (set Protect battery to 85%)", q: 1, lo: 300, hi: 600, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=tablet+wall+mount" },
  { s: "hub", o: 1, n: "Elecrow CrowPanel 7.0\" ESP32-S3 HMI display", p: "Not needed now: the Samsung tab is the screen. Only if you want a dedicated panel later", q: 1, lo: 4619, hi: 4619, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/elecrow-7-0-esp32-hmi-display-arduino-lvgl-micropython-platformio-compatible", st: "In stock",
    alt: "4.3\" version, ₹2,739 (sold out)", au: "https://robocraze.com/products/crowpanel-4-3-inch-esp32-hmi-display-with-rgb-tft-touch-screen" },
  { s: "hub", n: "ESP32-S3 DevKit (WROOM-1 N16R8)", p: "Breadboard twin of the node carrier PCB, same chip", q: 1, lo: 849, hi: 849, v: 1, paid: 849, on: "Order 1 (6 items)",
    shop: "Robo Bazar", u: "https://robobazar.in/product/esp32-s3-devkit-n16r8-development-board/" },
  { s: "hub", n: "ESP32-C3 SuperMini", p: "Radio buddy beside the Uno", q: 1, lo: 259, hi: 259, v: 1, paid: 259, on: "Order 2 (18 items)",
    shop: "Robocraze", u: "https://robocraze.com/products/esp32-c3-super-mini-development-board-unsoldered" },
  { s: "hub", n: "ESP32-C3 SuperMini (second)", p: "Spare sensor node; the plan had two", q: 1, lo: 259, hi: 259, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/esp32-c3-super-mini-development-board-unsoldered", st: "In stock" },
  { s: "hub", n: "12 V 2 A adapter + DC barrel jack", p: "One supply for the wall station; also runs the LiPo charger", q: 1, lo: 421, hi: 421, v: 1, paid: 421, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=12V+2A+adapter" },
  { s: "hub", n: "LM2596 buck converter with voltmeter", p: "12 V down to 5 V for the bench and the first node", q: 1, lo: 129, hi: 129, v: 1, paid: 129, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=LM2596" },
  { s: "hub", n: "MP1584 buck converter modules", p: "Small 12 V to 5 V / 3.3 V bucks for the other devices", q: 3, lo: 50, hi: 90, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MP1584" },
  { s: "hub", n: "WS2812 24-LED ring", p: "Status lights on one data pin; fixes Unit B's RGB trouble", q: 1, lo: 139, hi: 139, v: 1, paid: 139, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=WS2812+ring" },
  { s: "hub", n: "Qwiic JST-SH cables + JST-PH 2.0 kit", p: "Plug-in wiring between boards and sensors", q: 1, lo: 500, hi: 900, v: 0,
    shop: "Robu", u: "https://robu.in/?s=JST+SH+4+pin" },
  { s: "hub", n: "Node carrier PCB rev A, 5 assembled", p: "JLCPCB order, including shipping and customs", q: 1, lo: 3000, hi: 6000, v: 0,
    shop: "JLCPCB", u: "https://jlcpcb.com/" },
  { s: "hub", n: "Flux, solder wick, USB power meter", p: "Bench basics for bring-up", q: 1, lo: 400, hi: 700, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=solder+flux+wick+usb+power+meter" },
  { s: "hub", o: 1, n: "MAX3485 RS-485 module", p: "Later: wired bus and Modbus practice (phase 5)", q: 2, lo: 80, hi: 150, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MAX3485" },
  { s: "hub", o: 1, n: "Raspberry Pi 4 (2 GB)", p: "Later: Home Assistant so the PC can sleep (phase 4)", q: 1, lo: 4000, hi: 6000, v: 0,
    shop: "Robu", u: "https://robu.in/?s=raspberry+pi+4" },

  // ---- II. Door Dock ----
  { s: "dock", n: "HLK-LD2410C-P mmWave radar", p: "Confirms someone actually walked in", q: 1, lo: 589, hi: 589, v: 1, paid: 589, on: "Order 1 (6 items)",
    shop: "Robu", u: "https://robu.in/?s=LD2410C" },
  { s: "dock", n: "MC-38 magnetic reed switch", p: "Door open or closed", q: 1, lo: 57, hi: 57, v: 1, paid: 57, on: "Order 2 (18 items)",
    shop: "Robocraze", u: "https://robocraze.com/search?q=MC-38" },
  { s: "dock", n: "Oakter Mini UPS, 12 V", p: "Router and hub stay up through a power cut", q: 1, lo: 1299, hi: 1299, v: 1,
    shop: "Oakter", u: "https://oakter.com/mini-ups", st: "From ₹1,299" },
  { s: "dock", n: "100 µF caps, 1N5819 Schottky diodes, ceramic cap box", p: "Part of the brownout protection kit", q: 1, lo: 80, hi: 80, v: 1, paid: 80, on: "Order 2 (18 items)",
    shop: "Robocraze", u: "https://robocraze.com/search?q=1N5819" },
  { s: "dock", n: "470 µF cap, polyfuse, SMBJ15A TVS", p: "The rest of the protection kit, for the 12 V input", q: 1, lo: 60, hi: 120, v: 0,
    shop: "Robu", u: "https://robu.in/?s=SMBJ15A" },
  { s: "dock", n: "2-core cable, JST-PH leads, ABS enclosure", p: "Door wiring and a box for the hub", q: 1, lo: 200, hi: 400, v: 0,
    shop: "Robu", u: "https://robu.in/?s=abs+enclosure" },
  { s: "dock", n: "SK6812 / WS2812B 5 V strip, 60 LED/m, 2 m", p: "Welcome light and alarm light in one, driven by the hub", q: 1, lo: 400, hi: 900, v: 0,
    shop: "Robu", u: "https://robu.in/?s=WS2812B+strip" },
  { s: "dock", n: "5 V 5 A power supply", p: "Strip power, kept off the ESP32 rail", q: 1, lo: 400, hi: 700, v: 0,
    shop: "Robu", u: "https://robu.in/?s=5V+5A+smps" },
  { s: "dock", n: "74AHCT125 + 330 Ω + 1000 µF", p: "Clean 5 V data for the strip. The BSS138 boards you bought are too slow for LED data", q: 1, lo: 60, hi: 100, v: 0,
    shop: "Robu", u: "https://robu.in/?s=74AHCT125" },
  { s: "dock", n: "Aluminium LED channel + diffuser", p: "Even light, and better photos for the drone", q: 1, lo: 200, hi: 400, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=aluminium+led+channel+diffuser" },
  { s: "dock", o: 1, n: "SIM A7670C 4G LTE board + antenna", p: "Alerts still go out when broadband is down", q: 1, lo: 1899, hi: 1899, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/sim-a7670c-4g-lte-development-board-with-4g-antenna", st: "Sold out",
    alt: "Hubtronics (A7670C)", au: "https://hubtronics.in/wireless-modules/a7670c-lass" },

  // ---- III. Drone Guard ----
  { s: "drone", n: "LiteWing drone + positioning module combo", p: "ESP32-S3 brain, open firmware, optical flow + ToF height hold; battery included", q: 1, lo: 5230, hi: 5230, v: 1,
    shop: "Quartz Components", u: "https://quartzcomponents.com/products/litewing-indoor-positioning-drone-combo-esp32-dev-board-optical-flow-tof-module", st: "In stock",
    alt: "Drone only at Robocraze, ₹3,879", au: "https://robocraze.com/products/litewing-esp32-s3-programmable-drone-development-board-with-battery" },
  { s: "drone", n: "Seeed XIAO ESP32S3 Sense (wall camera)", p: "Fixed camera facing the door; shoots the moment it opens and sends the photo", q: 1, lo: 1599, hi: 1599, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/seeed-studio-xiao-esp32s3-sense", st: "Sold out",
    alt: "Hubtronics", au: "https://hubtronics.in/communication-modules/wireless-modules/seeed-studio-xiao-esp32s3-sense" },
  { s: "drone", n: "Spare 1S LiPo packs for LiteWing", p: "Flights are 1–2 min, so keep one charged on standby", q: 2, lo: 150, hi: 300, v: 0,
    shop: "Robu", u: "https://robu.in/?s=1s+lipo+battery" },
  { s: "drone", n: "Spare LiteWing propellers", p: "Indoor bumps break props", q: 1, lo: 100, hi: 250, v: 0,
    shop: "Robu", u: "https://robu.in/?s=coreless+drone+propeller" },
  { s: "drone", n: "Camera mount + USB-C lead from the 12 V bus", p: "Wall bracket for the XIAO above the door, powered off an MP1584 buck", q: 1, lo: 150, hi: 300, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=mini+camera+wall+mount" },
  { s: "drone", n: "Funnel pad for the LiteWing", p: "Small printed or card funnel with a contrast mark for the flow sensor", q: 1, lo: 100, hi: 300, v: 0,
    shop: "Local", u: "https://www.amazon.in/s?k=anti+slip+mat" },
  // ---- IV. Already bought, not on the plan ----
  { s: "extra", n: "1.8\" TFT LCD module", p: "Small colour screen for a node", q: 1, lo: 309, hi: 309, v: 1, paid: 309, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=1.8+inch+TFT" },
  { s: "extra", n: "18650 cell 2600 mAh + 1S BMS + holder + TP4056 USB-C charger", p: "Battery door node power", q: 1, lo: 250, hi: 250, v: 1, paid: 250, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=18650" },
  { s: "extra", n: "MB102 830-point breadboards", p: "Breadboard tests before the PCB", q: 2, lo: 69, hi: 69, v: 1, paid: 138, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=MB102" },
  { s: "extra", n: "Jumper wires: 2× M-F 40 pcs, 1× M-M 20 pcs", p: "Breadboard wiring", q: 1, lo: 129, hi: 129, v: 1, paid: 129, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=jumper+wires" },
  { s: "extra", n: "Logic level converters (4-ch + 7Semi BSS138)", p: "Fine for I2C and UART; not for LED strip data", q: 1, lo: 56, hi: 56, v: 1, paid: 56, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=logic+level+converter" },
  { s: "extra", n: "BC558 transistors, pack of 5", p: "Buzzer and LED drivers", q: 1, lo: 12, hi: 12, v: 1, paid: 12, on: "Order 2 (18 items)", shop: "Robocraze", u: "https://robocraze.com/search?q=BC558" }
];

// Swaps already made to get here: [what, was, now, saving, why]
window.ECONOMIES = [
  ["Your Samsung tab as the wall screen, with an ESP32-S3 SuperMini gateway, instead of the 7\" CrowPanel", 4619, 1025, "Gateway plus a wall mount. The tab shows the dashboard in a kiosk browser; the units and alarm keep working if Wi-Fi drops."],
  ["LiteWing drone + wall camera instead of the DIY 3.5\" camera drone", 41500, 7700, "The wall camera gets the face as they walk in; the 8 g drone is the pop-up and can't hurt anyone indoors."],
  ["Fly from the phone app instead of buying a FlySky FS-i6X", 8999, 0, "LiteWing flies from its Wi-Fi app; the hub sends launch over the same link."],
  ["LED strip as the welcome light too, no WiZ bulb", 850, 0, "The hub drives the strip directly, even with Wi-Fi down."],
  ["No BLE key fob", 300, 0, "Keypad PIN and Telegram /disarm already cover a dead phone."]
];
