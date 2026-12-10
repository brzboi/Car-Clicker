
(() => {
  const $ = id => document.getElementById(id);

  // ==========================================
  // SOUND SYSTEM
  // ==========================================

  async function playHorn() {
    try {
      window.audioContext = window.audioContext ||
        new (window.AudioContext || window.webkitAudioContext)();

      const audioContext = window.audioContext;

      if (audioContext.state === "suspended") {
        await audioContext.resume();
      }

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

    // ==========================================
  // CARS — 62 TOTAL
  // ==========================================

  const cars = [
    // ORIGINAL CARS — PERFORMANCE
    { name: "BMW M4", price: 0, boost: 1, garage: "Performance", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000" },
    { name: "Toyota Supra", price: 25000, boost: 1.5, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Toyota_Supra.jpg" },
    { name: "Nissan GT-R", price: 150000, boost: 2, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_Nissan_GT-R.jpg" },
    { name: "Porsche 911 GT3 RS", price: 5000000, boost: 4, garage: "Performance", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Porsche_911_GT3_RS_%282022%29_1X7A7164.jpg/1280px-Porsche_911_GT3_RS_%282022%29_1X7A7164.jpg" },
    { name: "BMW M3 Competition", price: 250000000, boost: 8, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_M3.jpg" },
    { name: "Mercedes-AMG A45", price: 180000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes_A45_AMG.jpg" },
    { name: "Volkswagen Golf R Mk7", price: 120000000, boost: 6, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Golf_R_mk7_side_view.jpg" },
    { name: "BMW M140i", price: 150000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_BMW_M140i.jpg" },
    { name: "Ford Focus RS Mk3", price: 175000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ford_Focus_RS.jpg" },
    { name: "Audi S3", price: 100000000, boost: 6, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_S3.jpg" },
    { name: "Toyota GR Yaris", price: 130000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_GR_Yaris.jpg" },
    { name: "Golf GTI Clubsport", price: 110000000, boost: 6, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/VW_Golf_VIII_GTI_Clubsport.jpg" },
    { name: "Nissan 370Z Nismo", price: 140000000, boost: 7, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_Nissan_370Z_Nismo.jpg" },

    // ORIGINAL SUPERCARS
    { name: "Lamborghini Huracán", price: 1000000, boost: 3, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Huracan.jpg" },
    { name: "McLaren 720S", price: 25000000, boost: 5, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2018_Mclaren_720S.jpg" },
    { name: "Ferrari 488", price: 100000000, boost: 7, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrari_488_GT3.jpg" },
    { name: "Purple Audi R8 (CC)", price: 1000000000, boost: 10, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_R8_V10.jpg" },
    { name: "Mercedes-AMG GT R", price: 1500000000, boost: 11, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-AMG_GT_R.jpg" },
    { name: "Lamborghini Aventador SVJ", price: 2500000000, boost: 12, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Aventador_SVJ.jpg" },
    { name: "Porsche 918 Spyder", price: 4000000000, boost: 14, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_918_Spyder.jpg" },
    { name: "Koenigsegg Jesko", price: 5000000000, boost: 15, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Koenigsegg_Jesko.jpg" },
    { name: "McLaren P1", price: 6000000000, boost: 16, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/McLaren_P1.jpg" },
    { name: "Bugatti Chiron", price: 1000000000, boost: 17, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Blue_Bugatti_Chiron.jpg" },

    // ORIGINAL CLASSICS
    { name: "Ford Focus ST225", price: 75000000, boost: 6, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ford_Focus_ST_Facelift.JPG" },
    { name: "Audi RS3 (1st Gen 8P)", price: 200000000, boost: 8, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_RS3_%288PA%29_2013-07-17_16.13.00.jpg" },
    { name: "Mitsubishi Evo 9", price: 250000000, boost: 8, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lancer_Evo_IX.jpg" },
    { name: "Nissan Skyline R34 GT-R", price: 500000000, boost: 10, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/1999_Nissan_Skyline_GT-R.jpg" },
    { name: "Mazda RX-7 FD", price: 180000000, boost: 7, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mazda-RX-7-FD.jpg" },
    { name: "Honda NSX", price: 350000000, boost: 9, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_NSX.jpg" },
    { name: "Ferrari F40", price: 2000000000, boost: 12, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrari_F40.jpg" },
    { name: "Honda Civic Type R FK8", price: 90000000, boost: 6, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_CIVIC_TYPE_R_%28FK8%29.jpg" },
    { name: "Subaru Impreza WRX STI", price: 120000000, boost: 7, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Subaru_WRX_STI.jpg" },

    // NEW SUPERCARS
    { name: "Bugatti Bolide", price: 8000000000, boost: 19, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bugatti_Bolide.jpg" },
    { name: "Bugatti Tourbillon", price: 12000000000, boost: 21, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bugatti_Tourbillon.jpg" },
    { name: "Lamborghini Veneno", price: 7000000000, boost: 18, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Veneno.jpg" },
    { name: "Lamborghini Centenario", price: 6000000000, boost: 17, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Centenario.jpg" },
    { name: "Ferrari FXX-K Evo", price: 9000000000, boost: 20, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrari_FXX-K.jpg" },
    { name: "McLaren Speedtail", price: 8500000000, boost: 19, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/McLaren_Speedtail.jpg" },
    { name: "Aston Martin Valkyrie", price: 10000000000, boost: 21, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Aston_Martin_Valkyrie.jpg" },
    { name: "Mercedes-AMG ONE", price: 11000000000, boost: 22, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-AMG_One.jpg" },
    { name: "Pagani Utopia", price: 9500000000, boost: 20, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pagani_Utopia.jpg" },
    { name: "Koenigsegg Jesko Absolut", price: 15000000000, boost: 25, garage: "Supercar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Koenigsegg_Jesko_Absolut.jpg" },

    // NEW PERFORMANCE CARS
    { name: "BMW M4 CSL", price: 2000000000, boost: 13, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_M4_CSL.jpg" },
    { name: "BMW M3 CS", price: 1800000000, boost: 12, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_M3_CS.jpg" },
    { name: "Mercedes C63 AMG Black Series", price: 2500000000, boost: 14, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-Benz_C63_AMG_Black_Series.jpg" },
    { name: "Porsche 911 GT2 RS", price: 3000000000, boost: 15, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_911_GT2_RS.jpg" },
    { name: "Nissan GT-R Nismo", price: 2200000000, boost: 13, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nissan_GT-R_Nismo.jpg" },
    { name: "Shelby GT500", price: 1500000000, boost: 11, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ford_Mustang_Shelby_GT500.jpg" },
    { name: "Corvette Z06", price: 2000000000, boost: 13, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chevrolet_Corvette_C8_Z06.jpg" },
    { name: "Dodge Demon 170", price: 2500000000, boost: 14, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dodge_Challenger_SRT_Demon_170.jpg" },
    { name: "Lexus LFA", price: 3500000000, boost: 15, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lexus_LFA.jpg" },
    { name: "Audi RS6 C8", price: 1800000000, boost: 12, garage: "Performance", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_RS6_C8.jpg" },

    // NEW JDM CLASSICS
    { name: "Nissan Skyline R32 GT-R", price: 800000000, boost: 10, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nissan_Skyline_R32_GT-R.jpg" },
    { name: "Nissan Skyline R33 GT-R", price: 1000000000, boost: 11, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nissan_Skyline_R33_GT-R.jpg" },
    { name: "Toyota Chaser JZX100", price: 650000000, boost: 9, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Chaser_JZX100.jpg" },
    { name: "Mazda RX-3", price: 500000000, boost: 8, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mazda_RX-3.jpg" },
    { name: "Honda Integra Type R DC2", price: 600000000, boost: 9, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_Integra_Type_R_DC2.jpg" },
    { name: "Mitsubishi Evo VIII MR", price: 900000000, boost: 10, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mitsubishi_Lancer_Evolution_VIII.jpg" },
    { name: "Subaru Impreza Blobeye", price: 750000000, boost: 10, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Subaru_Impreza_WRX_STI_2005.jpg" },
    { name: "Nissan 300ZX", price: 700000000, boost: 9, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nissan_300ZX_Z32.jpg" },
    { name: "Toyota MR2", price: 550000000, boost: 8, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_MR2_SW20.jpg" },
    { name: "Honda S2000", price: 850000000, boost: 10, garage: "Classic", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_S2000.jpg" }
  ];

    // ==========================================
  // MOTORBIKES — FIXED
  // ==========================================

  const bikes = [
    {
      name: "Yamaha YZF-R1",
      price: 50000000,
      boost: 2,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Yamaha_YZF-R1.jpg"
    },
    {
      name: "Kawasaki Ninja H2R",
      price: 500000000,
      boost: 5,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kawasaki_Ninja_H2R.jpg"
    },
    {
      name: "Ducati Panigale V4",
      price: 250000000,
      boost: 4,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ducati_Panigale_V4.jpg"
    },
    {
      name: "BMW S1000RR",
      price: 180000000,
      boost: 3.5,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_S1000RR.jpg"
    },
    {
      name: "Suzuki Hayabusa",
      price: 150000000,
      boost: 3,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Suzuki_Hayabusa.jpg"
    },
    {
      name: "Harley-Davidson Fat Boy",
      price: 80000000,
      boost: 2.5,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Harley-Davidson_Fat_Boy.jpg"
    },
    {
      name: "BMW M1000RR",
      price: 750000000,
      boost: 6,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_M1000RR.jpg"
    },
    {
      name: "Ducati Panigale V4 R",
      price: 900000000,
      boost: 7,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ducati_Panigale_V4_R.jpg"
    }
  ];
 

  // ==========================================
  // UPGRADES
  // ==========================================

  const parts = [
    { name: "Sports Exhaust", description: "+1 point per click", price: 25, bonus: 1, incomeBonus: 0, growth: 1.5 },
    { name: "Racing Tyres", description: "+4 points per click", price: 120, bonus: 4, incomeBonus: 0, growth: 1.6 },
    { name: "Turbocharger", description: "+15 points per click", price: 650, bonus: 15, incomeBonus: 0, growth: 1.7 },
    { name: "ECU Remap", description: "+60 points per click", price: 3000, bonus: 60, incomeBonus: 0, growth: 1.8 },
    { name: "Twin Turbo", description: "+100 points per click", price: 5000, bonus: 100, incomeBonus: 0, growth: 1.8 },
    { name: "Nitro Boost", description: "+180 points per click", price: 8000, bonus: 180, incomeBonus: 0, growth: 1.9 },
    { name: "Racing Engine", description: "+350 points per click", price: 15000, bonus: 350, incomeBonus: 0, growth: 1.9 },
    { name: "Carbon Fibre Body", description: "+750 points per click", price: 30000, bonus: 750, incomeBonus: 0, growth: 2 },
    { name: "Track Suspension", description: "+1,500 points per click", price: 60000, bonus: 1500, incomeBonus: 0, growth: 2 },
    { name: "Launch Control", description: "+3,000 points per click", price: 120000, bonus: 3000, incomeBonus: 0, growth: 2 },
    { name: "Supercharger", description: "+7,500 points per click", price: 300000, bonus: 7500, incomeBonus: 0, growth: 2 },
    { name: "Racing Exhaust", description: "+15,000 points per click", price: 750000, bonus: 15000, incomeBonus: 0, growth: 2 },
    { name: "Drift Setup", description: "+35,000 points per click", price: 2000000, bonus: 35000, incomeBonus: 0, growth: 2 },
    { name: "Formula 1 Engine", description: "+100,000 points per click", price: 6000000, bonus: 100000, incomeBonus: 0, growth: 2 },
    { name: "Carbon Fibre Upgrade", description: "+250,000 points per click", price: 15000000, bonus: 250000, incomeBonus: 0, growth: 2 },
    { name: "Electric Turbo", description: "+600,000 points per click", price: 40000000, bonus: 600000, incomeBonus: 0, growth: 2 },
    { name: "Launch Control Pro", description: "+1.2M points per click", price: 2500000, bonus: 1200000, incomeBonus: 0, growth: 2 },
    { name: "Twin Turbo V2", description: "+2.5M points per click", price: 7500000, bonus: 2500000, incomeBonus: 0, growth: 2 },
    { name: "Titanium Exhaust", description: "+5M points per click", price: 20000000, bonus: 5000000, incomeBonus: 0, growth: 2 },
    { name: "Race ECU V2", description: "+12M points per click", price: 60000000, bonus: 12000000, incomeBonus: 0, growth: 2 },
    { name: "Track-Only Engine", description: "+50M points per click", price: 400000000, bonus: 50000000, incomeBonus: 0, growth: 2 },
    { name: "Active Aero Kit", description: "+250M points per click", price: 3000000000, bonus: 250000000, incomeBonus: 0, growth: 2 },
    { name: "V12 Twin Turbo", description: "+500M points per click", price: 10000000000, bonus: 500000000, incomeBonus: 0, growth: 2 },
    { name: "Le Mans Racing Setup", description: "+2.5B points per click", price: 100000000000, bonus: 2500000000, incomeBonus: 0, growth: 2 },
    { name: "Experimental V16", description: "+12B points per click", price: 1000000000000, bonus: 12000000000, incomeBonus: 0, growth: 2 },
    { name: "THE GOD ENGINE", description: "+100B points per click", price: 25000000000000, bonus: 100000000000, incomeBonus: 0, growth: 2 },
    { name: "Hybrid Boost System", description: "+25M points per second", price: 150000000, bonus: 0, incomeBonus: 25000000, growth: 2 },
    { name: "Carbon Ceramic Brakes", description: "+100M points per second", price: 1000000000, bonus: 0, incomeBonus: 100000000, growth: 2 },
    { name: "Prototype Hypercar Engine", description: "+1B points per second", price: 30000000000, bonus: 0, incomeBonus: 1000000000, growth: 2 },
    { name: "Formula One Power Unit", description: "+5B points per second", price: 300000000000, bonus: 0, incomeBonus: 5000000000, growth: 2 },
    { name: "Ultimate Race Computer", description: "+25B points per second", price: 5000000000000, bonus: 0, incomeBonus: 25000000000, growth: 2 }
  ];

  // ==========================================
  // BUSINESSES
  // ==========================================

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

  // ==========================================
  // GAME VARIABLES
  // ==========================================

  let points = 0;
  let clicks = 0;
  let perClick = 1;
  let income = 0;
  let rebirths = 0;
  let selectedCar = 0;
  let unlockedCars = [0];
  let selectedBike = -1;
  let unlockedBikes = [];
  let partLevels = Array(parts.length).fill(0);
  let businessLevels = Array(businesses.length).fill(0);

  const saveKey = "carClickerSave";

  // ==========================================
  // LOAD AND SAVE
  // ==========================================

  function loadGame() {
    try {
      const saved = JSON.parse(localStorage.getItem(saveKey));
      if (!saved) return;

      points = Number(saved.points) || 0;
      clicks = Number(saved.clicks) || 0;
      rebirths = Number(saved.rebirths) || 0;

      selectedCar = Number(saved.selectedCar) || 0;
      unlockedCars = Array.isArray(saved.unlockedCars) ? saved.unlockedCars : [0];

      selectedBike = Number.isInteger(saved.selectedBike) ? saved.selectedBike : -1;
      unlockedBikes = Array.isArray(saved.unlockedBikes)
        ? saved.unlockedBikes.filter(i => i !== 0)
        : [];

      const oldPartLevels = Array.isArray(saved.partLevels) ? saved.partLevels : [];

      partLevels = parts.map((_, i) =>
        Math.max(0, Number(oldPartLevels[i]) || 0)
      );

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

      businessLevels = businesses.map((_, i) =>
        Math.max(0, Number(businessLevels[i]) || 0)
      );

    } catch (error) {
      console.warn("Could not load save:", error);
    }
  }

  function saveGame() {
    localStorage.setItem(saveKey, JSON.stringify({
      points,
      clicks,
      rebirths,
      selectedCar,
      unlockedCars,
      selectedBike,
      unlockedBikes,
      partLevels,
      businessLevels
    }));

    if ($("saveStatus")) {
      $("saveStatus").textContent = "Progress saved automatically 💾";
    }
  }

  // ==========================================
  // MULTIPLIERS
  // ==========================================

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

  // ==========================================
  // CALCULATE STATS
  // ==========================================

  function calculateStats() {
    perClick = 1 + parts.reduce((total, part, i) => {
      return total + (Number(part.bonus) || 0) * (partLevels[i] || 0);
    }, 0);

    const businessIncome = businesses.reduce((total, business, i) => {
      return total + business.bonus * (businessLevels[i] || 0);
    }, 0) * 1.5;

    const upgradeIncome = parts.reduce((total, part, i) => {
      return total + (Number(part.incomeBonus) || 0) * (partLevels[i] || 0);
    }, 0);

    income = businessIncome + upgradeIncome;
  }

  // ==========================================
  // NUMBER FORMATTING
  // ==========================================

  function format(number) {
    if (number < 1000) {
      return Math.floor(number).toLocaleString("en-GB");
    }

    const units = ["K", "M", "B", "T", "Qa", "Qi"];
    let value = number;
    let unit = -1;

    while (value >= 1000 && unit < units.length - 1) {
      value /= 1000;
      unit++;
    }

    return value.toFixed(1) + units[unit];
  }

  // ==========================================
  // UPDATE STATS
  // ==========================================

  function updateStats() {
    calculateStats();

    if ($("score")) $("score").textContent = format(points);

    if ($("power")) {
      $("power").textContent = format(
        perClick * multiplier() * vehicleMultiplier()
      );
    }

    if ($("clicks")) $("clicks").textContent = format(clicks);

    if ($("income")) {
      $("income").textContent = format(
        income * multiplier() * vehicleMultiplier()
      );
    }

    if ($("rank")) {
      let rank = "Car Beginner";

      if (points >= 1000) rank = "Street Racer";
      if (points >= 100000) rank = "Pro Driver";
      if (points >= 10000000) rank = "Supercar Legend";
      if (points >= 1000000000) rank = "Garage Billionaire";

      $("rank").textContent = "Rank: " + rank;
    }

    updateRebirth();
  }

  // ==========================================
  // CURRENT CAR
  // ==========================================

  function updateCar() {
    const car = cars[selectedCar];
    if (!car) return;

    if ($("carImage")) {
      $("carImage").src = car.image;
      $("carImage").alt = car.name;
    }

    if ($("status")) {
      $("status").textContent =
        "Your " + car.name + " is ready! Tap it to earn points.";
    }
  }

  // ==========================================
  // CAR GARAGE
  // ==========================================

  function renderGarage() {
    const garage = $("garage");
    if (!garage) return;

    garage.innerHTML = "";

    const categories = [
      { name: "🏎️ SUPERCAR GARAGE", type: "Supercar" },
      { name: "🚗 PERFORMANCE GARAGE", type: "Performance" },
      { name: "🏁 CLASSIC GARAGE", type: "Classic" }
    ];

    categories.forEach(category => {
      const section = document.createElement("div");
      section.className = "garage-section";

      const heading = document.createElement("h2");
      heading.textContent = category.name;
      section.appendChild(heading);

      const carsContainer = document.createElement("div");
      carsContainer.className = "garage-category";

      cars.forEach((car, i) => {
        if (car.garage !== category.type) return;

        const unlocked = unlockedCars.includes(i);
        const selected = selectedCar === i;

        const button = document.createElement("button");
        button.className = "upgrade garage-car" + (selected ? " selected-car" : "");
        button.disabled = !unlocked && points < car.price;

        const image = document.createElement("img");
        image.className = "garage-car-image";
        image.src = car.image;
        image.alt = car.name;
        image.loading = "lazy";
        image.onerror = () => image.style.display = "none";

        const details = document.createElement("span");
        details.className = "garage-car-details";

        const name = document.createElement("strong");
        name.textContent = (selected ? "🏁 " : "") + car.name;

        const description = document.createElement("small");
        description.textContent = selected
          ? "YOUR CURRENT CAR"
          : unlocked
            ? "UNLOCKED — CLICK TO SELECT"
            : "LOCKED — EARN POINTS TO UNLOCK";

        details.append(name, description);

        const price = document.createElement("span");
        price.className = "price";
        price.textContent = unlocked
          ? (selected ? "SELECTED" : "SELECT")
          : format(car.price) + " points";

        button.append(image, details, price);

        button.addEventListener("click", () => {
          if (unlocked) {
            selectedCar = i;
          } else if (points >= car.price) {
            points -= car.price;
            unlockedCars.push(i);
            selectedCar = i;
          }

          updateCar();
          renderAll();
          saveGame();
        });

        carsContainer.appendChild(button);
      });

      section.appendChild(carsContainer);
      garage.appendChild(section);
    });
  }

  // ==========================================
  // MOTORBIKE GARAGE
  // ==========================================

  function renderBikeGarage() {
    const garage = $("bikeGarage");
    if (!garage) return;

    garage.innerHTML = "";

    bikes.forEach((bike, i) => {
      const unlocked = unlockedBikes.includes(i);
      const selected = selectedBike === i;

      const button = document.createElement("button");
      button.className = "upgrade garage-car";
      button.disabled = !unlocked && points < bike.price;

      const img = document.createElement("img");
      img.src = bike.image;
      img.alt = bike.name;
      img.className = "bike-image";
      img.style.width = "130px";
      img.style.height = "85px";
      img.style.objectFit = "contain";
      img.onerror = () => img.style.display = "none";

      const details = document.createElement("span");
      details.className = "garage-car-details";

      const name = document.createElement("strong");
      name.textContent = "🏍️ " + bike.name;

      const description = document.createElement("small");
      description.textContent = selected
        ? "YOUR CURRENT BIKE"
        : unlocked
          ? "UNLOCKED"
          : "LOCKED — EARN POINTS";

      details.append(name, description);

      const price = document.createElement("span");
      price.className = "price";
      price.textContent = unlocked
        ? (selected ? "SELECTED" : "SELECT")
        : format(bike.price) + " points";

      button.append(img, details, price);

      button.addEventListener("click", () => {
        if (unlocked) {
          selectedBike = i;
        } else if (points >= bike.price) {
          points -= bike.price;
          unlockedBikes.push(i);
          selectedBike = i;
        }

        renderAll();
        saveGame();
      });

      garage.appendChild(button);
    });
  }

  // ==========================================
  // COMBINED UPGRADE SHOP
  // ==========================================

  function renderParts() {
    const container = $("upgrades");
    if (!container) return;

    container.innerHTML = "";

    function createHeading(text) {
      const heading = document.createElement("h3");
      heading.className = "upgrade-category-heading";
      heading.textContent = text;
      container.appendChild(heading);
    }

    function createUpgradeCard(part, i) {
      const level = partLevels[i] || 0;
      const cost = Math.floor(part.price * Math.pow(part.growth, level));

      const button = document.createElement("button");
      button.className = "upgrade";
      button.disabled = points < cost;

      const details = document.createElement("span");
      details.className = "upgrade-details";

      const name = document.createElement("strong");
      name.textContent = part.name;

      const levelText = document.createElement("small");
      levelText.textContent = "Level " + level;

      const description = document.createElement("small");
      description.textContent = part.description;

      details.append(name, levelText, description);

      const price = document.createElement("span");
      price.className = "price";
      price.textContent = format(cost) + " points";

      button.append(details, price);

      button.addEventListener("click", () => {
        if (points < cost) return;

        points -= cost;
        partLevels[i] = level + 1;

        renderAll();
        saveGame();
      });

      container.appendChild(button);
    }

    function createBusinessCard(business, i) {
      const level = businessLevels[i] || 0;
      const cost = Math.floor(business.price * Math.pow(business.growth, level));

      const button = document.createElement("button");
      button.className = "upgrade";
      button.disabled = points < cost;

      const details = document.createElement("span");
      details.className = "upgrade-details";

      const name = document.createElement("strong");
      name.textContent = business.name;

      const levelText = document.createElement("small");
      levelText.textContent = "Level " + level;

      const description = document.createElement("small");
      description.textContent =
        "+" + (business.bonus * 1.5).toLocaleString("en-GB") +
        " points per second";

      details.append(name, levelText, description);

      const price = document.createElement("span");
      price.className = "price";
      price.textContent = format(cost) + " points";

      button.append(details, price);

      button.addEventListener("click", () => {
        if (points < cost) return;

        points -= cost;
        businessLevels[i] = level + 1;

        renderAll();
        saveGame();
      });

      container.appendChild(button);
    }

    // CATEGORY 1: CLICK POWER
    createHeading("🖱️ CLICK POWER UPGRADES");

    parts.forEach((part, i) => {
      if ((part.bonus || 0) <= 0) return;
      createUpgradeCard(part, i);
    });

    // CATEGORY 2: PASSIVE TECHNOLOGY
    createHeading("⚡ PASSIVE INCOME TECHNOLOGY");

    parts.forEach((part, i) => {
      if ((part.incomeBonus || 0) <= 0) return;
      createUpgradeCard(part, i);
    });

    // CATEGORY 3: GARAGE BUSINESSES
    createHeading("🏢 GARAGE BUSINESSES");

    businesses.forEach((business, i) => {
      createBusinessCard(business, i);
    });
  }

  // Old separate business renderer is no longer needed.
  function renderBusinesses() {
    const oldContainer = $("incomeUpgrades");
    if (oldContainer) oldContainer.innerHTML = "";
  }

  // ==========================================
  // REBIRTH
  // ==========================================

  function updateRebirth() {
    const cost = Math.floor(1000000 * Math.pow(5, rebirths));

    if ($("rebirthInfo")) {
      $("rebirthInfo").textContent =
        "Cost: " + format(cost) +
        " points. Current multiplier: x" + multiplier() +
        ". Rebirths: " + rebirths;
    }

    if ($("rebirthButton")) {
      $("rebirthButton").disabled = points < cost;
    }
  }

  // ==========================================
  // RENDER EVERYTHING
  // ==========================================

  function renderAll() {
    calculateStats();
    updateStats();
    renderGarage();
    renderBikeGarage();
    renderParts();
    renderBusinesses();
  }

  // ==========================================
  // MAIN CLICK BUTTON
  // ==========================================

  if ($("faceButton")) {
    $("faceButton").addEventListener("click", () => {
      playHorn();

      const earned = perClick * multiplier() * vehicleMultiplier();

      points += earned;
      clicks++;

      if ($("float")) {
        $("float").textContent = "+" + format(earned);
        $("float").classList.remove("show");
        void $("float").offsetWidth;
        $("float").classList.add("show");
      }

      renderAll();
      saveGame();
    });
  }

  // ==========================================
  // REBIRTH BUTTON
  // ==========================================

  if ($("rebirthButton")) {
    $("rebirthButton").addEventListener("click", () => {
      const cost = Math.floor(1000000 * Math.pow(5, rebirths));
      if (points < cost) return;

      rebirths++;
      points = 0;
      clicks = 0;

      selectedCar = 0;
      unlockedCars = [0];
      selectedBike = -1;
      unlockedBikes = [];

      partLevels = Array(parts.length).fill(0);
      businessLevels = Array(businesses.length).fill(0);

      updateCar();
      renderAll();
      saveGame();

      alert("REBIRTH COMPLETE! Your garage has been reset! 🏎️");
    });
  }

  // ==========================================
  // RESET BUTTON
  // ==========================================

  if ($("reset")) {
    $("reset").addEventListener("click", () => {
      if (!confirm("Reset your whole Car Clicker game?")) return;

      points = 0;
      clicks = 0;
      rebirths = 0;
      selectedCar = 0;
      unlockedCars = [0];
      selectedBike = -1;
      unlockedBikes = [];

      partLevels = Array(parts.length).fill(0);
      businessLevels = Array(businesses.length).fill(0);

      updateCar();
      renderAll();
      saveGame();
    });
  }

  // ==========================================
  // GARAGE OPEN / CLOSE
  // ==========================================

  function createGarageToggle(garageId, headingId, label, arrowId) {
    const garage = $(garageId);
    if (!garage) return;

    const parent = garage.parentElement;
    if (!parent) return;

    let heading = headingId ? $(headingId) : null;
    if (!heading) heading = parent.querySelector("h2, h3");
    if (!heading) return;

    const cleanHeading = heading.cloneNode(true);
    heading.replaceWith(cleanHeading);
    heading = cleanHeading;

    heading.id = headingId || "";
    heading.classList.add("garage-toggle");
    heading.style.cursor = "pointer";
    heading.style.display = "flex";
    heading.style.justifyContent = "space-between";
    heading.style.alignItems = "center";
    heading.style.width = "100%";
    heading.style.userSelect = "none";
    heading.textContent = label;

    const arrow = document.createElement("span");
    arrow.id = arrowId;
    arrow.textContent = "▶";
    arrow.style.color = "#a855f7";
    arrow.style.marginLeft = "12px";
    arrow.style.flexShrink = "0";
    heading.appendChild(arrow);

    let isOpen = false;

    function updateToggle() {
      garage.style.setProperty("display", isOpen ? "grid" : "none", "important");
      heading.setAttribute("aria-expanded", String(isOpen));
      arrow.textContent = isOpen ? "▼" : "▶";
    }

    heading.addEventListener("click", () => {
      isOpen = !isOpen;
      updateToggle();
    });

    updateToggle();
  }

  // ==========================================
  // EXPANDABLE UPGRADES
  // ==========================================

  function setupExpandableSections() {
    const content = $("upgrades");

    // Remove the old separate Garage Income heading and container.
    const oldBusinessHeading = [...document.querySelectorAll("h1, h2, h3, h4")]
      .find(heading =>
        heading.textContent.trim().toUpperCase().includes("GARAGE INCOME")
      );

    if (oldBusinessHeading) {
      oldBusinessHeading.remove();
    }

    const oldBusinessContainer = $("incomeUpgrades");
    if (oldBusinessContainer) {
      oldBusinessContainer.remove();
    }

    if (!content) return;

    const heading = [...document.querySelectorAll("h1, h2, h3, h4")]
      .find(element =>
        element.textContent.trim().toUpperCase().includes("CAR PARTS")
      );

    if (!heading || heading.dataset.toggleReady === "yes") return;

    heading.dataset.toggleReady = "yes";
    heading.style.cursor = "pointer";
    heading.style.userSelect = "none";

    const arrow = document.createElement("span");
    arrow.textContent = " ▼";
    arrow.style.color = "#a855f7";
    heading.appendChild(arrow);

    let isOpen = false;
    content.style.setProperty("display", "none", "important");

    heading.addEventListener("click", () => {
      isOpen = !isOpen;

      content.style.setProperty(
        "display",
        isOpen ? "grid" : "none",
        "important"
      );

      arrow.textContent = isOpen ? " ▲" : " ▼";
    });
  }

  // ==========================================
  // START GAME
  // ==========================================

  loadGame();
  updateCar();
  renderAll();
  saveGame();

  createGarageToggle("garage", "garageToggle", "🚗 YOUR GARAGE", "carGarageArrow");
  createGarageToggle("bikeGarage", "bikeGarageToggle", "🏍️ MOTORBIKE GARAGE", "bikeGarageArrow");

  setupExpandableSections();

  // ==========================================
  // PASSIVE INCOME TIMER
  // ==========================================

  setInterval(() => {
    calculateStats();

    if (income > 0) {
      points += income * multiplier() * vehicleMultiplier();
      renderAll();
      saveGame();
    }
  }, 1000);

  // ==========================================
  // SUPABASE CONNECTION
  // ==========================================

  const SUPABASE_URL = "https://nxfskhcsutfwantoeykm.supabase.co";
  const SUPABASE_KEY = "sb_publishable_kjT1BIzaM_IqBEHmyWuJbw__GfHTLOx";

  if (!window.supabase) {
    console.error("Supabase library has not loaded.");
    return;
  }

  const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  // ==========================================
  // CLOUD SAVE SYSTEM
  // ==========================================

  let cloudSaveReady = false;

  async function saveToCloud() {
    if (!cloudSaveReady) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const saveData = {
        points,
        clicks,
        rebirths,
        selectedCar,
        unlockedCars,
        selectedBike,
        unlockedBikes,
        partLevels,
        businessLevels
      };

      const { error } = await supabase
        .from("player_saves")
        .upsert({
          user_id: user.id,
          save_data: saveData,
          updated_at: new Date().toISOString()
        }, { onConflict: "user_id" });

      if (error) throw error;
    } catch (error) {
      console.log("Cloud save error:", error);
    }
  }

  // ==========================================
  // PLAYER ID AND PLAYER COUNTER
  // ==========================================

  let playerId = localStorage.getItem("carClickerPlayerId");

  if (!playerId) {
    playerId = crypto.randomUUID();
    localStorage.setItem("carClickerPlayerId", playerId);
  }

  async function updatePlayerCounter() {
    let display = $("playerCounter");

    if (!display) {
      display = document.createElement("div");
      display.id = "playerCounter";
      display.style.cssText =
        "text-align:center;padding:12px;margin:12px;font-weight:bold;";
      document.body.appendChild(display);
    }

    try {
      display.textContent = "Checking player counter...";

      const saveResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/players?on_conflict=player_id`,
        {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=minimal"
          },
          body: JSON.stringify({
            player_id: playerId,
            username: "CarPlayer_" + playerId.replace(/-/g, "").slice(0, 8),
            last_seen: new Date().toISOString()
          })
        }
      );

      if (!saveResponse.ok) {
        throw new Error("Save failed: " + await saveResponse.text());
      }

      const headers = {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: "count=exact",
        Range: "0-0"
      };

      const onlineResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/players?select=player_id&last_seen=gte.${encodeURIComponent(
          new Date(Date.now() - 90000).toISOString()
        )}`,
        { headers }
      );

      const totalResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/players?select=player_id`,
        { headers }
      );

      if (!onlineResponse.ok) {
        throw new Error("Online count failed: " + await onlineResponse.text());
      }

      if (!totalResponse.ok) {
        throw new Error("Total count failed: " + await totalResponse.text());
      }

      const online = onlineResponse.headers.get("content-range");
      const total = totalResponse.headers.get("content-range");

      display.textContent =
        `🟢 Playing now: ${online?.split("/")[1] || "?"} | ` +
        `👥 Played ever: ${total?.split("/")[1] || "?"}`;

    } catch (error) {
      display.textContent = "Counter error: " + error.message;
    }
  }

  updatePlayerCounter();
  setInterval(updatePlayerCounter, 30000);

  // ==========================================
  // GLOBAL LEADERBOARD
  // ==========================================

  function makeUsername() {
    return "Player" + Math.floor(1000 + Math.random() * 9000);
  }

  let playerUsername = localStorage.getItem("carClickerUsername");

  if (!playerUsername) {
    playerUsername = makeUsername();
    localStorage.setItem("carClickerUsername", playerUsername);
  }

  // ==========================================
  // LOAD CLOUD SAVE
  // ==========================================

  async function loadFromCloud() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return false;

      const { data, error } = await supabase
        .from("player_saves")
        .select("save_data")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        cloudSaveReady = true;
        await saveToCloud();
        return false;
      }

      const saved = data.save_data;

      points = Number(saved.points) || 0;
      clicks = Number(saved.clicks) || 0;
      rebirths = Number(saved.rebirths) || 0;
      selectedCar = Number(saved.selectedCar) || 0;

      unlockedCars = Array.isArray(saved.unlockedCars) ? saved.unlockedCars : [0];
      selectedBike = Number.isInteger(saved.selectedBike) ? saved.selectedBike : -1;
      unlockedBikes = Array.isArray(saved.unlockedBikes) ? saved.unlockedBikes : [];

      partLevels = parts.map((_, i) =>
        Math.max(0, Number((saved.partLevels || [])[i]) || 0)
      );

      businessLevels = businesses.map((_, i) =>
        Math.max(0, Number((saved.businessLevels || [])[i]) || 0)
      );

      selectedCar = Math.max(0, Math.min(cars.length - 1, selectedCar));

      if (!unlockedCars.includes(0)) unlockedCars.unshift(0);

      updateCar();
      renderAll();
      saveGame();

      cloudSaveReady = true;
      await saveToCloud();

      return true;

    } catch (error) {
      console.log("Cloud load error:", error);
      return false;
    }
  }

  // ==========================================
  // SAVE LEADERBOARD SCORE
  // ==========================================

  async function saveLeaderboardScore() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: account, error: lookupError } = await supabase
        .from("player_accounts")
        .select("best_points")
        .eq("user_id", user.id)
        .single();

      if (lookupError) throw lookupError;

      const bestPoints = Math.max(
        Number(account.best_points) || 0,
        Math.floor(points)
      );

      const { error } = await supabase
        .from("player_accounts")
        .update({ best_points: bestPoints })
        .eq("user_id", user.id);

      if (error) throw error;

    } catch (error) {
      console.log("Leaderboard save error:", error);
    }
  }

  // ==========================================
  // LOAD LEADERBOARD
  // ==========================================

  async function loadLeaderboard() {
    try {
      const OWNER_ID = "55067734-4d0a-46b4-ad51-404ccc0e7527";

      const { data: players, error } = await supabase
        .from("player_accounts")
        .select("user_id, username, best_points")
        .order("best_points", { ascending: false })
        .limit(10);

      if (error) throw error;

      const board = $("leaderboard");
      if (!board) return;

      board.innerHTML = `
        <h2>🏆 Global Leaderboard</h2>
        <p>Top 10 players worldwide</p>
      `;

      players.forEach((player, index) => {
        const entry = document.createElement("p");

        entry.textContent =
          `${index + 1}. ${player.username} — ` +
          `${Number(player.best_points).toLocaleString()} points`;

        if (player.user_id === OWNER_ID) {
          entry.textContent += " 👑OWNER👑";
        }

        if (player.username.toLowerCase() === "codestar123") {
          entry.textContent += " 🧪 TESTER";
        }

        board.appendChild(entry);
      });

    } catch (error) {
      console.log("Leaderboard load error:", error);
    }
  }

  // ==========================================
  // ACCOUNT AND LEADERBOARD UI
  // ==========================================

  function createLeaderboard() {
    if ($("leaderboard")) return;

    const board = document.createElement("div");
    board.id = "leaderboard";
    board.style.cssText =
      "background:#222;padding:18px;margin:15px;border-radius:12px;color:white;text-align:center;";
    document.body.appendChild(board);

    const button = document.createElement("button");
    button.textContent = "✏️ Change Username";

    const accountButton = document.createElement("button");
    accountButton.textContent = "🔐 Sign Up / Log In";

    accountButton.onclick = async () => {
      const { data: { session }, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) {
        alert("Login check failed: " + sessionError.message);
        return;
      }

      if (session) {
        const { data: account, error } = await supabase
          .from("player_accounts")
          .select("username")
          .eq("user_id", session.user.id)
          .maybeSingle();

        if (error) {
          alert("Account check failed: " + error.message);
          return;
        }

        if (account) {
          playerUsername = account.username;
          localStorage.setItem("carClickerUsername", playerUsername);
          await loadLeaderboard();
          alert("You're already logged in as " + playerUsername + "! 🎉");
          return;
        }
      }

      const overlay = document.createElement("div");

      overlay.style.cssText = `
        position:fixed;
        inset:0;
        z-index:99999;
        background:rgba(0,0,0,0.88);
        display:flex;
        align-items:center;
        justify-content:center;
        padding:15px;
        box-sizing:border-box;
      `;

      overlay.innerHTML = `
        <div style="
          background:#21132f;
          color:white;
          padding:28px;
          border-radius:20px;
          width:100%;
          max-width:380px;
          text-align:center;
          border:2px solid #a855f7;
          box-shadow:0 0 30px #8b5cf6;
          font-family:Arial,sans-serif;
          box-sizing:border-box;
        ">
          <div style="font-size:45px">🏎️</div>
          <h1 style="color:#d8b4fe;margin:8px">CAR CLICKER</h1>
          <p style="color:#c4b5fd">WELCOME BACK, DRIVER!</p>

          <input id="ccUsername" placeholder="Choose a username"
            maxlength="16"
            style="display:none;box-sizing:border-box;width:100%;padding:13px;margin:7px 0;border-radius:9px;border:0;">

          <input id="ccEmail" type="email" placeholder="Email address"
            style="box-sizing:border-box;width:100%;padding:13px;margin:7px 0;border-radius:9px;border:0;">

          <input id="ccPassword" type="password" placeholder="Password"
            style="box-sizing:border-box;width:100%;padding:13px;margin:7px 0;border-radius:9px;border:0;">

          <label style="font-size:13px;color:#ddd">
            <input type="checkbox" id="ccShowPassword">
            Show password
          </label>

          <button id="ccSubmit" style="
            display:block;width:100%;padding:14px;margin-top:15px;
            background:#9333ea;color:white;border:0;border-radius:10px;
            font-weight:bold;font-size:16px;cursor:pointer;
          ">LOG IN</button>

          <button id="ccSwitch" style="
            background:none;color:#d8b4fe;border:0;padding:14px;cursor:pointer;
          ">Need an account? Sign up</button>

          <p id="ccMessage" style="font-size:13px;color:#fca5a5;overflow-wrap:anywhere"></p>

          <button id="ccClose" style="
            background:#49345e;color:white;border:0;padding:10px 20px;
            border-radius:8px;cursor:pointer;
          ">CLOSE</button>
        </div>
      `;

      document.body.appendChild(overlay);

      let signup = false;
      const $cc = id => overlay.querySelector("#" + id);

      $cc("ccSwitch").onclick = () => {
        signup = !signup;

        $cc("ccUsername").style.display = signup ? "block" : "none";
        $cc("ccSubmit").textContent = signup ? "CREATE ACCOUNT" : "LOG IN";

        $cc("ccSwitch").textContent = signup
          ? "Already have an account? Log in"
          : "Need an account? Sign up";

        $cc("ccMessage").textContent = "";
      };

      $cc("ccShowPassword").onchange = event => {
        $cc("ccPassword").type = event.target.checked ? "text" : "password";
      };

      $cc("ccClose").onclick = () => overlay.remove();

      $cc("ccSubmit").onclick = async () => {
        const email = $cc("ccEmail").value.trim();
        const password = $cc("ccPassword").value;
        const username = $cc("ccUsername").value.trim();

        if (!email || !password || (signup && !username)) {
          $cc("ccMessage").textContent = "Please fill in all the boxes.";
          return;
        }

        if (signup && username.length > 16) {
          $cc("ccMessage").textContent = "Username must be 16 characters or less.";
          return;
        }

        $cc("ccSubmit").disabled = true;
        $cc("ccSubmit").textContent = "PLEASE WAIT...";
        $cc("ccMessage").textContent = "";

        try {
          const result = signup
            ? await supabase.auth.signUp({ email, password })
            : await supabase.auth.signInWithPassword({ email, password });

          if (result.error) throw result.error;

          const user = result.data.user;

          if (!user || !result.data.session) {
            $cc("ccMessage").textContent =
              "Check your email to confirm your account.";

            $cc("ccSubmit").disabled = false;
            $cc("ccSubmit").textContent = signup ? "CREATE ACCOUNT" : "LOG IN";
            return;
          }

          const { data: account, error } = await supabase
            .from("player_accounts")
            .select("username")
            .eq("user_id", user.id)
            .maybeSingle();

          if (error) throw error;

          if (account) {
            playerUsername = account.username;
          } else if (signup) {
            playerUsername = username.slice(0, 16);

            const { error: insertError } = await supabase
              .from("player_accounts")
              .insert({
                user_id: user.id,
                username: playerUsername,
                best_points: Math.floor(points)
              });

            if (insertError) throw insertError;
          } else {
            throw new Error("Account username not found.");
          }

          await loadFromCloud();

          localStorage.setItem("carClickerUsername", playerUsername);
          await loadLeaderboard();

          overlay.remove();
          alert("Welcome, " + playerUsername + "! 🎉");

        } catch (error) {
          $cc("ccMessage").textContent = error.message;
          $cc("ccSubmit").disabled = false;
          $cc("ccSubmit").textContent = signup ? "CREATE ACCOUNT" : "LOG IN";
        }
      };
    };

    document.body.appendChild(accountButton);

    button.onclick = async () => {
      const newName = prompt("Choose your username (maximum 16 characters):");
      if (!newName || !newName.trim()) return;

      playerUsername = newName.trim().slice(0, 16);
      localStorage.setItem("carClickerUsername", playerUsername);

      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { error } = await supabase
          .from("player_accounts")
          .update({ username: playerUsername })
          .eq("user_id", user.id);

        if (error) {
          alert("Username update failed: " + error.message);
          return;
        }
      }

      await saveLeaderboardScore();
      await loadLeaderboard();
    };

    document.body.appendChild(button);
  }

  // ==========================================
  // START LEADERBOARD
  // ==========================================

  createLeaderboard();

  (async () => {
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      await loadFromCloud();
    }

    await saveLeaderboardScore();
    await loadLeaderboard();
  })();

  // ==========================================
  // AUTOMATIC CLOUD SAVING
  // ==========================================

  setInterval(() => {
    saveToCloud();
  }, 5000);

  setInterval(async () => {
    await saveLeaderboardScore();
    await loadLeaderboard();
  }, 30000);

  // ==========================================
  // REMOVE OLD POPUP SHOP
  // ==========================================

  const oldShopButton = $("upgradeShopButton");
  if (oldShopButton) oldShopButton.remove();

  const oldShopOverlay = $("upgradeShopOverlay");
  if (oldShopOverlay) oldShopOverlay.remove();

})();
