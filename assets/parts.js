// Parts still to buy. Edit this file to change the list; the page rebuilds itself from it.
// lo/hi: price per unit in INR incl. GST (same number = one checked price).
// v: 1 = price read from the shop page on CHECKED date, 0 = estimate.
// o: 1 = optional, left out of totals.
window.CHECKED = "5 Dec 2026";

window.SCHEDULES = [
  { k: "hub", no: "I", h: "The Hub",
    w: "The wall base station and the node carrier PCB that every unit is built on. Covers the Week 0 prototype order and the first board run." },
  { k: "dock", no: "II", h: "The Door Dock",
    w: "Phase 1 door hub (reed switch, radar, iPhone check, Telegram alert) and phase 2 lights. Runs on a spare ESP32 you already own until the node PCB arrives." },
  { k: "drone", no: "III", h: "The Drone Guard",
    w: "Phase 3 pop-up drone and its passive funnel pad, in the cheaper build: all-in-one flight board, MTF-02P flow sensor, phone control instead of a radio." }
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
  { s: "hub", n: "ESP32-S3-DevKitC-1 (N16R8)", p: "Breadboard twin of the node carrier PCB, same chip", q: 1, lo: 900, hi: 1300, v: 0,
    shop: "Robo Bazar", u: "https://robobazar.in/product/esp32-s3-devkit-n16r8-development-board/" },
  { s: "hub", n: "ESP32-C3 SuperMini", p: "Radio buddy beside the Uno, plus one spare sensor node", q: 2, lo: 259, hi: 259, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/esp32-c3-super-mini-development-board-unsoldered", st: "In stock" },
  { s: "hub", n: "12 V 2 A adapter + DC barrel jacks", p: "One supply for the wall station; also runs the LiPo charger", q: 1, lo: 250, hi: 400, v: 0,
    shop: "Robu", u: "https://robu.in/?s=12V+2A+adapter" },
  { s: "hub", n: "MP1584 buck converter modules", p: "12 V down to 5 V or 3.3 V, one per device", q: 4, lo: 50, hi: 90, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MP1584" },
  { s: "hub", n: "WS2812B LEDs, pack of 10", p: "Status lights on one data pin; fixes Unit B's RGB trouble", q: 1, lo: 150, hi: 300, v: 0,
    shop: "Robu", u: "https://robu.in/?s=WS2812B" },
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
  { s: "dock", n: "HLK-LD2410C mmWave radar", p: "Confirms someone actually walked in", q: 1, lo: 495, hi: 495, v: 1,
    shop: "Probots", u: "https://probots.co.in/hlk-ld2410c-24ghz-mmwave-human-presence-sensor-bluetooth.html", st: "Out of stock",
    alt: "DNA Technology", au: "https://www.dnatechindia.com/hi-link-hlk-ld2410c-radar-sensor-module.html" },
  { s: "dock", n: "MC-38 magnetic reed switch", p: "Door open or closed", q: 1, lo: 80, hi: 150, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MC-38" },
  { s: "dock", n: "Oakter Mini UPS, 12 V", p: "Router and hub stay up through a power cut", q: 1, lo: 1299, hi: 1299, v: 1,
    shop: "Oakter", u: "https://oakter.com/mini-ups", st: "From ₹1,299" },
  { s: "dock", n: "Protection kit: 470 µF, 100 µF, polyfuse, Schottky, SMBJ15A", p: "Stops Wi-Fi brownout resets", q: 1, lo: 100, hi: 200, v: 0,
    shop: "Robu", u: "https://robu.in/?s=SMBJ15A" },
  { s: "dock", n: "2-core cable, JST-PH leads, ABS enclosure", p: "Door wiring and a box for the hub", q: 1, lo: 200, hi: 400, v: 0,
    shop: "Robu", u: "https://robu.in/?s=abs+enclosure" },
  { s: "dock", n: "SK6812 / WS2812B 5 V strip, 60 LED/m, 2 m", p: "Welcome light and alarm light in one, driven by the hub", q: 1, lo: 400, hi: 900, v: 0,
    shop: "Robu", u: "https://robu.in/?s=WS2812B+strip" },
  { s: "dock", n: "5 V 5 A power supply", p: "Strip power, kept off the ESP32 rail", q: 1, lo: 400, hi: 700, v: 0,
    shop: "Robu", u: "https://robu.in/?s=5V+5A+smps" },
  { s: "dock", n: "74AHCT125 + 330 Ω + 1000 µF", p: "Clean 5 V data signal for the strip", q: 1, lo: 60, hi: 100, v: 0,
    shop: "Robu", u: "https://robu.in/?s=74AHCT125" },
  { s: "dock", n: "Aluminium LED channel + diffuser", p: "Even light, and better photos for the drone", q: 1, lo: 200, hi: 400, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=aluminium+led+channel+diffuser" },
  { s: "dock", o: 1, n: "SIM A7670C 4G LTE board + antenna", p: "Alerts still go out when broadband is down", q: 1, lo: 1899, hi: 1899, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/sim-a7670c-4g-lte-development-board-with-4g-antenna", st: "Sold out",
    alt: "Hubtronics (A7670C)", au: "https://hubtronics.in/wireless-modules/a7670c-lass" },

  // ---- III. Drone Guard ----
  { s: "drone", n: "Foxeer Foxwhoop 35 ducted frame", p: "3.5\" guarded frame; 20×20 and 25.5×25.5 mounts fit the AIO board", q: 1, lo: 4200, hi: 4200, v: 1,
    shop: "Robu", u: "https://st.robu.in/product/foxeer-foxwhoop-35-whoop-frame", st: "In stock" },
  { s: "drone", n: "EMAX ECO 1404 3700 KV motor", p: "4S brushless, one per arm", q: 4, lo: 1599, hi: 1599, v: 1,
    shop: "Kitsguru", u: "https://kitsguru.com/products/emax-eco-micro-1404-2-4s-3700kv-6000kv-cw-brushless-motor-for-fpv-racing-rc-drone", st: "In stock" },
  { s: "drone", n: "HQProp DT90 3.5\" ducted props, 2 sets", p: "Matches the 3.5\" ducts, plus spares", q: 1, lo: 300, hi: 500, v: 0,
    shop: "Zbotic", u: "https://zbotic.in/product/hqprop-duct-t90mmx3-for-cinewhoop-grey-2cw2ccw-poly-carbonate-propeller/" },
  { s: "drone", n: "SpeedyBee F405 40A AIO flight controller", p: "STM32F405 flight controller + 4 ESCs on one board; ArduPilot 4.6+ target SpeedyBeeF405AIO", q: 1, lo: 6360, hi: 6360, v: 1,
    shop: "Robu", u: "https://robu.in/?p=2309519", st: "Out of stock",
    alt: "ElectroPi, ₹6,233 + GST", au: "https://www.electropi.in/speedybee-f405-40a-blue-jay-255255-aio-flight-controller" },
  { s: "drone", n: "MicoAir MTF-02P optical flow + range", p: "Holds the hover over the pad; 2 m range is plenty for 1.5 m", q: 1, lo: 3246, hi: 3246, v: 1,
    shop: "Fruugo India", u: "https://www.fruugoindia.com/micoair-optical-flow-range-sensor-mtf-02p-compatible-with-ardupilot/p-463551541", st: "In stock · ₹2,749 + ₹497 shipping" },
  { s: "drone", n: "Seeed XIAO ESP32S3 Sense", p: "Camera, Wi-Fi brain, power switch and the phone link", q: 1, lo: 1599, hi: 1599, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/seeed-studio-xiao-esp32s3-sense", st: "Sold out",
    alt: "Hubtronics", au: "https://hubtronics.in/communication-modules/wireless-modules/seeed-studio-xiao-esp32s3-sense" },
  { s: "drone", n: "P-MOSFET load switch + driver parts", p: "Cuts flight board and motor power while idle", q: 1, lo: 200, hi: 500, v: 0,
    shop: "Robu", u: "https://robu.in/?s=p+channel+mosfet" },
  { s: "drone", n: "MP1584 buck + divider resistors", p: "3.3 V for the XIAO, battery voltage sense", q: 1, lo: 100, hi: 200, v: 0,
    shop: "Robu", u: "https://robu.in/?s=MP1584" },
  { s: "drone", n: "Tattu R-Line 4S 650 mAh, XT30", p: "One flight pack to start; add a second later", q: 1, lo: 1591, hi: 1591, v: 1,
    shop: "Indian Robo Store", u: "https://indianrobostore.com/product/tattu-r-line-v10-650mah-95c-4s1p-lipo-battery-with-xt30-plug-for-fpv-racing-drones", st: "Pre-order" },
  { s: "drone", n: "iMax B6 balance charger", p: "Has storage mode; runs off the hub's 12 V adapter", q: 1, lo: 1945, hi: 1945, v: 1,
    shop: "Robocraze", u: "https://robocraze.com/products/imax-b6-digital-lipo-battery-charger", st: "5 left · adapter not included" },
  { s: "drone", n: "Funnel dock pad materials", p: "Plywood or cardboard funnel, contrast mark, textured mat", q: 1, lo: 300, hi: 800, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=anti+slip+mat" },
  { s: "drone", n: "LiPo fire bag + safety glasses", p: "For charging and every test flight", q: 1, lo: 400, hi: 700, v: 0,
    shop: "Amazon.in", u: "https://www.amazon.in/s?k=lipo+safe+bag" },
  { s: "drone", o: 1, n: "Second Tattu 4S 650 mAh pack", p: "Once flights work; lets one charge while one stands by", q: 1, lo: 1591, hi: 1591, v: 1,
    shop: "Indian Robo Store", u: "https://indianrobostore.com/product/tattu-r-line-v10-650mah-95c-4s1p-lipo-battery-with-xt30-plug-for-fpv-racing-drones", st: "Pre-order" }
];

// Swaps already made to get here: [what, was, now, saving, why]
window.ECONOMIES = [
  ["Your Samsung tab as the wall screen, with an ESP32-S3 SuperMini gateway, instead of the 7\" CrowPanel", 4619, 1025, "Gateway plus a wall mount. The tab shows the dashboard in a kiosk browser; the units and alarm keep working if Wi-Fi drops."],
  ["Fly from the phone (QGroundControl over the XIAO's Wi-Fi) instead of a FlySky FS-i6X", 8999, 0, "Borrow a radio from the college club for the very first hovers if you can."],
  ["MTF-02P optical flow instead of MTF-01P", 10999, 3246, "Shorter range (2 m), still well above a 1.5 m hover. Ships from abroad, so order early."],
  ["F405 40A all-in-one board instead of the F405 Mini two-board stack", 10499, 6360, "Same flight chip, ArduPilot supported from 4.6."],
  ["Foxeer Foxwhoop 35 frame instead of Axisflying C30", 7640, 4200, "In stock at Robu; takes the AIO board's 25.5 mm mount."],
  ["One LiPo pack to start instead of two", 3182, 1591, "Standby lasts 5–8 days per charge; buy the second later."],
  ["iMax B6 charger on the hub's 12 V adapter", 2500, 1945, "No separate charger power supply needed."],
  ["LED strip as the welcome light too, no WiZ bulb", 850, 0, "The hub drives the strip directly, even with Wi-Fi down."],
  ["No BLE key fob", 300, 0, "Keypad PIN and Telegram /disarm already cover a dead phone."]
];
