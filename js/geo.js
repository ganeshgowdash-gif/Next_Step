/**
 * Next Step Karnataka - Geolocation & Distance Calculation Service
 * 
 * Features:
 * 1. Haversine formula for exact distance in km between student and Karnataka colleges
 * 2. 3 Area selection methods:
 *    (a) District + Taluk dropdown for all 31 Karnataka districts
 *    (b) 6-digit PIN code lookup
 *    (c) Browser GPS geolocation (with polite denial error handling)
 * 3. Direction button opening Google Maps with college coordinates
 * 4. Filter by Quota (Govt / Aided / Private / Management) and fee
 * 5. Persistent area preference saved in user profile and localStorage
 */

(function(window) {
  'use strict';

  // Comprehensive Karnataka 31 Districts & Key Taluks Data
  const KARNATAKA_REGIONS = {
    "Bengaluru Urban": {
      lat: 12.9716, lng: 77.5946, pincode: "560001",
      taluks: ["Bengaluru North", "Bengaluru South", "Bengaluru East", "Anekal"]
    },
    "Bengaluru Rural": {
      lat: 13.2980, lng: 77.5670, pincode: "562110",
      taluks: ["Devanahalli", "Doddaballapura", "Hosakote", "Nelamangala"]
    },
    "Mysuru": {
      lat: 12.2958, lng: 76.6394, pincode: "570001",
      taluks: ["Mysuru", "Nanjangud", "Hunsur", "T. Narasipura", "K.R. Nagar", "Periyapatna", "Saragur"]
    },
    "Dakshina Kannada": {
      lat: 12.9141, lng: 74.8560, pincode: "575001",
      taluks: ["Mangaluru", "Bantwal", "Belthangady", "Puttur", "Sullia", "Moodbidri", "Kadaba"]
    },
    "Udupi": {
      lat: 13.3409, lng: 74.7421, pincode: "576101",
      taluks: ["Udupi", "Kundapura", "Karkala", "Brahmavara", "Byndoor", "Kaup", "Hebri"]
    },
    "Dharwad": {
      lat: 15.3647, lng: 75.1240, pincode: "580001",
      taluks: ["Dharwad", "Hubballi Urban", "Hubballi Rural", "Kundgol", "Navalgund", "Kalghatgi", "Alnavar"]
    },
    "Belagavi": {
      lat: 15.8497, lng: 74.4977, pincode: "590001",
      taluks: ["Belagavi", "Gokak", "Chikkodi", "Athani", "Bailhongal", "Hukkeri", "Ramdurg", "Saundatti", "Raybag", "Khanapur"]
    },
    "Kalaburagi": {
      lat: 17.3297, lng: 76.8343, pincode: "585101",
      taluks: ["Kalaburagi", "Aland", "Afzalpur", "Jevargi", "Sedam", "Chincholi", "Chittapur", "Kamalapur"]
    },
    "Shivamogga": {
      lat: 13.9299, lng: 75.5681, pincode: "577201",
      taluks: ["Shivamogga", "Bhadravathi", "Sagara", "Thirthahalli", "Shikaripura", "Soraba", "Hosanagara"]
    },
    "Ballari": {
      lat: 15.1394, lng: 76.9214, pincode: "583101",
      taluks: ["Ballari", "Kurugodu", "Kampli", "Sandur", "Siruguppa"]
    },
    "Tumakuru": {
      lat: 13.3379, lng: 77.1010, pincode: "572101",
      taluks: ["Tumakuru", "Gubbi", "Tiptur", "Kunigal", "Madhugiri", "Pavagada", "Sira", "Turuvekere"]
    },
    "Hassan": {
      lat: 13.0072, lng: 76.1029, pincode: "573201",
      taluks: ["Hassan", "Arsikere", "Channarayapatna", "Holenarasipura", "Sakleshpur", "Belur", "Arkalgud", "Alur"]
    },
    "Mandya": {
      lat: 12.5234, lng: 76.8967, pincode: "571401",
      taluks: ["Mandya", "Maddur", "Malavalli", "Pandavapura", "Srirangapatna", "Nagamangala", "Krishnarajapet"]
    },
    "Davanagere": {
      lat: 14.4644, lng: 75.9218, pincode: "577002",
      taluks: ["Davanagere", "Harihara", "Honnali", "Channagiri", "Nyamathi", "Jagalur"]
    },
    "Uttara Kannada": {
      lat: 14.8135, lng: 74.1297, pincode: "581301",
      taluks: ["Karwar", "Ankola", "Kumta", "Honnavar", "Bhatkal", "Sirsi", "Siddapur", "Yellapur", "Dandeli"]
    },
    "Vijayapura": {
      lat: 16.8302, lng: 75.7100, pincode: "586101",
      taluks: ["Vijayapura", "Basavana Bagewadi", "Indi", "Muddebihal", "Sindgi", "Babaleshwar", "Talikoti"]
    },
    "Bagalkote": {
      lat: 16.1817, lng: 75.6958, pincode: "587101",
      taluks: ["Bagalkote", "Badami", "Jamkhandi", "Mudhol", "Bilagi", "Hungund", "Ilkal", "Guledgudda"]
    },
    "Raichur": {
      lat: 16.2076, lng: 77.3463, pincode: "584101",
      taluks: ["Raichur", "Manvi", "Sindhanur", "Devadurga", "Lingsugur", "Sirwar", "Maski"]
    },
    "Bidar": {
      lat: 17.9104, lng: 77.5199, pincode: "585401",
      taluks: ["Bidar", "Bhalki", "Humnabad", "Aurad", "Basavakalyan", "Chittaguppa"]
    },
    "Chikkamagaluru": {
      lat: 13.3161, lng: 75.7720, pincode: "577101",
      taluks: ["Chikkamagaluru", "Kadur", "Tarikere", "Mudigere", "Koppa", "Sringeri", "Narasimharajapura"]
    },
    "Kodagu": {
      lat: 12.4244, lng: 75.7382, pincode: "571201",
      taluks: ["Madikeri", "Somwarpet", "Virajpet", "Kushalnagar", "Ponnampet"]
    },
    "Kolar": {
      lat: 13.1367, lng: 78.1291, pincode: "563101",
      taluks: ["Kolar", "Bangarapet", "Malur", "Mulbagal", "Srinivaspura", "KGF"]
    },
    "Chikkaballapura": {
      lat: 13.4355, lng: 77.7275, pincode: "562101",
      taluks: ["Chikkaballapura", "Bagepalli", "Chintamani", "Gauribidanur", "Sidlaghatta", "Gudibanda"]
    },
    "Ramanagara": {
      lat: 12.7209, lng: 77.2799, pincode: "562159",
      taluks: ["Ramanagara", "Channapatna", "Kanakapura", "Magadi", "Harohalli"]
    },
    "Chamarajanagar": {
      lat: 11.9261, lng: 76.9437, pincode: "571313",
      taluks: ["Chamarajanagar", "Gundlupet", "Kollegal", "Yelandur", "Hanur"]
    },
    "Chitradurga": {
      lat: 14.2251, lng: 76.3980, pincode: "577501",
      taluks: ["Chitradurga", "Challakere", "Hiriyur", "Holalkere", "Hosadurga", "Molakalmuru"]
    },
    "Gadag": {
      lat: 15.4313, lng: 75.6358, pincode: "582101",
      taluks: ["Gadag", "Betageri", "Ron", "Shirahatti", "Mundargi", "Nargund", "Gajendragad"]
    },
    "Haveri": {
      lat: 14.7954, lng: 75.4022, pincode: "581110",
      taluks: ["Haveri", "Byadgi", "Hangal", "Hirekerur", "Ranebennur", "Savanur", "Shiggaon"]
    },
    "Koppal": {
      lat: 15.3456, lng: 76.1554, pincode: "583231",
      taluks: ["Koppal", "Gangavathi", "Kushtagi", "Yelburga", "Kuknoor", "Kanakagiri"]
    },
    "Yadgir": {
      lat: 16.7702, lng: 77.1376, pincode: "585201",
      taluks: ["Yadgir", "Shahapur", "Surpur", "Gurmitkal", "Vadagera", "Hunasagi"]
    },
    "Vijayanagara": {
      lat: 15.2689, lng: 76.3909, pincode: "583201",
      taluks: ["Hosapete", "Harapanahalli", "Hagaribommanahalli", "Hoovina Hadagali", "Kudligi", "Kotturu"]
    }
  };

  const PINCODE_PREFIX_MAP = {
    "560": { district: "Bengaluru Urban", lat: 12.9716, lng: 77.5946 },
    "561": { district: "Bengaluru Rural", lat: 13.2980, lng: 77.5670 },
    "562": { district: "Bengaluru Rural", lat: 13.2980, lng: 77.5670 },
    "563": { district: "Kolar", lat: 13.1367, lng: 78.1291 },
    "570": { district: "Mysuru", lat: 12.2958, lng: 76.6394 },
    "571": { district: "Mandya", lat: 12.5234, lng: 76.8967 },
    "572": { district: "Tumakuru", lat: 13.3379, lng: 77.1010 },
    "573": { district: "Hassan", lat: 13.0072, lng: 76.1029 },
    "574": { district: "Dakshina Kannada", lat: 12.9141, lng: 74.8560 },
    "575": { district: "Dakshina Kannada", lat: 12.9141, lng: 74.8560 },
    "576": { district: "Udupi", lat: 13.3409, lng: 74.7421 },
    "577": { district: "Shivamogga", lat: 13.9299, lng: 75.5681 },
    "580": { district: "Dharwad", lat: 15.3647, lng: 75.1240 },
    "581": { district: "Uttara Kannada", lat: 14.8135, lng: 74.1297 },
    "582": { district: "Gadag", lat: 15.4313, lng: 75.6358 },
    "583": { district: "Ballari", lat: 15.1394, lng: 76.9214 },
    "584": { district: "Raichur", lat: 16.2076, lng: 77.3463 },
    "585": { district: "Kalaburagi", lat: 17.3297, lng: 76.8343 },
    "586": { district: "Vijayapura", lat: 16.8302, lng: 75.7100 },
    "587": { district: "Bagalkote", lat: 16.1817, lng: 75.6958 },
    "590": { district: "Belagavi", lat: 15.8497, lng: 74.4977 },
    "591": { district: "Belagavi", lat: 15.8497, lng: 74.4977 }
  };

  const STORAGE_KEY = 'nextstep_user_location_pref';

  const GeoService = {
    /**
     * Haversine formula: Great-circle distance between two GPS coordinates in kilometers
     */
    calculateDistanceKm: function(lat1, lon1, lat2, lon2) {
      if (typeof lat1 !== 'number' || typeof lon1 !== 'number' || typeof lat2 !== 'number' || typeof lon2 !== 'number') {
        return null;
      }
      const R = 6371; // Earth's mean radius in km
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return Math.round(R * c);
    },

    /**
     * Get list of all Karnataka districts
     */
    getDistricts: function() {
      return Object.keys(KARNATAKA_REGIONS);
    },

    /**
     * Get taluks for a given district
     */
    getTaluks: function(district) {
      return (KARNATAKA_REGIONS[district] && KARNATAKA_REGIONS[district].taluks) || [];
    },

    /**
     * Get coordinates for district and taluk
     */
    getCoordinatesForDistrict: function(district) {
      const reg = KARNATAKA_REGIONS[district];
      return reg ? { lat: reg.lat, lng: reg.lng, pincode: reg.pincode, district } : null;
    },

    /**
     * Lookup coordinates and district by 6-digit Indian PIN Code
     */
    getCoordinatesForPincode: function(pin) {
      const cleaned = (pin || '').trim();
      if (!/^\d{6}$/.test(cleaned)) {
        return null;
      }

      // Exact match check across known district head pins
      for (const [distName, data] of Object.entries(KARNATAKA_REGIONS)) {
        if (data.pincode === cleaned) {
          return { lat: data.lat, lng: data.lng, district: distName, pincode: cleaned };
        }
      }

      // Check 3-digit prefix mapping (560xxx, 570xxx, etc.)
      const prefix = cleaned.substring(0, 3);
      if (PINCODE_PREFIX_MAP[prefix]) {
        const item = PINCODE_PREFIX_MAP[prefix];
        return { lat: item.lat, lng: item.lng, district: item.district, pincode: cleaned };
      }

      // Default to Bengaluru central if pin is within Karnataka range (560000 - 591999)
      const num = parseInt(cleaned, 10);
      if (num >= 560000 && num <= 599999) {
        return { lat: 12.9716, lng: 77.5946, district: "Bengaluru Urban", pincode: cleaned };
      }

      return null;
    },

    /**
     * Get user's current GPS location via browser Geolocation API
     */
    getUserCurrentLocation: function() {
      return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          reject({ code: 'UNSUPPORTED', message: 'Geolocation is not supported by your browser.' });
          return;
        }

        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            // Find closest district in Karnataka
            let closestDistrict = "Bengaluru Urban";
            let minDistance = Infinity;

            for (const [distName, reg] of Object.entries(KARNATAKA_REGIONS)) {
              const d = GeoService.calculateDistanceKm(lat, lng, reg.lat, reg.lng);
              if (d < minDistance) {
                minDistance = d;
                closestDistrict = distName;
              }
            }

            resolve({
              lat,
              lng,
              district: closestDistrict,
              isGps: true,
              accuracy: pos.coords.accuracy
            });
          },
          (err) => {
            let userMessage = 'Location access was not granted.';
            if (err.code === err.PERMISSION_DENIED) {
              userMessage = 'Location permission was denied. Please select your district or enter a 6-digit PIN code.';
            } else if (err.code === err.POSITION_UNAVAILABLE) {
              userMessage = 'Location information is unavailable. Please choose your district manually.';
            } else if (err.code === err.TIMEOUT) {
              userMessage = 'Location request timed out. Please choose your district manually.';
            }
            reject({ code: err.code, message: userMessage });
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
      });
    },

    /**
     * Save user's selected location preference (in localStorage + user profile)
     */
    saveLocationPreference: function(loc) {
      if (!loc) return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
      if (window.AuthService && window.AuthService.isLoggedIn()) {
        window.AuthService.updateUserProfile({
          district: loc.district || '',
          taluk: loc.taluk || '',
          pincode: loc.pincode || ''
        });
      }
    },

    /**
     * Retrieve remembered location preference (defaulting to Bengaluru Urban if none set)
     */
    getLocationPreference: function() {
      // First check user profile if logged in
      if (window.AuthService && window.AuthService.isLoggedIn()) {
        const prof = window.AuthService.getUserProfile();
        if (prof && prof.district && KARNATAKA_REGIONS[prof.district]) {
          const reg = KARNATAKA_REGIONS[prof.district];
          return {
            district: prof.district,
            taluk: prof.taluk || reg.taluks[0],
            pincode: prof.pincode || reg.pincode,
            lat: reg.lat,
            lng: reg.lng
          };
        }
      }

      // Check localStorage
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch(e){}
      }

      // Default to Bengaluru Urban
      const def = KARNATAKA_REGIONS["Bengaluru Urban"];
      return {
        district: "Bengaluru Urban",
        taluk: "Bengaluru North",
        pincode: def.pincode,
        lat: def.lat,
        lng: def.lng
      };
    },

    /**
     * Find and rank colleges by proximity to selected coordinates
     */
    getNearbyColleges: function(allColleges, userCoords, filterOptions = {}) {
      if (!Array.isArray(allColleges)) return [];
      const { courseId, quotaType, maxFee } = filterOptions;

      // Filter colleges offering this course (if courseId provided)
      let list = allColleges.filter(col => {
        if (courseId && Array.isArray(col.courses)) {
          if (!col.courses.includes(courseId)) return false;
        }
        if (quotaType && quotaType !== 'all') {
          if (col.type !== quotaType) return false;
        }
        if (maxFee && maxFee > 0 && typeof col.minYearlyFee === 'number') {
          if (col.minYearlyFee > maxFee) return false;
        }
        return true;
      });

      // Calculate distance for each college
      const uLat = userCoords ? userCoords.lat : 12.9716;
      const uLng = userCoords ? userCoords.lng : 77.5946;

      const scored = list.map(col => {
        const cLat = typeof col.lat === 'number' ? col.lat : 12.9716;
        const cLng = typeof col.lng === 'number' ? col.lng : 77.5946;
        const distanceKm = GeoService.calculateDistanceKm(uLat, uLng, cLat, cLng);
        return {
          ...col,
          distanceKm: distanceKm !== null ? distanceKm : 999
        };
      });

      // Sort nearest to farthest
      scored.sort((a, b) => a.distanceKm - b.distanceKm);

      return scored;
    }
  };

  window.GeoService = GeoService;
})(window);
