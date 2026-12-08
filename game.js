(() => {
  const $ = id => document.getElementById(id);
  // CAR CLICKER SOUND SYSTEM
 async function playHorn() {
  try {
    window.audioContext = window.audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const audioContext = window.audioContext;

    if (audioContext.state === "suspended") await audioContext.resume();

    const oscillator1 = audioContext.createOscillator();
    const oscillator2 = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator1.type = "sawtooth";
    oscillator2.type = "sawtooth";

    oscillator1.frequency.value = 350;
    oscillator2.frequency.value = 440;

    gain.gain.setValueAtTime(0.2, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.7);

    oscillator1.connect(gain);
    oscillator2.connect(gain);
    gain.connect(audioContext.destination);

    oscillator1.start();
    oscillator2.start();

    oscillator1.stop(audioContext.currentTime + 0.7);
    oscillator2.stop(audioContext.currentTime + 0.7);
  } catch (error) {
    console.log("Horn unavailable", error);
  }
}




const cars = [
  // ORIGINAL CARS
  { name: "BMW M4", price: 0, boost: 1, garage: "Performance", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000" },
  { name: "Toyota Supra", price: 25000, boost: 1.5, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Toyota_Supra.jpg" },
  { name: "Nissan GT-R", price: 150000, boost: 2, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_Nissan_GT-R.jpg" },
  { name: "Lamborghini Huracán", price: 1000000, boost: 3, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Huracan.jpg" },
  { name: "Porsche 911 GT3 RS", price: 5000000, boost: 4, garage: "Performance", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Porsche_911_GT3_RS_%282022%29_1X7A7164.jpg/1280px-Porsche_911_GT3_RS_%282022%29_1X7A7164.jpg" },
  { name: "McLaren 720S", price: 25000000, boost: 5, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2018_Mclaren_720S.jpg" },
  { name: "Ferrari 488", price: 100000000, boost: 7, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrari_488_GT3.jpg" },
  { name: "Purple Audi R8 (CC)", price: 1000000000, boost: 10, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_R8_V10.jpg" },

  // SUPERCAR GARAGE
  { name: "Mercedes-AMG GT R", price: 1500000000, boost: 11, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-AMG_GT_R.jpg" },
  { name: "Lamborghini Aventador SVJ", price: 2500000000, boost: 12, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Aventador_SVJ.jpg" },
  { name: "Porsche 918 Spyder", price: 4000000000, boost: 14, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_918_Spyder.jpg" },
  { name: "Koenigsegg Jesko", price: 5000000000, boost: 15, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Koenigsegg_Jesko.jpg" },
  { name: "McLaren P1", price: 6000000000, boost: 16, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/McLaren_P1.jpg" },
  { name: "Bugatti Chiron", price: 1000000000, boost: 17, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Blue_Bugatti_Chiron.jpg" },

  // PERFORMANCE GARAGE
  { name: "BMW M3 Competition", price: 250000000, boost: 8, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_M3.jpg" },
  { name: "Mercedes-AMG A45", price: 180000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes_A45_AMG.jpg" },
  { name: "Volkswagen Golf R Mk7", price: 120000000, boost: 6, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Golf_R_mk7_side_view.jpg" },
  { name: "BMW M140i", price: 150000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_BMW_M140i.jpg" },
  { name: "Ford Focus RS Mk3", price: 175000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ford_Focus_RS.jpg" },
  { name: "Audi S3", price: 100000000, boost: 6, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_S3.jpg" },
  { name: "Toyota GR Yaris", price: 130000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_GR_Yaris.jpg" },
  { name: "Golf GTI Clubsport", price: 110000000, boost: 6, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/VW_Golf_VIII_GTI_Clubsport.jpg" },
  { name: "Nissan 370Z Nismo", price: 140000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_Nissan_370Z_Nismo.jpg" },

  // CLASSIC GARAGE
  { name: "Ford Focus ST225", price: 75000000, boost: 6, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ford_Focus_ST_Facelift.JPG" },
  { name: "Audi RS3 (1st Gen 8P)", price: 200000000, boost: 8, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_RS3_%288PA%29_2013-07-17_16.13.00.jpg" },
  { name: "Mitsubishi Evo 9", price: 250000000, boost: 8, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lancer_Evo_IX.jpg" },
  { name: "Nissan Skyline R34 GT-R", price: 500000000, boost: 10, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/1999_Nissan_Skyline_GT-R.jpg" },
  { name: "Mazda RX-7 FD", price: 180000000, boost: 7, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mazda-RX-7-FD.jpg" },
  { name: "Honda NSX", price: 350000000, boost: 9, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_NSX.jpg" },
  { name: "Ferrari F40", price: 2000000000, boost: 12, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrari_F40.jpg" },
  { name: "Honda Civic Type R FK8", price: 90000000, boost: 6, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_CIVIC_TYPE_R_%28FK8%29.jpg" },
  { name: "Subaru Impreza WRX STI", price: 120000000, boost: 7, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Subaru_WRX_STI.jpg" }
];




const bikes = [
  { name: "Yamaha R1", price: 100000, boost: 1.2, image: "https://commons.wikimedia.org/wiki/Special:FilePath/Yamaha_YZF-R1.jpg" },
  { name: "Kawasaki Ninja H2R", price: 250000, boost: 1.5, image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kawasaki_Ninja_H2R_right.JPG" },
  { name: "Ducati Panigale V4", price: 500000, boost: 2, image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ducati_Panigale_V4_2026.jpg" },
  { name: "BMW S1000RR", price: 750000, boost: 2.5, image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_S1000RR.jpg" },
  { name: "Suzuki Hayabusa", price: 1000000, boost: 3, image: "https://commons.wikimedia.org/wiki/Special:FilePath/Suzuki_Hayabusa_2025.jpg" },
  { name: "Harley-Davidson Fat Boy", price: 3000000, boost: 4, image: "https://commons.wikimedia.org/wiki/Special:FilePath/FLSTFB_Fat_Boy.jpg" },
  { name: "BMW M 1000 RR", price: 10000000, boost: 5, image: "https://commons.wikimedia.org/wiki/Special:FilePath/2024-06_BMW_M_Motorrad_S1000RR.jpg" },
  { name: "Ducati Panigale V4 R", price: 25000000, boost: 7, image: "https://commons.wikimedia.org/wiki/Special:FilePath/2026_Ducati_Panigale_V4R.jpg" }
];


const parts = [
  { name: "Sports Exhaust", description: "+1 point per click", price: 25, bonus: 1, growth: 1.5 },
  { name: "Racing Tyres", description: "+4 points per click", price: 120, bonus: 4, growth: 1.6 },
  { name: "Turbocharger", description: "+15 points per click", price: 650, bonus: 15, growth: 1.7 },
  { name: "ECU Remap", description: "+60 points per click", price: 3000, bonus: 60, growth: 1.8 },
  { name: "Twin Turbo", description: "+100 points per click", price: 5000, bonus: 100, growth: 1.8 },
  { name: "Nitro Boost", description: "+180 points per click", price: 8000, bonus: 180, growth: 1.9 },
  { name: "Racing Engine", description: "+350 points per click", price: 15000, bonus: 350, growth: 1.9 },
  { name: "Carbon Fibre Body", description: "+750 points per click", price: 30000, bonus: 750, growth: 2 },
  { name: "Track Suspension", description: "+1,500 points per click", price: 60000, bonus: 1500, growth: 2 },
  { name: "Launch Control", description: "+3,000 points per click", price: 120000, bonus: 3000, growth: 2 },
  { name: "Supercharger", description: "+7,500 points per click", price: 300000, bonus: 7500, growth: 2 },
  { name: "Racing Exhaust", description: "+15,000 points per click", price: 750000, bonus: 15000, growth: 2 },
  { name: "Drift Setup", description: "+35,000 points per click", price: 2000000, bonus: 35000, growth: 2 },
  { name: "Formula 1 Engine", description: "+100,000 points per click", price: 6000000, bonus: 100000, growth: 2 },
  { name: "Carbon Fibre Upgrade", description: "+250,000 points per click", price: 15000000, bonus: 250000, growth: 2 },
  { name: "Electric Turbo", description: "+600,000 points per click", price: 40000000, bonus: 600000, growth: 2 }
];


const businesses = [
  { name: "Small Mechanic Workshop", description: "+1 point per second", price: 100, bonus: 1, growth: 1.6 },
  { name: "Car Wash", description: "+5 points per second", price: 500, bonus: 5, growth: 1.7 },
  { name: "Used Car Dealership", description: "+20 points per second", price: 2500, bonus: 20, growth: 1.8 },
  { name: "Tyre Shop", description: "+50 points per second", price: 7500, bonus: 50, growth: 2 },
  { name: "Fuel Station", description: "+75 points per second", price: 10000, bonus: 75, growth: 1.8 },
  { name: "Supercar Rental", description: "+250 points per second", price: 50000, bonus: 250, growth: 1.9 },
  { name: "Racing Team", description: "+1,000 points per second", price: 250000, bonus: 1000, growth: 2 },
  { name: "Luxury Car Empire", description: "+5,000 points per second", price: 1000000, bonus: 5000, growth: 2 },
  { name: "Car Detailing Centre", description: "+250 points per second", price: 15000000, bonus: 250, growth: 2 },
  { name: "Supercar Showroom", description: "+1,000 points per second", price: 50000000, bonus: 1000, growth: 2 },
  { name: "Racing Circuit", description: "+5,000 points per second", price: 200000000, bonus: 5000, growth: 2 },
  { name: "Hypercar Factory", description: "+25,000 points per second", price: 1000000000, bonus: 25000, growth: 2 },
  { name: "F1 Racing Corporation", description: "+100,000 points per second", price: 5000000000, bonus: 100000, growth: 2 },
  { name: "Worldwide Car Empire", description: "+1,000,000 points per second", price: 25000000000, bonus: 1000000, growth: 2 }
];


  let points = 0;
  let clicks = 0;
  let perClick = 1;
  let income = 0;
  let rebirths = 0;
  let selectedCar = 0;
  let unlockedCars = [0];
  let selectedBike = 0;
let unlockedBikes = [0];
  let partLevels = Array(parts.length).fill(0);
  let businessLevels = Array(businesses.length).fill(0);

  const saveKey = "carClickerSave";

 function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (!saved) return;

    points = Number(saved.points) || 0;
    clicks = Number(saved.clicks) || 0;
    rebirths = Number(saved.rebirths) || 0;
    selectedCar = Number(saved.selectedCar) || 0;
    unlockedCars = Array.isArray(saved.unlockedCars) ? saved.unlockedCars : [0];
    selectedBike = Number(saved.selectedBike) || 0;
    unlockedBikes = Array.isArray(saved.unlockedBikes) ? saved.unlockedBikes : [0];
    unlockedBikes = unlockedBikes.filter(i => i !== 0);
    partLevels = Array.isArray(saved.partLevels) ? saved.partLevels : partLevels;

    const oldBusinessLevels = Array.isArray(saved.businessLevels)
      ? saved.businessLevels
      : businessLevels;

    if (localStorage.getItem(saveKey + "_business_order_v1") !== "done") {
      businessLevels = [
        oldBusinessLevels[0],
        oldBusinessLevels[1],
        oldBusinessLevels[2],
        oldBusinessLevels[7],
        oldBusinessLevels[3],
        oldBusinessLevels[4],
        oldBusinessLevels[5],
        oldBusinessLevels[6],
        ...oldBusinessLevels.slice(8)
      ];

      saved.businessLevels = businessLevels;
      localStorage.setItem(saveKey, JSON.stringify(saved));
      localStorage.setItem(saveKey + "_business_order_v1", "done");
    } else {
      businessLevels = oldBusinessLevels;
    }

    selectedCar = Math.max(0, Math.min(cars.length - 1, selectedCar));
    if (!unlockedCars.includes(0)) unlockedCars.unshift(0);
    partLevels = parts.map((_, i) => Math.max(0, Number(partLevels[i]) || 0));
    businessLevels = businesses.map((_, i) => Math.max(0, Number(businessLevels[i]) || 0));

  } catch (error) {
    console.warn("Could not load save:", error);
  }

 }
  function saveGame() {
    localStorage.setItem(saveKey, JSON.stringify({
    points, clicks, rebirths, selectedCar, unlockedCars, selectedBike, unlockedBikes, partLevels, businessLevels
    }));
    if ($("saveStatus")) $("saveStatus").textContent = "Progress saved automatically 💾";
  }

 function multiplier() {
  return rebirths === 0 ? 1 : rebirths * 2;
}

function vehicleMultiplier() {
  const carBoost = cars[selectedCar]?.boost || 1;
  const bikeBoost = unlockedBikes.includes(selectedBike)
    ? (bikes[selectedBike]?.boost || 1)
    : 1;

  return carBoost * bikeBoost;
}

  function calculateStats() {
    perClick = 1 + parts.reduce((total, part, i) => total + part.bonus * partLevels[i], 0);
   income = businesses.reduce((total, business, i) => total + business.bonus * businessLevels[i], 0) * 1.5;
  }

  function format(number) {
  if (number < 1000) return Math.floor(number).toLocaleString("en-GB");
  const units = ["K", "M", "B", "T", "Qa", "Qi"];
  let value = number;
  let unit = -1;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit++;
  }
  return value.toFixed(1) + units[unit];
}

  function updateStats() {
    calculateStats();
    if ($("score")) $("score").textContent = format(points);
   if ($("power")) $("("power").textContent = format(perClick * multiplier() * vehicleMultiplier());
