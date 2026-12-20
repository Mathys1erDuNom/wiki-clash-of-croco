// Fichier généré par build-data.mjs à partir de CLASH_OF_CROCO/src/data.ts et src/sprites.ts. Ne pas éditer à la main.
window.GAME = {
 "BUILDINGS": {
  "hq": {
   "name": "Hutte du Chef",
   "size": 3,
   "max": 1,
   "levels": [
    {
     "cost": {},
     "sec": 0,
     "hp": 1500
    },
    {
     "cost": {
      "gold": 800,
      "chicken": 800
     },
     "sec": 300,
     "hp": 2200
    },
    {
     "cost": {
      "gold": 8000,
      "chicken": 8000
     },
     "sec": 600,
     "hp": 3200
    },
    {
     "cost": {
      "gold": 13000,
      "chicken": 13000
     },
     "sec": 3600,
     "hp": 4500
    },
    {
     "cost": {
      "gold": 24000,
      "chicken": 24000
     },
     "sec": 7200,
     "hp": 6000
    }
   ]
  },
  "goldMine": {
   "name": "Mine d'or",
   "size": 2,
   "max": 4,
   "maxByHut": [
    1,
    2,
    3,
    4,
    4
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "res": "gold",
   "loot": true,
   "levels": [
    {
     "cost": {
      "chicken": 60
     },
     "sec": 30,
     "hp": 400,
     "perMin": 3,
     "cap": 200
    },
    {
     "cost": {
      "chicken": 200
     },
     "sec": 600,
     "hp": 550,
     "perMin": 6,
     "cap": 400
    },
    {
     "cost": {
      "chicken": 1000
     },
     "sec": 3600,
     "hp": 750,
     "perMin": 12,
     "cap": 800
    },
    {
     "cost": {
      "chicken": 2500
     },
     "sec": 7200,
     "hp": 950,
     "perMin": 24,
     "cap": 1600
    },
    {
     "cost": {
      "chicken": 4000
     },
     "sec": 14400,
     "hp": 1200,
     "perMin": 48,
     "cap": 3200
    }
   ]
  },
  "chickenFarm": {
   "name": "Élevage de poulets",
   "size": 2,
   "max": 4,
   "maxByHut": [
    1,
    2,
    3,
    4,
    4
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "res": "chicken",
   "loot": true,
   "levels": [
    {
     "cost": {
      "gold": 60
     },
     "sec": 30,
     "hp": 400,
     "perMin": 3,
     "cap": 200
    },
    {
     "cost": {
      "gold": 200
     },
     "sec": 600,
     "hp": 550,
     "perMin": 6,
     "cap": 400
    },
    {
     "cost": {
      "gold": 1000
     },
     "sec": 3600,
     "hp": 750,
     "perMin": 12,
     "cap": 800
    },
    {
     "cost": {
      "gold": 2500,
      "chicken": 300
     },
     "sec": 7200,
     "hp": 950,
     "perMin": 24,
     "cap": 1600
    },
    {
     "cost": {
      "gold": 4000,
      "chicken": 1000
     },
     "sec": 14400,
     "hp": 1200,
     "perMin": 48,
     "cap": 3200
    }
   ]
  },
  "emeraldMine": {
   "name": "Mine d'émeraude",
   "size": 2,
   "max": 2,
   "maxByHut": [
    0,
    0,
    0,
    0,
    1
   ],
   "maxLevelByHut": [
    0,
    0,
    0,
    0,
    2
   ],
   "hutRequired": 5,
   "res": "emerald",
   "loot": true,
   "levels": [
    {
     "cost": {
      "gold": 4000
     },
     "sec": 6,
     "hp": 500,
     "perMin": 2,
     "cap": 100
    },
    {
     "cost": {
      "gold": 8000
     },
     "sec": 600,
     "hp": 700,
     "perMin": 4,
     "cap": 200
    }
   ]
  },
  "goldStore": {
   "name": "Réserve d'or",
   "size": 2,
   "max": 3,
   "maxByHut": [
    1,
    2,
    2,
    3,
    3
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "store": "gold",
   "loot": true,
   "levels": [
    {
     "cost": {
      "gold": 150
     },
     "sec": 30,
     "hp": 900,
     "store": 1000
    },
    {
     "cost": {
      "gold": 600
     },
     "sec": 90,
     "hp": 1400,
     "store": 2500
    },
    {
     "cost": {
      "gold": 1800
     },
     "sec": 180,
     "hp": 2000,
     "store": 5000
    },
    {
     "cost": {
      "gold": 4000
     },
     "sec": 360,
     "hp": 2600,
     "store": 10000
    },
    {
     "cost": {
      "gold": 10000
     },
     "sec": 720,
     "hp": 3300,
     "store": 20000
    }
   ]
  },
  "chickenStore": {
   "name": "Réserve de poulets",
   "size": 2,
   "max": 3,
   "maxByHut": [
    1,
    2,
    3,
    4,
    4
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "store": "chicken",
   "loot": true,
   "levels": [
    {
     "cost": {
      "chicken": 150
     },
     "sec": 30,
     "hp": 900,
     "store": 1000
    },
    {
     "cost": {
      "chicken": 600
     },
     "sec": 90,
     "hp": 1400,
     "store": 2500
    },
    {
     "cost": {
      "chicken": 1800
     },
     "sec": 180,
     "hp": 2000,
     "store": 5000
    },
    {
     "cost": {
      "chicken": 4000
     },
     "sec": 360,
     "hp": 2600,
     "store": 10000
    },
    {
     "cost": {
      "chicken": 10000
     },
     "sec": 720,
     "hp": 3300,
     "store": 20000
    }
   ]
  },
  "emeraldStore": {
   "name": "Réserve d'émeraudes",
   "size": 2,
   "max": 2,
   "maxByHut": [
    0,
    0,
    0,
    0,
    1
   ],
   "maxLevelByHut": [
    0,
    0,
    0,
    0,
    2
   ],
   "hutRequired": 5,
   "store": "emerald",
   "loot": true,
   "levels": [
    {
     "cost": {
      "gold": 3000
     },
     "sec": 60,
     "hp": 900,
     "store": 500
    },
    {
     "cost": {
      "gold": 6000
     },
     "sec": 180,
     "hp": 1300,
     "store": 1000
    }
   ]
  },
  "barracks": {
   "name": "Caserne du marais",
   "size": 2,
   "max": 1,
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    4
   ],
   "trains": "ground",
   "levels": [
    {
     "cost": {
      "gold": 120
     },
     "sec": 20,
     "hp": 500
    },
    {
     "cost": {
      "gold": 500
     },
     "sec": 600,
     "hp": 700
    },
    {
     "cost": {
      "gold": 2000
     },
     "sec": 3600,
     "hp": 900
    },
    {
     "cost": {
      "gold": 5000
     },
     "sec": 7200,
     "hp": 1100
    }
   ]
  },
  "aerialBarracks": {
   "name": "Caserne aérienne",
   "size": 2,
   "max": 1,
   "hutRequired": 4,
   "maxLevelByHut": [
    0,
    0,
    0,
    2,
    3
   ],
   "trains": "air",
   "levels": [
    {
     "cost": {
      "gold": 1200
     },
     "sec": 600,
     "hp": 600
    },
    {
     "cost": {
      "gold": 2500
     },
     "sec": 3600,
     "hp": 800
    },
    {
     "cost": {
      "gold": 6000
     },
     "sec": 7200,
     "hp": 1000
    }
   ]
  },
  "necroBarracks": {
   "name": "Caserne des ombres",
   "size": 2,
   "max": 1,
   "maxByHut": [
    0,
    0,
    0,
    0,
    1
   ],
   "maxLevelByHut": [
    0,
    0,
    0,
    0,
    2
   ],
   "hutRequired": 5,
   "trains": "necro",
   "levels": [
    {
     "cost": {
      "gold": 10000,
      "emerald": 100
     },
     "sec": 7200,
     "hp": 600
    },
    {
     "cost": {
      "gold": 20000,
      "emerald": 300
     },
     "sec": 3600,
     "hp": 900
    }
   ]
  },
  "camp": {
   "name": "Camp des troupes",
   "size": 3,
   "max": 4,
   "maxByHut": [
    1,
    2,
    2,
    3,
    4
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "levels": [
    {
     "cost": {
      "gold": 100
     },
     "sec": 30,
     "hp": 400,
     "housing": 20
    },
    {
     "cost": {
      "gold": 850
     },
     "sec": 600,
     "hp": 550,
     "housing": 35
    },
    {
     "cost": {
      "gold": 1900
     },
     "sec": 3600,
     "hp": 700,
     "housing": 50
    },
    {
     "cost": {
      "gold": 3000
     },
     "sec": 7200,
     "hp": 850,
     "housing": 70
    },
    {
     "cost": {
      "gold": 4500
     },
     "sec": 14400,
     "hp": 1000,
     "housing": 100
    }
   ]
  },
  "lab": {
   "name": "Laboratoire",
   "size": 2,
   "max": 1,
   "hutRequired": 1,
   "lab": true,
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "levels": [
    {
     "cost": {
      "gold": 350
     },
     "sec": 30,
     "hp": 500
    },
    {
     "cost": {
      "gold": 800
     },
     "sec": 300,
     "hp": 700
    },
    {
     "cost": {
      "gold": 2200
     },
     "sec": 600,
     "hp": 900
    },
    {
     "cost": {
      "gold": 5000
     },
     "sec": 3600,
     "hp": 1100
    },
    {
     "cost": {
      "gold": 12000
     },
     "sec": 7200,
     "hp": 1300
    }
   ]
  },
  "workshop": {
   "name": "Atelier de l'ouvrier",
   "size": 2,
   "max": 3,
   "maxByHut": [
    1,
    1,
    2,
    2,
    3
   ],
   "hutRequired": 1,
   "workshop": true,
   "levels": [
    {
     "cost": {
      "gold": 100
     },
     "sec": 60,
     "hp": 450
    }
   ]
  },
  "cannon": {
   "name": "Canon à noix de coco",
   "size": 2,
   "max": 4,
   "maxByHut": [
    1,
    2,
    3,
    4,
    4
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "defense": true,
   "reload": 0.7,
   "levels": [
    {
     "cost": {
      "gold": 150
     },
     "sec": 30,
     "hp": 800,
     "dps": 70,
     "range": 6
    },
    {
     "cost": {
      "gold": 650
     },
     "sec": 300,
     "hp": 1100,
     "dps": 90,
     "range": 6
    },
    {
     "cost": {
      "gold": 1500
     },
     "sec": 3600,
     "hp": 1400,
     "dps": 130,
     "range": 6
    },
    {
     "cost": {
      "gold": 4000
     },
     "sec": 7200,
     "hp": 1700,
     "dps": 180,
     "range": 6
    },
    {
     "cost": {
      "gold": 7000
     },
     "sec": 14400,
     "hp": 2000,
     "dps": 240,
     "range": 6
    }
   ]
  },
  "mortar": {
   "name": "Mortier",
   "size": 2,
   "max": 2,
   "maxByHut": [
    0,
    0,
    1,
    2,
    2
   ],
   "maxLevelByHut": [
    0,
    0,
    2,
    4,
    5
   ],
   "hutRequired": 2,
   "defense": true,
   "splash": 1.5,
   "reload": 1,
   "levels": [
    {
     "cost": {
      "gold": 900
     },
     "sec": 600,
     "hp": 800,
     "dps": 90,
     "range": 17
    },
    {
     "cost": {
      "gold": 1900
     },
     "sec": 3600,
     "hp": 1100,
     "dps": 130,
     "range": 17
    },
    {
     "cost": {
      "gold": 3200
     },
     "sec": 7200,
     "hp": 1400,
     "dps": 170,
     "range": 17
    },
    {
     "cost": {
      "gold": 8500
     },
     "sec": 14400,
     "hp": 1700,
     "dps": 220,
     "range": 17
    },
    {
     "cost": {
      "gold": 13000
     },
     "sec": 28800,
     "hp": 2000,
     "dps": 270,
     "range": 17
    }
   ]
  },
  "sarbacaneTower": {
   "name": "Tour à sarbacanes",
   "size": 2,
   "max": 4,
   "maxByHut": [
    1,
    2,
    3,
    4,
    4
   ],
   "maxLevelByHut": [
    1,
    2,
    3,
    4,
    5
   ],
   "hutRequired": 2,
   "defense": true,
   "hitsAir": true,
   "levels": [
    {
     "cost": {
      "gold": 200
     },
     "sec": 25,
     "hp": 600,
     "dps": 60,
     "range": 11
    },
    {
     "cost": {
      "gold": 500
     },
     "sec": 200,
     "hp": 800,
     "dps": 80,
     "range": 11
    },
    {
     "cost": {
      "gold": 1800
     },
     "sec": 500,
     "hp": 1050,
     "dps": 110,
     "range": 11
    },
    {
     "cost": {
      "gold": 5000
     },
     "sec": 2800,
     "hp": 1300,
     "dps": 150,
     "range": 11
    },
    {
     "cost": {
      "gold": 10000
     },
     "sec": 5800,
     "hp": 1600,
     "dps": 200,
     "range": 11
    }
   ]
  },
  "airDefense": {
   "name": "Lance-harpons anti-air",
   "size": 2,
   "max": 2,
   "maxByHut": [
    0,
    0,
    1,
    2,
    2
   ],
   "maxLevelByHut": [
    0,
    0,
    2,
    4,
    5
   ],
   "hutRequired": 3,
   "defense": true,
   "hitsAir": true,
   "airOnly": true,
   "reload": 0.7,
   "levels": [
    {
     "cost": {
      "gold": 1000,
      "chicken": 100
     },
     "sec": 300,
     "hp": 650,
     "dps": 130,
     "range": 10
    },
    {
     "cost": {
      "gold": 1500,
      "chicken": 300
     },
     "sec": 900,
     "hp": 900,
     "dps": 190,
     "range": 10
    },
    {
     "cost": {
      "gold": 2500,
      "chicken": 700
     },
     "sec": 3600,
     "hp": 1150,
     "dps": 270,
     "range": 10
    },
    {
     "cost": {
      "gold": 5000,
      "chicken": 1200
     },
     "sec": 7200,
     "hp": 1400,
     "dps": 340,
     "range": 10
    },
    {
     "cost": {
      "gold": 11000,
      "chicken": 2000
     },
     "sec": 14400,
     "hp": 1700,
     "dps": 420,
     "range": 10
    }
   ]
  },
  "bombTower": {
   "name": "Tour à bombes",
   "size": 2,
   "max": 2,
   "maxByHut": [
    0,
    0,
    1,
    2,
    2
   ],
   "maxLevelByHut": [
    0,
    0,
    1,
    2,
    3
   ],
   "hutRequired": 3,
   "defense": true,
   "splash": 2,
   "reload": 1,
   "levels": [
    {
     "cost": {
      "gold": 1200,
      "chicken": 150
     },
     "sec": 60,
     "hp": 900,
     "dps": 90,
     "range": 6
    },
    {
     "cost": {
      "gold": 3100,
      "chicken": 400
     },
     "sec": 150,
     "hp": 1250,
     "dps": 160,
     "range": 6
    },
    {
     "cost": {
      "gold": 2600,
      "chicken": 900
     },
     "sec": 300,
     "hp": 1600,
     "dps": 230,
     "range": 6
    }
   ]
  }
 },
 "TROOPS": {
  "croco": {
   "name": "Croco Cogneur",
   "levels": [
    {
     "hp": 130,
     "dps": 30,
     "up": {
      "cost": {
       "chicken": 300
      },
      "sec": 60
     }
    },
    {
     "hp": 160,
     "dps": 40,
     "cost": {
      "chicken": 100
     },
     "up": {
      "cost": {
       "chicken": 900
      },
      "sec": 150
     }
    },
    {
     "hp": 200,
     "dps": 50,
     "cost": {
      "chicken": 150
     },
     "up": {
      "cost": {
       "chicken": 2700
      },
      "sec": 600
     }
    },
    {
     "hp": 240,
     "dps": 65,
     "cost": {
      "chicken": 200
     },
     "up": {
      "cost": {
       "chicken": 5100
      },
      "sec": 1800
     }
    },
    {
     "hp": 270,
     "dps": 85,
     "cost": {
      "chicken": 250
     },
     "up": {
      "cost": {
       "chicken": 12300
      },
      "sec": 3600
     }
    },
    {
     "hp": 250,
     "dps": 110,
     "cost": {
      "chicken": 300
     }
    }
   ],
   "range": 0.6,
   "hitEvery": 1,
   "speed": 1.1,
   "space": 4,
   "cost": {
    "chicken": 50
   },
   "trainSec": 12,
   "labRequired": {
    "2": 1,
    "3": 2,
    "4": 3,
    "5": 4,
    "6": 5
   }
  },
  "babyCroco": {
   "name": "Bébé Croco",
   "levels": [
    {
     "hp": 55,
     "dps": 13,
     "up": {
      "cost": {
       "chicken": 200
      },
      "sec": 60
     }
    },
    {
     "hp": 91,
     "dps": 23,
     "cost": {
      "chicken": 30
     },
     "up": {
      "cost": {
       "chicken": 700
      },
      "sec": 150
     }
    },
    {
     "hp": 119,
     "dps": 30,
     "cost": {
      "chicken": 45
     },
     "up": {
      "cost": {
       "chicken": 1700
      },
      "sec": 600
     }
    },
    {
     "hp": 155,
     "dps": 45,
     "cost": {
      "chicken": 60
     },
     "up": {
      "cost": {
       "chicken": 4100
      },
      "sec": 1800
     }
    },
    {
     "hp": 200,
     "dps": 65,
     "cost": {
      "chicken": 75
     },
     "up": {
      "cost": {
       "chicken": 8300
      },
      "sec": 3600
     }
    },
    {
     "hp": 260,
     "dps": 80,
     "cost": {
      "chicken": 90
     }
    }
   ],
   "range": 0.5,
   "hitEvery": 0.3,
   "speed": 2.8,
   "space": 1,
   "cost": {
    "chicken": 15
   },
   "trainSec": 4,
   "unlock": {
    "cost": {
     "chicken": 150
    },
    "sec": 90
   },
   "prefers": "resource",
   "labRequired": {
    "2": 1,
    "3": 2,
    "4": 3,
    "5": 4,
    "6": 5
   },
   "resourceBonus": 3
  },
  "crocoSarbacane": {
   "name": "Croco Sarbacane",
   "levels": [
    {
     "hp": 90,
     "dps": 35,
     "up": {
      "cost": {
       "chicken": 350
      },
      "sec": 60
     }
    },
    {
     "hp": 117,
     "dps": 45,
     "cost": {
      "chicken": 60
     },
     "up": {
      "cost": {
       "chicken": 950
      },
      "sec": 150
     }
    },
    {
     "hp": 153,
     "dps": 58,
     "cost": {
      "chicken": 90
     },
     "up": {
      "cost": {
       "chicken": 2200
      },
      "sec": 600
     }
    },
    {
     "hp": 200,
     "dps": 70,
     "cost": {
      "chicken": 120
     },
     "up": {
      "cost": {
       "chicken": 5300
      },
      "sec": 1800
     }
    },
    {
     "hp": 260,
     "dps": 88,
     "cost": {
      "chicken": 150
     },
     "up": {
      "cost": {
       "chicken": 14300
      },
      "sec": 3600
     }
    },
    {
     "hp": 330,
     "dps": 120,
     "cost": {
      "chicken": 180
     }
    }
   ],
   "range": 3,
   "hitEvery": 0.6,
   "speed": 1.6,
   "space": 3,
   "cost": {
    "chicken": 30
   },
   "trainSec": 8,
   "unlock": {
    "cost": {
     "chicken": 100
    },
    "sec": 60
   },
   "labRequired": {
    "2": 1,
    "3": 2,
    "4": 3,
    "5": 4,
    "6": 5
   }
  },
  "crocoLauncher": {
   "name": "Lanceur de croco explosif",
   "levels": [
    {
     "hp": 160,
     "dps": 80,
     "up": {
      "cost": {
       "chicken": 700
      },
      "sec": 60
     }
    },
    {
     "hp": 208,
     "dps": 93,
     "cost": {
      "chicken": 180
     },
     "up": {
      "cost": {
       "chicken": 1100
      },
      "sec": 600
     }
    },
    {
     "hp": 272,
     "dps": 108,
     "cost": {
      "chicken": 270
     },
     "up": {
      "cost": {
       "chicken": 2700
      },
      "sec": 1800
     }
    },
    {
     "hp": 350,
     "dps": 117,
     "cost": {
      "chicken": 360
     },
     "up": {
      "cost": {
       "chicken": 8100
      },
      "sec": 3600
     }
    },
    {
     "hp": 450,
     "dps": 130,
     "cost": {
      "chicken": 450
     }
    }
   ],
   "range": 5,
   "hitEvery": 2,
   "speed": 0.9,
   "space": 5,
   "cost": {
    "chicken": 90
   },
   "trainSec": 20,
   "unlock": {
    "cost": {
     "chicken": 1500
    },
    "sec": 180
   },
   "labRequired": {
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5
   },
   "barracksRequired": 2,
   "splash": 2
  },
  "fireCroco": {
   "name": "Cracheur de feu",
   "levels": [
    {
     "hp": 250,
     "dps": 85,
     "up": {
      "cost": {
       "chicken": 3000
      },
      "sec": 600
     }
    },
    {
     "hp": 316,
     "dps": 130,
     "cost": {
      "chicken": 440
     },
     "up": {
      "cost": {
       "chicken": 4500
      },
      "sec": 1700
     }
    },
    {
     "hp": 374,
     "dps": 180,
     "cost": {
      "chicken": 660
     },
     "up": {
      "cost": {
       "chicken": 8700
      },
      "sec": 3600
     }
    },
    {
     "hp": 480,
     "dps": 260,
     "cost": {
      "chicken": 880
     }
    }
   ],
   "range": 3,
   "hitEvery": 0.5,
   "speed": 1.3,
   "space": 10,
   "cost": {
    "chicken": 220
   },
   "trainSec": 35,
   "unlock": {
    "cost": {
     "chicken": 2000
    },
    "sec": 600
   },
   "labRequired": {
    "3": 2,
    "4": 3,
    "5": 4
   },
   "barracksRequired": 3,
   "prefers": "defense"
  },
  "colossus": {
   "name": "Croco Colosse",
   "levels": [
    {
     "hp": 1200,
     "dps": 30,
     "up": {
      "cost": {
       "chicken": 4000
      },
      "sec": 1060
     }
    },
    {
     "hp": 1560,
     "dps": 39,
     "cost": {
      "chicken": 600
     },
     "up": {
      "cost": {
       "chicken": 13000
      },
      "sec": 3600
     }
    },
    {
     "hp": 2040,
     "dps": 51,
     "cost": {
      "chicken": 900
     }
    }
   ],
   "range": 0.9,
   "hitEvery": 1.2,
   "speed": 0.6,
   "space": 20,
   "cost": {
    "chicken": 300
   },
   "trainSec": 6,
   "unlock": {
    "cost": {
     "chicken": 3000
    },
    "sec": 3600
   },
   "labRequired": {
    "4": 2,
    "5": 3
   },
   "barracksRequired": 4,
   "maxLevel": 3,
   "prefers": "defense"
  },
  "flyingCroco": {
   "name": "Croco volant bombardier",
   "levels": [
    {
     "hp": 500,
     "dps": 145,
     "up": {
      "cost": {
       "chicken": 3333
      },
      "sec": 600
     }
    },
    {
     "hp": 800,
     "dps": 220,
     "cost": {
      "chicken": 320
     },
     "up": {
      "cost": {
       "chicken": 6000
      },
      "sec": 1600
     }
    },
    {
     "hp": 1100,
     "dps": 310,
     "cost": {
      "chicken": 480
     }
    }
   ],
   "range": 0,
   "hitEvery": 0.3,
   "speed": 3.5,
   "space": 6,
   "cost": {
    "chicken": 160
   },
   "trainSec": 30,
   "unlock": {
    "cost": {
     "chicken": 2000
    },
    "sec": 1200
   },
   "labRequired": {
    "2": 4,
    "3": 5
   },
   "barracksRequired": 1,
   "splash": 1,
   "flying": true,
   "wanders": true
  },
  "healer": {
   "name": "Guérisseuse",
   "levels": [
    {
     "hp": 380,
     "dps": 0,
     "heal": 40,
     "up": {
      "cost": {
       "chicken": 2200
      },
      "sec": 600
     }
    },
    {
     "hp": 734,
     "dps": 0,
     "heal": 52,
     "cost": {
      "chicken": 360
     },
     "up": {
      "cost": {
       "chicken": 5000
      },
      "sec": 3600
     }
    },
    {
     "hp": 1206,
     "dps": 0,
     "heal": 68,
     "cost": {
      "chicken": 540
     }
    }
   ],
   "range": 4,
   "hitEvery": 1,
   "speed": 1.8,
   "space": 2,
   "cost": {
    "chicken": 180
   },
   "trainSec": 18,
   "unlock": {
    "cost": {
     "chicken": 1700
    },
    "sec": 600
   },
   "labRequired": {
    "2": 4,
    "3": 5
   },
   "barracksRequired": 2,
   "flying": true
  },
  "dragon": {
   "name": "Dragon crache-feu",
   "levels": [
    {
     "hp": 700,
     "dps": 250,
     "up": {
      "cost": {
       "chicken": 13000
      },
      "sec": 3600
     }
    },
    {
     "hp": 120,
     "dps": 370,
     "cost": {
      "chicken": 700
     }
    }
   ],
   "range": 3.5,
   "hitEvery": 0.6,
   "speed": 1.6,
   "space": 6,
   "cost": {
    "chicken": 350
   },
   "trainSec": 20,
   "unlock": {
    "cost": {
     "chicken": 8000
    },
    "sec": 1700
   },
   "labRequired": {},
   "barracksRequired": 3,
   "prefers": "defense",
   "flying": true
  },
  "whirlCroco": {
   "name": "Croco Tourbillon",
   "levels": [
    {
     "hp": 600,
     "dps": 170,
     "up": {
      "cost": {
       "emerald": 300
      },
      "sec": 3600
     }
    },
    {
     "hp": 780,
     "dps": 280,
     "cost": {
      "emerald": 20
     }
    }
   ],
   "range": 1.9,
   "hitEvery": 1,
   "speed": 3,
   "space": 5,
   "cost": {
    "emerald": 10
   },
   "trainSec": 2,
   "unlock": {
    "cost": {
     "emerald": 50
    },
    "sec": 3600
   },
   "labRequired": {
    "5": 2
   },
   "barracksRequired": 1,
   "maxLevel": 2,
   "splash": 2.2,
   "spins": true,
   "barracks": "necro"
  },
  "necromancer": {
   "name": "Croco Nécromancien",
   "levels": [
    {
     "hp": 260,
     "dps": 14,
     "up": {
      "cost": {
       "emerald": 480
      },
      "sec": 12000
     }
    },
    {
     "hp": 340,
     "dps": 18,
     "cost": {
      "emerald": 45
     }
    }
   ],
   "range": 4,
   "hitEvery": 1.5,
   "speed": 1,
   "space": 4,
   "cost": {
    "emerald": 35
   },
   "trainSec": 4,
   "unlock": {
    "cost": {
     "emerald": 100
    },
    "sec": 12
   },
   "labRequired": {
    "2": 5
   },
   "barracksRequired": 2,
   "barracks": "necro",
   "summons": {
    "kind": "skeleton",
    "every": 2.5,
    "count": 4,
    "max": 24
   },
   "unlockAfter": "whirlCroco"
  },
  "skeleton": {
   "name": "Squelette",
   "levels": [
    {
     "hp": 60,
     "dps": 20
    },
    {
     "hp": 90,
     "dps": 35
    }
   ],
   "range": 0.6,
   "hitEvery": 1,
   "speed": 1.4,
   "space": 0,
   "cost": {},
   "trainSec": 0,
   "labRequired": {},
   "summonOnly": true
  }
 },
 "RESOURCES": [
  "gold",
  "chicken",
  "emerald"
 ],
 "TRAIN_SPEEDUP_PER_LEVEL": 0.5,
 "SPRITES": {
  "b_hq": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"192\" height=\"224\" viewBox=\"0 0 192 224\"><defs><linearGradient id=\"r\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3b85a\"/><stop offset=\"1\" stop-color=\"#a8762c\"/></linearGradient><linearGradient id=\"w\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#9c6a3c\"/><stop offset=\"1\" stop-color=\"#6d4526\"/></linearGradient><linearGradient id=\"d\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8b6a44\"/><stop offset=\"1\" stop-color=\"#5a4026\"/></linearGradient></defs>\n    <ellipse cx=\"96\" cy=\"202\" rx=\"86\" ry=\"18\" fill=\"#000\" opacity=\".28\"/>\n    <rect x=\"14\" y=\"166\" width=\"164\" height=\"34\" rx=\"8\" fill=\"url(#d)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <line x1=\"40\" y1=\"168\" x2=\"40\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"66\" y1=\"168\" x2=\"66\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"92\" y1=\"168\" x2=\"92\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"118\" y1=\"168\" x2=\"118\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"144\" y1=\"168\" x2=\"144\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/>\n    <rect x=\"22\" y=\"196\" width=\"10\" height=\"20\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"160\" y=\"196\" width=\"10\" height=\"20\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"38\" y=\"104\" width=\"116\" height=\"68\" fill=\"url(#w)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <line x1=\"58\" y1=\"106\" x2=\"58\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/><line x1=\"78\" y1=\"106\" x2=\"78\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/><line x1=\"114\" y1=\"106\" x2=\"114\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/><line x1=\"134\" y1=\"106\" x2=\"134\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/>\n    <path d=\"M78 172 v-30 a18 18 0 0 1 36 0 v30 z\" fill=\"#2a1a10\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M10 112 L96 22 L182 112 Q96 126 10 112 z\" fill=\"url(#r)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 108 L96 30\" stroke=\"#a8762c\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M50 104 L96 36\" stroke=\"#a8762c\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M70 100 L96 42\" stroke=\"#a8762c\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M122 98 L96 30\" stroke=\"#a8762c\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M142 102 L96 36\" stroke=\"#a8762c\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M162 106 L96 42\" stroke=\"#a8762c\" stroke-width=\"3\" opacity=\".7\"/>\n    <path d=\"M10 112 q22 10 43 0 q22 10 43 0 q22 10 43 0 q22 10 43 0\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"4\"/>\n    <path d=\"M70 118 q26 -16 52 0 l18 4 q-6 8 -18 6 q-26 10 -52 -4 z\" fill=\"#4c9a3f\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"84\" cy=\"114\" r=\"5\" fill=\"#f5e663\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"114\" r=\"2\" fill=\"#2b1d14\"/><path d=\"M104 124 l3 5 l3 -5 l3 5 l3 -5 l3 5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><line x1=\"96\" y1=\"-6\" x2=\"96\" y2=\"42\" stroke=\"#2b1d14\" stroke-width=\"5\"/><line x1=\"96\" y1=\"-6\" x2=\"96\" y2=\"42\" stroke=\"#8a6238\" stroke-width=\"2.5\"/>\n    <path d=\"M98 -2 q14 -5 28 2 q-6 10 0 20 q-14 -6 -28 -2 z\" fill=\"#2f9c55\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M105 10 l12 -4 l0 8 z\" fill=\"#f5e663\"/></svg>",
  "g_hq": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"192\" height=\"224\" viewBox=\"0 0 192 224\"><defs><linearGradient id=\"r\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7a5a8a\"/><stop offset=\"1\" stop-color=\"#3f2c4e\"/></linearGradient><linearGradient id=\"w\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#6e5038\"/><stop offset=\"1\" stop-color=\"#4a3424\"/></linearGradient><linearGradient id=\"d\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8b6a44\"/><stop offset=\"1\" stop-color=\"#5a4026\"/></linearGradient></defs>\n    <ellipse cx=\"96\" cy=\"202\" rx=\"86\" ry=\"18\" fill=\"#000\" opacity=\".28\"/>\n    <rect x=\"14\" y=\"166\" width=\"164\" height=\"34\" rx=\"8\" fill=\"url(#d)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <line x1=\"40\" y1=\"168\" x2=\"40\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"66\" y1=\"168\" x2=\"66\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"92\" y1=\"168\" x2=\"92\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"118\" y1=\"168\" x2=\"118\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"144\" y1=\"168\" x2=\"144\" y2=\"198\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/>\n    <rect x=\"22\" y=\"196\" width=\"10\" height=\"20\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"160\" y=\"196\" width=\"10\" height=\"20\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"38\" y=\"104\" width=\"116\" height=\"68\" fill=\"url(#w)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <line x1=\"58\" y1=\"106\" x2=\"58\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/><line x1=\"78\" y1=\"106\" x2=\"78\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/><line x1=\"114\" y1=\"106\" x2=\"114\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/><line x1=\"134\" y1=\"106\" x2=\"134\" y2=\"170\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".45\"/>\n    <path d=\"M78 172 v-30 a18 18 0 0 1 36 0 v30 z\" fill=\"#2a1a10\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M10 112 L96 22 L182 112 Q96 126 10 112 z\" fill=\"url(#r)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 108 L96 30\" stroke=\"#3f2c4e\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M50 104 L96 36\" stroke=\"#3f2c4e\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M70 100 L96 42\" stroke=\"#3f2c4e\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M122 98 L96 30\" stroke=\"#3f2c4e\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M142 102 L96 36\" stroke=\"#3f2c4e\" stroke-width=\"3\" opacity=\".7\"/><path d=\"M162 106 L96 42\" stroke=\"#3f2c4e\" stroke-width=\"3\" opacity=\".7\"/>\n    <path d=\"M10 112 q22 10 43 0 q22 10 43 0 q22 10 43 0 q22 10 43 0\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"4\"/>\n    <circle cx=\"96\" cy=\"118\" r=\"13\" fill=\"#efe6cc\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"91\" cy=\"116\" r=\"3\" fill=\"#2b1d14\"/><circle cx=\"101\" cy=\"116\" r=\"3\" fill=\"#2b1d14\"/><path d=\"M90 126h12\" stroke=\"#2b1d14\" stroke-width=\"3\"/><line x1=\"96\" y1=\"-6\" x2=\"96\" y2=\"42\" stroke=\"#2b1d14\" stroke-width=\"5\"/><line x1=\"96\" y1=\"-6\" x2=\"96\" y2=\"42\" stroke=\"#8a6238\" stroke-width=\"2.5\"/>\n    <path d=\"M98 -2 q14 -5 28 2 q-6 10 0 20 q-14 -6 -28 -2 z\" fill=\"#b3262a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"113\" cy=\"9\" r=\"5\" fill=\"#f1ead2\"/><rect x=\"110\" y=\"12\" width=\"6\" height=\"4\" fill=\"#f1ead2\"/></svg>",
  "b_goldMine": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a3a3a3\"/><stop offset=\"1\" stop-color=\"#5c5c5c\"/></linearGradient><linearGradient id=\"m\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffe680\"/><stop offset=\"1\" stop-color=\"#d39b14\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"140\" rx=\"58\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M8 140 Q10 70 46 52 Q70 30 96 54 Q124 76 120 140 z\" fill=\"url(#k)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 80 l10 -8 M92 70 l10 8 M104 100 l8 2\" stroke=\"#3d3d3d\" stroke-width=\"3\"/>\n    <path d=\"M40 140 v-40 a24 24 0 0 1 48 0 v40 z\" fill=\"#1e140d\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M36 140 v-44 M92 140 v-44 M32 96 h64\" stroke=\"#8b5e34\" stroke-width=\"8\"/><path d=\"M36 140 v-44 M92 140 v-44 M32 96 h64\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".6\"/>\n    <path d=\"M58 124 h44 l-6 18 h-32 z\" fill=\"#6d4a2a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"144\" r=\"5\" fill=\"#333\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"94\" cy=\"144\" r=\"5\" fill=\"#333\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"70\" cy=\"120\" r=\"7\" fill=\"url(#m)\" stroke=\"#2b1d14\" stroke-width=\"2.5\"/><circle cx=\"84\" cy=\"116\" r=\"8\" fill=\"url(#m)\" stroke=\"#2b1d14\" stroke-width=\"2.5\"/><circle cx=\"95\" cy=\"121\" r=\"6\" fill=\"url(#m)\" stroke=\"#2b1d14\" stroke-width=\"2.5\"/>\n    <path d=\"M24 104 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z M100 62 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z\" fill=\"#fff6b0\"/></svg>",
  "g_goldMine": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a3a3a3\"/><stop offset=\"1\" stop-color=\"#5c5c5c\"/></linearGradient><linearGradient id=\"m\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffe680\"/><stop offset=\"1\" stop-color=\"#d39b14\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"140\" rx=\"58\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M8 140 Q10 70 46 52 Q70 30 96 54 Q124 76 120 140 z\" fill=\"url(#k)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 80 l10 -8 M92 70 l10 8 M104 100 l8 2\" stroke=\"#3d3d3d\" stroke-width=\"3\"/>\n    <path d=\"M40 140 v-40 a24 24 0 0 1 48 0 v40 z\" fill=\"#1e140d\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M36 140 v-44 M92 140 v-44 M32 96 h64\" stroke=\"#8b5e34\" stroke-width=\"8\"/><path d=\"M36 140 v-44 M92 140 v-44 M32 96 h64\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".6\"/>\n    <path d=\"M58 124 h44 l-6 18 h-32 z\" fill=\"#6d4a2a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"144\" r=\"5\" fill=\"#333\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"94\" cy=\"144\" r=\"5\" fill=\"#333\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"70\" cy=\"120\" r=\"7\" fill=\"url(#m)\" stroke=\"#2b1d14\" stroke-width=\"2.5\"/><circle cx=\"84\" cy=\"116\" r=\"8\" fill=\"url(#m)\" stroke=\"#2b1d14\" stroke-width=\"2.5\"/><circle cx=\"95\" cy=\"121\" r=\"6\" fill=\"url(#m)\" stroke=\"#2b1d14\" stroke-width=\"2.5\"/>\n    <path d=\"M24 104 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z M100 62 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z\" fill=\"#fff6b0\"/></svg>",
  "b_chickenFarm": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"w\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#b08050\"/><stop offset=\"1\" stop-color=\"#7a5030\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"140\" rx=\"58\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <ellipse cx=\"64\" cy=\"124\" rx=\"56\" ry=\"20\" fill=\"#8a6a3c\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"28\" y=\"62\" width=\"72\" height=\"56\" rx=\"4\" fill=\"url(#w)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M18 66 L64 26 L110 66 z\" fill=\"#9c3a2a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"54\" y=\"86\" width=\"20\" height=\"32\" rx=\"3\" fill=\"#2b1d14\"/>\n    <ellipse cx=\"34\" cy=\"120\" rx=\"12\" ry=\"9\" fill=\"#f4f0e6\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 112 q2 -5 4 0 q2 -4 4 1\" fill=\"#d42a2a\"/>\n    <ellipse cx=\"100\" cy=\"118\" rx=\"12\" ry=\"9\" fill=\"#f4f0e6\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M96 110 q2 -5 4 0 q2 -4 4 1\" fill=\"#d42a2a\"/></svg>",
  "g_chickenFarm": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"w\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#b08050\"/><stop offset=\"1\" stop-color=\"#7a5030\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"140\" rx=\"58\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <ellipse cx=\"64\" cy=\"124\" rx=\"56\" ry=\"20\" fill=\"#8a6a3c\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"28\" y=\"62\" width=\"72\" height=\"56\" rx=\"4\" fill=\"url(#w)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M18 66 L64 26 L110 66 z\" fill=\"#9c3a2a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"54\" y=\"86\" width=\"20\" height=\"32\" rx=\"3\" fill=\"#2b1d14\"/>\n    <ellipse cx=\"34\" cy=\"120\" rx=\"12\" ry=\"9\" fill=\"#f4f0e6\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 112 q2 -5 4 0 q2 -4 4 1\" fill=\"#d42a2a\"/>\n    <ellipse cx=\"100\" cy=\"118\" rx=\"12\" ry=\"9\" fill=\"#f4f0e6\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M96 110 q2 -5 4 0 q2 -4 4 1\" fill=\"#d42a2a\"/></svg>",
  "b_goldStore": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"20\" y=\"70\" width=\"88\" height=\"62\" rx=\"6\" fill=\"#9a958a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 74 Q64 20 116 74 z\" fill=\"#8a5a2e\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"98\" width=\"28\" height=\"34\" rx=\"3\" fill=\"#2b1d14\"/><circle cx=\"40\" cy=\"120\" r=\"7\" fill=\"#f2c230\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"56\" cy=\"124\" r=\"7\" fill=\"#f2c230\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"120\" r=\"7\" fill=\"#f2c230\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"112\" r=\"7\" fill=\"#f2c230\" stroke=\"#2b1d14\" stroke-width=\"2\"/></svg>",
  "b_chickenStore": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"22\" y=\"72\" width=\"84\" height=\"66\" rx=\"4\" fill=\"#8a5a30\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 76 L64 34 L116 76 z\" fill=\"#c9443a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"98\" rx=\"14\" ry=\"18\" fill=\"#f4f0e6\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"112\" width=\"48\" height=\"26\" rx=\"3\" fill=\"#e8c86a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_barracks": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"142\" rx=\"60\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M10 140 L64 36 L118 140 z\" fill=\"#6f9e48\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M36 112 L92 112 M24 130 L104 130\" stroke=\"#e8d9a0\" stroke-width=\"7\"/>\n    <path d=\"M50 140 Q64 98 78 140 z\" fill=\"#22160e\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"58\" cy=\"122\" r=\"3\" fill=\"#f5e663\"/><circle cx=\"70\" cy=\"122\" r=\"3\" fill=\"#f5e663\"/>\n    <path d=\"M14 96 L44 22 M114 96 L84 22\" stroke=\"#5a4026\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M40 16 l4 -12 l4 12 z M84 16 l4 -12 l4 12 z\" fill=\"#ccc\" stroke=\"#2b1d14\" stroke-width=\"2\"/>\n    <line x1=\"64\" y1=\"0\" x2=\"64\" y2=\"48\" stroke=\"#2b1d14\" stroke-width=\"5\"/><line x1=\"64\" y1=\"0\" x2=\"64\" y2=\"48\" stroke=\"#8a6238\" stroke-width=\"2.5\"/>\n    <path d=\"M66 4 q14 -5 28 2 q-6 10 0 20 q-14 -6 -28 -2 z\" fill=\"#2f9c55\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M73 16 l12 -4 l0 8 z\" fill=\"#f5e663\"/></svg>",
  "g_barracks": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"142\" rx=\"60\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M10 140 L64 36 L118 140 z\" fill=\"#8a5a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M36 112 L92 112 M24 130 L104 130\" stroke=\"#b3262a\" stroke-width=\"7\"/>\n    <path d=\"M50 140 Q64 98 78 140 z\" fill=\"#22160e\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"58\" cy=\"122\" r=\"3\" fill=\"#f5e663\"/><circle cx=\"70\" cy=\"122\" r=\"3\" fill=\"#f5e663\"/>\n    <path d=\"M14 96 L44 22 M114 96 L84 22\" stroke=\"#5a4026\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M40 16 l4 -12 l4 12 z M84 16 l4 -12 l4 12 z\" fill=\"#ccc\" stroke=\"#2b1d14\" stroke-width=\"2\"/>\n    <line x1=\"64\" y1=\"0\" x2=\"64\" y2=\"48\" stroke=\"#2b1d14\" stroke-width=\"5\"/><line x1=\"64\" y1=\"0\" x2=\"64\" y2=\"48\" stroke=\"#8a6238\" stroke-width=\"2.5\"/>\n    <path d=\"M66 4 q14 -5 28 2 q-6 10 0 20 q-14 -6 -28 -2 z\" fill=\"#b3262a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"81\" cy=\"15\" r=\"5\" fill=\"#f1ead2\"/><rect x=\"78\" y=\"18\" width=\"6\" height=\"4\" fill=\"#f1ead2\"/></svg>",
  "b_camp": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><ellipse cx=\"64\" cy=\"128\" rx=\"56\" ry=\"18\" fill=\"#8a6a42\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M14 120 L40 66 L66 120 z\" fill=\"#6f9e48\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 120 L40 96 L46 120 z\" fill=\"#1d150e\"/>\n  <rect x=\"62\" y=\"122\" width=\"40\" height=\"10\" rx=\"5\" fill=\"#8b6a44\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M74 124 Q82 92 92 124 z\" fill=\"#ff8a20\" stroke=\"#2b1d14\" stroke-width=\"3\"/><path d=\"M79 124 Q83 106 87 124 z\" fill=\"#ffe060\"/>\n  <path d=\"M100 118 Q90 110 96 100 L108 96 Q114 100 112 108 z\" fill=\"#4c9a3f\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"102\" cy=\"102\" r=\"3\" fill=\"#f5e663\"/></svg>",
  "b_cannon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"s\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b0a894\"/><stop offset=\"1\" stop-color=\"#6e6656\"/></linearGradient><linearGradient id=\"i\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#5b5b66\"/><stop offset=\"1\" stop-color=\"#16161c\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"142\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M14 104 v26 a50 16 0 0 0 100 0 v-26\" fill=\"url(#s)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"64\" cy=\"104\" rx=\"50\" ry=\"16\" fill=\"#b0a894\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 112 v12 M52 118 v14 M76 118 v14 M98 112 v12\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/>\n    <path d=\"M36 108 L50 78 L80 78 L94 108 z\" fill=\"#7a5430\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <g transform=\"rotate(-35 64 86)\"><rect x=\"40\" y=\"72\" width=\"70\" height=\"28\" rx=\"12\" fill=\"url(#i)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"104\" y=\"68\" width=\"12\" height=\"36\" rx=\"5\" fill=\"#3a3a44\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 78 h40\" stroke=\"#9a9aaa\" stroke-width=\"3\" opacity=\".6\"/></g>\n    <circle cx=\"44\" cy=\"98\" r=\"10\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"84\" cy=\"98\" r=\"10\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"104\" cy=\"132\" r=\"8\" fill=\"#7a4a24\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"116\" cy=\"136\" r=\"7\" fill=\"#7a4a24\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"124\" r=\"7\" fill=\"#8b5a2b\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "g_cannon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"s\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a7f73\"/><stop offset=\"1\" stop-color=\"#4f463d\"/></linearGradient><linearGradient id=\"i\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#5b5b66\"/><stop offset=\"1\" stop-color=\"#16161c\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"142\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M14 104 v26 a50 16 0 0 0 100 0 v-26\" fill=\"url(#s)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"64\" cy=\"104\" rx=\"50\" ry=\"16\" fill=\"#8a7f73\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 112 v12 M52 118 v14 M76 118 v14 M98 112 v12\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/>\n    <path d=\"M36 108 L50 78 L80 78 L94 108 z\" fill=\"#7a5430\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <g transform=\"rotate(-35 64 86)\"><rect x=\"40\" y=\"72\" width=\"70\" height=\"28\" rx=\"12\" fill=\"url(#i)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"104\" y=\"68\" width=\"12\" height=\"36\" rx=\"5\" fill=\"#3a3a44\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 78 h40\" stroke=\"#9a9aaa\" stroke-width=\"3\" opacity=\".6\"/></g>\n    <circle cx=\"44\" cy=\"98\" r=\"10\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"84\" cy=\"98\" r=\"10\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"104\" cy=\"132\" r=\"8\" fill=\"#7a4a24\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"116\" cy=\"136\" r=\"7\" fill=\"#7a4a24\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"124\" r=\"7\" fill=\"#8b5a2b\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_mortar": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"s\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b0a894\"/><stop offset=\"1\" stop-color=\"#6e6656\"/></linearGradient><linearGradient id=\"i\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#5b5b66\"/><stop offset=\"1\" stop-color=\"#16161c\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"142\" rx=\"52\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M18 110 v22 a46 14 0 0 0 92 0 v-22\" fill=\"url(#s)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"64\" cy=\"110\" rx=\"46\" ry=\"14\" fill=\"#b0a894\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M40 104 L88 104 L82 122 L46 122 z\" fill=\"#7a5430\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <g transform=\"rotate(-25 64 104)\"><rect x=\"56\" y=\"34\" width=\"18\" height=\"72\" rx=\"8\" fill=\"url(#i)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"65\" cy=\"34\" rx=\"9\" ry=\"4\" fill=\"#23232e\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>\n    <circle cx=\"36\" cy=\"134\" r=\"6\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"96\" cy=\"134\" r=\"6\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "g_mortar": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><defs><linearGradient id=\"s\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a7f73\"/><stop offset=\"1\" stop-color=\"#4f463d\"/></linearGradient><linearGradient id=\"i\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#5b5b66\"/><stop offset=\"1\" stop-color=\"#16161c\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"142\" rx=\"52\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M18 110 v22 a46 14 0 0 0 92 0 v-22\" fill=\"url(#s)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"64\" cy=\"110\" rx=\"46\" ry=\"14\" fill=\"#8a7f73\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M40 104 L88 104 L82 122 L46 122 z\" fill=\"#7a5430\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <g transform=\"rotate(-25 64 104)\"><rect x=\"56\" y=\"34\" width=\"18\" height=\"72\" rx=\"8\" fill=\"url(#i)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"65\" cy=\"34\" rx=\"9\" ry=\"4\" fill=\"#23232e\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>\n    <circle cx=\"36\" cy=\"134\" r=\"6\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"96\" cy=\"134\" r=\"6\" fill=\"#4a4a52\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_airDefense": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"142\" rx=\"54\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><path d=\"M18 112 v20 a46 14 0 0 0 92 0 v-20\" fill=\"#9a958a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"112\" rx=\"46\" ry=\"14\" fill=\"#b0aa9a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"54\" y=\"80\" width=\"20\" height=\"34\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 96 L96 30\" stroke=\"#7a5430\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M64 96 L96 30\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/>\n    <path d=\"M58 40 Q90 20 116 50\" fill=\"none\" stroke=\"#7a5430\" stroke-width=\"7\"/><path d=\"M58 40 L116 50\" stroke=\"#f1ead2\" stroke-width=\"2\"/>\n    <path d=\"M70 86 L104 14\" stroke=\"#8b5a2b\" stroke-width=\"5\"/><path d=\"M104 14 l-10 6 l8 6 z\" fill=\"#ddd\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"24\" y1=\"66\" x2=\"24\" y2=\"114\" stroke=\"#2b1d14\" stroke-width=\"5\"/><line x1=\"24\" y1=\"66\" x2=\"24\" y2=\"114\" stroke=\"#8a6238\" stroke-width=\"2.5\"/>\n    <path d=\"M26 70 q14 -5 28 2 q-6 10 0 20 q-14 -6 -28 -2 z\" fill=\"#2f9c55\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 82 l12 -4 l0 8 z\" fill=\"#f5e663\"/></svg>",
  "g_airDefense": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"142\" rx=\"54\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><path d=\"M18 112 v20 a46 14 0 0 0 92 0 v-20\" fill=\"#7a6a5a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"112\" rx=\"46\" ry=\"14\" fill=\"#8a7a6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"54\" y=\"80\" width=\"20\" height=\"34\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 96 L96 30\" stroke=\"#7a5430\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M64 96 L96 30\" stroke=\"#2b1d14\" stroke-width=\"2\" opacity=\".5\"/>\n    <path d=\"M58 40 Q90 20 116 50\" fill=\"none\" stroke=\"#7a5430\" stroke-width=\"7\"/><path d=\"M58 40 L116 50\" stroke=\"#f1ead2\" stroke-width=\"2\"/>\n    <path d=\"M70 86 L104 14\" stroke=\"#8b5a2b\" stroke-width=\"5\"/><path d=\"M104 14 l-10 6 l8 6 z\" fill=\"#ddd\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"24\" y1=\"66\" x2=\"24\" y2=\"114\" stroke=\"#2b1d14\" stroke-width=\"5\"/><line x1=\"24\" y1=\"66\" x2=\"24\" y2=\"114\" stroke=\"#8a6238\" stroke-width=\"2.5\"/>\n    <path d=\"M26 70 q14 -5 28 2 q-6 10 0 20 q-14 -6 -28 -2 z\" fill=\"#b3262a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"81\" r=\"5\" fill=\"#f1ead2\"/><rect x=\"38\" y=\"84\" width=\"6\" height=\"4\" fill=\"#f1ead2\"/></svg>",
  "b_sarbacaneTower": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"192\" viewBox=\"0 0 128 192\"><defs><linearGradient id=\"r\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6fb34a\"/><stop offset=\"1\" stop-color=\"#3a7a2a\"/></linearGradient><linearGradient id=\"l\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#c8944a\"/><stop offset=\"1\" stop-color=\"#8a5a2a\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"176\" rx=\"50\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M30 176 L46 70 M98 176 L82 70 M52 176 L56 70 M76 176 L72 70\" stroke=\"url(#l)\" stroke-width=\"9\"/>\n    <path d=\"M36 140 L92 140 M40 110 L88 110\" stroke=\"#6b5426\" stroke-width=\"5\"/>\n    <rect x=\"26\" y=\"62\" width=\"76\" height=\"16\" rx=\"3\" fill=\"#a8743a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M16 46 L64 8 L112 46 Q64 54 16 46 z\" fill=\"url(#r)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"64\" cy=\"56\" rx=\"22\" ry=\"14\" fill=\"#7cc24a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M44 58 h20 M56 52 h14\" stroke=\"#f0e0a0\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <circle cx=\"58\" cy=\"50\" r=\"3.5\" fill=\"#fff\"/><circle cx=\"58\" cy=\"50\" r=\"1.8\" fill=\"#2b1d14\"/>\n    <path d=\"M70 56 L122 36\" stroke=\"#c8944a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M70 56 L122 36\" stroke=\"#5ea83a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4 10\"/></svg>",
  "g_sarbacaneTower": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"192\" viewBox=\"0 0 128 192\"><defs><linearGradient id=\"r\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6e4f78\"/><stop offset=\"1\" stop-color=\"#3a2844\"/></linearGradient><linearGradient id=\"l\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#c8944a\"/><stop offset=\"1\" stop-color=\"#8a5a2a\"/></linearGradient></defs>\n    <ellipse cx=\"64\" cy=\"176\" rx=\"50\" ry=\"14\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M30 176 L46 70 M98 176 L82 70 M52 176 L56 70 M76 176 L72 70\" stroke=\"url(#l)\" stroke-width=\"9\"/>\n    <path d=\"M36 140 L92 140 M40 110 L88 110\" stroke=\"#6b5426\" stroke-width=\"5\"/>\n    <rect x=\"26\" y=\"62\" width=\"76\" height=\"16\" rx=\"3\" fill=\"#a8743a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M16 46 L64 8 L112 46 Q64 54 16 46 z\" fill=\"url(#r)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"64\" cy=\"56\" rx=\"22\" ry=\"14\" fill=\"#5a3f7a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M44 58 h20 M56 52 h14\" stroke=\"#f0e0a0\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <circle cx=\"58\" cy=\"50\" r=\"3.5\" fill=\"#fff\"/><circle cx=\"58\" cy=\"50\" r=\"1.8\" fill=\"#2b1d14\"/>\n    <path d=\"M70 56 L122 36\" stroke=\"#c8944a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M70 56 L122 36\" stroke=\"#5ea83a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4 10\"/></svg>",
  "b_lab": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"22\" y=\"74\" width=\"84\" height=\"68\" rx=\"4\" fill=\"#8a8478\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 78 L64 34 L114 78 z\" fill=\"#6a3a8a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"104\" width=\"20\" height=\"38\" rx=\"3\" fill=\"#2b1d14\"/><path d=\"M64 34 L64 14\" stroke=\"#b87333\" stroke-width=\"4\"/><circle cx=\"64\" cy=\"12\" r=\"6\" fill=\"#7dff6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"84\" width=\"14\" height=\"22\" fill=\"#cfe6f0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"80\" r=\"8\" fill=\"#7dff6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"86\" y=\"84\" width=\"14\" height=\"22\" fill=\"#cfe6f0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"93\" cy=\"80\" r=\"8\" fill=\"#f0a0ff\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_necroBarracks": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"146\" rx=\"58\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"22\" y=\"80\" width=\"84\" height=\"62\" rx=\"4\" fill=\"#3a2f48\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 84 Q64 50 92 84\" fill=\"none\" stroke=\"#e8dcc0\" stroke-width=\"7\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"106\" width=\"20\" height=\"36\" rx=\"10\" fill=\"#22160e\"/><path d=\"M64 28 L80 46 L64 62 L48 46 z\" fill=\"#3ddc84\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 28 L64 62 M48 46 L80 46\" stroke=\"#c8ffe0\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"92\" r=\"6\" fill=\"#e8dcc0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"112\" cy=\"92\" r=\"6\" fill=\"#e8dcc0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"54\" r=\"5\" fill=\"#b060ff\"/><circle cx=\"104\" cy=\"60\" r=\"4\" fill=\"#b060ff\"/></svg>",
  "t_necromancer": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"72\" height=\"72\" viewBox=\"0 0 72 72\"><ellipse cx=\"36\" cy=\"66\" rx=\"22\" ry=\"5\" fill=\"#000\" opacity=\".28\"/><path d=\"M22 30 L36 16 L50 30 L50 62 L22 62 z\" fill=\"#5a2a7a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"36\" cy=\"38\" rx=\"11\" ry=\"9\" fill=\"#7a8a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M58 14 L60 60\" stroke=\"#6d4526\" stroke-width=\"3\"/><circle cx=\"58\" cy=\"12\" r=\"6\" fill=\"#e8dcc0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"34\" r=\"6\" fill=\"#b060ff\"/></svg>",
  "i_emerald": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><path d=\"M16 3 L28 12 L16 29 L4 12 z\" fill=\"#3ddc84\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M4 12 H28 M11 12 L16 3 L21 12\" stroke=\"#c8ffe0\" stroke-width=\"1.2\" fill=\"none\"/></svg>",
  "b_emeraldMine": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><ellipse cx=\"64\" cy=\"118\" rx=\"44\" ry=\"18\" fill=\"#6a6a64\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"116\" rx=\"26\" ry=\"9\" fill=\"#2e3238\"/><path d=\"M40 110 L40 40 M88 110 L88 40\" stroke=\"#5a5f66\" stroke-width=\"7\"/><rect x=\"32\" y=\"36\" width=\"64\" height=\"8\" fill=\"#5a5f66\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 44 L64 100\" stroke=\"#b8b8c0\" stroke-width=\"5\"/><path d=\"M52 100 L64 122 L76 100 z\" fill=\"#b8b8c0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"30\" r=\"10\" fill=\"none\" stroke=\"#6d4526\" stroke-width=\"5\"/><path d=\"M94 86 L104 70 L110 90 z\" fill=\"#3ddc84\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 104 L30 80 L38 106 z\" fill=\"#5ee89a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_emeraldStore": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"22\" y=\"74\" width=\"84\" height=\"66\" rx=\"5\" fill=\"#8a8478\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 78 L64 36 L114 78 z\" fill=\"#2f7a4a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"104\" width=\"20\" height=\"36\" rx=\"3\" fill=\"#2b1d14\"/><circle cx=\"36\" cy=\"96\" r=\"7\" fill=\"#3ddc84\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"92\" cy=\"96\" r=\"7\" fill=\"#3ddc84\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"58\" r=\"6\" fill=\"#5ee89a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_workshop": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"140\" rx=\"50\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"24\" y=\"80\" width=\"80\" height=\"54\" rx=\"4\" fill=\"#8b6a44\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 84 L64 40 L112 84 z\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"106\" width=\"20\" height=\"28\" rx=\"3\" fill=\"#2b1d14\"/><rect x=\"84\" y=\"50\" width=\"8\" height=\"44\" fill=\"#5a4026\"/><rect x=\"76\" y=\"46\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#9a9a9a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "b_bombTower": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"142\" rx=\"50\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"36\" y=\"60\" width=\"56\" height=\"82\" rx=\"6\" fill=\"#9a9486\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"50\" width=\"68\" height=\"14\" rx=\"3\" fill=\"#6d4526\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"40\" r=\"10\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"36\" r=\"9\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"22\" r=\"8\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"100\" width=\"20\" height=\"30\" rx=\"3\" fill=\"#2b1d14\"/><path d=\"M44 74 h10 M74 74 h10\" stroke=\"#2b1d14\" stroke-width=\"4\"/></svg>",
  "b_aerialBarracks": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"146\" rx=\"56\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><path d=\"M30 136 L30 96 M98 136 L98 96 M30 112 L98 112\" stroke=\"#6b5426\" stroke-width=\"5\"/><rect x=\"26\" y=\"94\" width=\"76\" height=\"8\" fill=\"#8b6a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"58\" width=\"52\" height=\"38\" rx=\"3\" fill=\"#4a7a6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 60 L64 30 L102 60 z\" fill=\"#2f5a8a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 44 Q26 36 40 46 L36 52 Q20 48 10 44 z M118 44 Q102 36 88 46 L92 52 Q108 48 118 44 z\" fill=\"#e8d9a0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"56\" y=\"74\" width=\"16\" height=\"22\" fill=\"#22160e\"/></svg>",
  "g_bombTower": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"128\" height=\"160\" viewBox=\"0 0 128 160\"><ellipse cx=\"64\" cy=\"142\" rx=\"50\" ry=\"14\" fill=\"#000\" opacity=\".28\"/><rect x=\"36\" y=\"60\" width=\"56\" height=\"82\" rx=\"6\" fill=\"#5a4a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"50\" width=\"68\" height=\"14\" rx=\"3\" fill=\"#3a2a1a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"40\" r=\"10\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"36\" r=\"9\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"22\" r=\"8\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"100\" width=\"20\" height=\"30\" rx=\"3\" fill=\"#2b1d14\"/><path d=\"M44 74 h10 M74 74 h10\" stroke=\"#2b1d14\" stroke-width=\"4\"/></svg>",
  "t_croco": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><defs><linearGradient id=\"c\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6cc25a\"/><stop offset=\"1\" stop-color=\"#2f7a2c\"/></linearGradient></defs>\n    <ellipse cx=\"40\" cy=\"72\" rx=\"24\" ry=\"6\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M24 52 Q2 58 4 72 Q14 62 28 62 z\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"26\" y=\"58\" width=\"10\" height=\"14\" rx=\"3\" fill=\"#3f8f3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"58\" width=\"10\" height=\"14\" rx=\"3\" fill=\"#3f8f3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"38\" cy=\"46\" rx=\"18\" ry=\"20\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"42\" cy=\"50\" rx=\"10\" ry=\"12\" fill=\"#e8e0a8\"/><path d=\"M34 46 h16 M34 54 h16\" stroke=\"#c8bf80\" stroke-width=\"2\"/>\n    <rect x=\"22\" y=\"52\" width=\"34\" height=\"6\" fill=\"#7a4a24\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M30 26 Q40 14 54 20 L76 24 Q78 32 70 34 L46 36 Q32 38 30 26 z\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M52 34 l3 -4 l3 4 l3 -4 l3 4 l3 -4\" fill=\"#fff\" stroke=\"#2b1d14\" stroke-width=\"1.5\"/>\n    <circle cx=\"44\" cy=\"20\" r=\"6\" fill=\"#f5e663\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"20\" r=\"2.5\" fill=\"#2b1d14\"/>\n    <path d=\"M30 20 l-4 -6 M36 14 l-2 -7\" stroke=\"#2f7a2c\" stroke-width=\"3\"/>\n    <path d=\"M22 44 L12 18\" stroke=\"#6d4526\" stroke-width=\"7\" stroke-linecap=\"round\"/><ellipse cx=\"12\" cy=\"16\" rx=\"7\" ry=\"9\" fill=\"#8b5a2b\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"22\" cy=\"44\" r=\"5\" fill=\"#4c9a3f\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "t_colossus": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"72\" rx=\"30\" ry=\"6\" fill=\"#000\" opacity=\".28\"/>\n  <ellipse cx=\"40\" cy=\"50\" rx=\"30\" ry=\"18\" fill=\"#5a4a40\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M16 44 l4 -12 l4 12 M28 38 l4 -14 l4 14 M40 36 l4 -15 l4 15 M52 38 l4 -14 l4 14 M64 44 l4 -12 l4 12\" fill=\"#c9b48a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"40\" cy=\"58\" rx=\"24\" ry=\"8\" fill=\"#d8c28a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"70\" cy=\"52\" rx=\"10\" ry=\"8\" fill=\"#4f7a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <circle cx=\"72\" cy=\"48\" r=\"2\" fill=\"#ffd060\"/>\n  <rect x=\"16\" y=\"66\" width=\"8\" height=\"8\" rx=\"2\" fill=\"#22201c\"/><rect x=\"56\" y=\"66\" width=\"8\" height=\"8\" rx=\"2\" fill=\"#22201c\"/></svg>",
  "t_crocoLauncher": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"72\" rx=\"30\" ry=\"6\" fill=\"#000\" opacity=\".28\"/>\n  <rect x=\"26\" y=\"50\" width=\"46\" height=\"10\" rx=\"3\" fill=\"#8b6a44\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"64\" r=\"6\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"64\" r=\"6\" fill=\"#5a4026\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M48 50 L30 18\" stroke=\"#5a4026\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M48 50 L30 18\" stroke=\"#2b1d14\" stroke-width=\"1.5\" opacity=\".5\"/>\n  <path d=\"M14 18 q8 -8 20 -2 l8 2 q-2 6 -10 6 q-12 2 -18 -6 z\" fill=\"#d0402a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 12 l-4 -8\" stroke=\"#222\" stroke-width=\"2\"/><circle cx=\"13\" cy=\"4\" r=\"3\" fill=\"#ffa020\"/>\n  <rect x=\"4\" y=\"36\" width=\"16\" height=\"24\" rx=\"4\" fill=\"#5a9a3f\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 34 q8 -10 18 -4 l4 4 q-8 4 -22 0 z\" fill=\"#5a9a3f\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"30\" r=\"2.5\" fill=\"#f5e663\"/></svg>",
  "t_flyingCroco": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"74\" rx=\"18\" ry=\"4\" fill=\"#000\" opacity=\".28\"/>\n  <path d=\"M30 34 L6 14 L10 30 L2 32 L22 42 z\" fill=\"#8fbf6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 34 L66 10 L64 28 L76 28 L54 42 z\" fill=\"#8fbf6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M14 44 Q30 32 52 36 L72 38 Q74 46 64 48 L40 50 Q22 52 14 44 z\" fill=\"#4c9a6a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"56\" cy=\"36\" r=\"4\" fill=\"#f5e663\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <circle cx=\"36\" cy=\"58\" r=\"7\" fill=\"#222228\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 51 l2 -4\" stroke=\"#8b5a2b\" stroke-width=\"2\"/><path d=\"M60 46 l2 3 l2 -3 l2 3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\"/></svg>",
  "t_fireCroco": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"74\" rx=\"24\" ry=\"5\" fill=\"#000\" opacity=\".28\"/>\n  <path d=\"M24 30 l4 -8 l4 8 M36 28 l4 -9 l4 9 M48 30 l4 -8 l4 8\" fill=\"#ff6a1a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <rect x=\"14\" y=\"36\" width=\"34\" height=\"26\" rx=\"8\" fill=\"#4f7a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M22 40 v20 M32 38 v22 M42 40 v20\" stroke=\"#1f3a18\" stroke-width=\"3\"/>\n  <ellipse cx=\"60\" cy=\"42\" rx=\"14\" ry=\"10\" fill=\"#4f7a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M50 46 h18 l-3 4 h-15 z\" fill=\"#f5e6c0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <circle cx=\"60\" cy=\"38\" r=\"2\" fill=\"#ffd060\"/>\n  <path d=\"M16 62 l-4 6 M24 62 v6 M44 62 v6 M52 62 l4 6\" stroke=\"#3a0c08\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
  "t_healer": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"72\" rx=\"22\" ry=\"5\" fill=\"#000\" opacity=\".28\"/>\n  <path d=\"M30 42 q-14 -22 -22 -14 q-4 14 22 14 z\" fill=\"#f4a6d8\" opacity=\".85\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 42 q14 -22 22 -14 q4 14 -22 14 z\" fill=\"#c9a0f0\" opacity=\".85\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <rect x=\"20\" y=\"44\" width=\"40\" height=\"22\" rx=\"8\" fill=\"#d0702a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"52\" y=\"30\" width=\"20\" height=\"20\" rx=\"6\" fill=\"#d0702a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n  <path d=\"M56 32 l-4 -10 M66 32 l4 -10\" stroke=\"#f0e0b0\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <circle cx=\"64\" cy=\"40\" r=\"2\" fill=\"#1a1a1a\"/><rect x=\"66\" y=\"42\" width=\"8\" height=\"6\" rx=\"3\" fill=\"#f0a8a0\"/>\n  <path d=\"M40 22 q-5 -6 -9 0 q-2 4 9 10 q11 -6 9 -10 q-4 -6 -9 0 z\" fill=\"#ff5c8a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "t_crocoSarbacane": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"72\" height=\"72\" viewBox=\"0 0 72 72\"><defs><linearGradient id=\"c\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8fd16a\"/><stop offset=\"1\" stop-color=\"#4a9a32\"/></linearGradient></defs>\n    <ellipse cx=\"36\" cy=\"66\" rx=\"22\" ry=\"5\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M18 46 L4 40 L8 50 Z\" fill=\"#4a9a32\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"32\" cy=\"46\" rx=\"18\" ry=\"14\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"36\" cy=\"52\" rx=\"10\" ry=\"6\" fill=\"#f0e0a0\"/>\n    <rect x=\"16\" y=\"56\" width=\"8\" height=\"8\" rx=\"3\" fill=\"#f0e0a0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"56\" width=\"8\" height=\"8\" rx=\"3\" fill=\"#f0e0a0\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"18\" y=\"20\" width=\"16\" height=\"22\" rx=\"4\" transform=\"rotate(-12 26 31)\" fill=\"#c8944a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M22 18 l-2 -8 M26 17 l0 -9 M30 18 l2 -8\" stroke=\"#d8c090\" stroke-width=\"2\"/><path d=\"M20 10 l-2 -4 l4 0 z M26 8 l-1 -4 l3 0 z M32 10 l2 -4 l-4 0 z\" fill=\"#d84a3a\"/>\n    <circle cx=\"48\" cy=\"34\" r=\"13\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"52\" y=\"34\" width=\"14\" height=\"10\" rx=\"5\" fill=\"#8fd16a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"46\" cy=\"30\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"47\" cy=\"30\" r=\"2.2\" fill=\"#2b1d14\"/>\n    <path d=\"M42 26 l8 2\" stroke=\"#2b1d14\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n    <path d=\"M58 40 l3 -1 M62 42 l2 0\" stroke=\"#fff\" stroke-width=\"1.5\"/>\n    <path d=\"M50 27 L70 20\" stroke=\"#d9a85a\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M50 27 L70 20\" stroke=\"#5ea83a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 12\"/>\n    <circle cx=\"48\" cy=\"40\" r=\"4\" fill=\"#5ea83a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
  "t_babyCroco": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"48\" viewBox=\"0 0 64 48\"><defs><linearGradient id=\"c\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8ed672\"/><stop offset=\"1\" stop-color=\"#3f8f3a\"/></linearGradient></defs>\n    <ellipse cx=\"32\" cy=\"42\" rx=\"22\" ry=\"4\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M18 30 Q4 30 2 22 Q10 28 20 24 z\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <rect x=\"20\" y=\"32\" width=\"7\" height=\"9\" rx=\"2\" fill=\"#3f8f3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"32\" width=\"7\" height=\"9\" rx=\"2\" fill=\"#3f8f3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"30\" cy=\"28\" rx=\"14\" ry=\"9\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M36 18 Q46 10 56 18 L62 22 Q62 28 54 28 L42 30 Q34 28 36 18 z\" fill=\"url(#c)\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <circle cx=\"46\" cy=\"14\" r=\"5.5\" fill=\"#fff\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"14\" r=\"2.5\" fill=\"#2b1d14\"/>\n    <path d=\"M50 27 l2 -3 l2 3 l2 -3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\"/></svg>",
  "t_whirlCroco": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"72\" height=\"72\" viewBox=\"0 0 72 72\"><ellipse cx=\"36\" cy=\"66\" rx=\"22\" ry=\"5\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M10 30 Q4 46 18 58 Q14 44 22 34 z M62 30 Q68 46 54 58 Q58 44 50 34 z\" fill=\"#e8a830\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"36\" cy=\"44\" rx=\"16\" ry=\"18\" fill=\"#7a8a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M22 40 L50 52\" stroke=\"#b3262a\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <circle cx=\"36\" cy=\"22\" r=\"10\" fill=\"#7a8a3a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M24 16 l-4 -10 M30 13 l-1 -11 M36 12 l0 -11 M42 13 l1 -11 M48 16 l4 -10\" stroke=\"#f0e6c8\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M30 24 h14 M32 28 l10 0\" stroke=\"#fff\" stroke-width=\"2\"/></svg>",
  "t_dragon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"72\" height=\"72\" viewBox=\"0 0 72 72\"><ellipse cx=\"36\" cy=\"66\" rx=\"22\" ry=\"5\" fill=\"#000\" opacity=\".28\"/>\n    <path d=\"M4 30 Q14 8 30 22 L22 30 z M68 30 Q58 8 42 22 L50 30 z\" fill=\"#d0604a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"34\" cy=\"40\" rx=\"16\" ry=\"11\" fill=\"#b8402a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"50\" cy=\"32\" rx=\"10\" ry=\"8\" fill=\"#b8402a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    <path d=\"M56 34 L68 36 L56 38 z\" fill=\"#6a1f14\"/>\n    <path d=\"M60 32 L70 26 M60 30 L68 22\" stroke=\"#ffd040\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <circle cx=\"56\" cy=\"28\" r=\"2\" fill=\"#ffd040\"/><path d=\"M44 22 l-3 -8 M50 22 l1 -9\" stroke=\"#f0e6c8\" stroke-width=\"3\"/></svg>",
  "p_coconut": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"#7a4a24\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"9\" cy=\"9\" r=\"2\" fill=\"#3a2010\"/><circle cx=\"14\" cy=\"8\" r=\"1.5\" fill=\"#3a2010\"/></svg>",
  "p_dart": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"8\" viewBox=\"0 0 24 8\"><path d=\"M2 4 H18\" stroke=\"#f1ead2\" stroke-width=\"2.5\"/><path d=\"M18 1 L23 4 L18 7 z\" fill=\"#ddd\" stroke=\"#2b1d14\" stroke-width=\"1\"/><path d=\"M2 1 l4 3 l-4 3\" fill=\"#e05050\"/></svg>",
  "p_thorn": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 20 20\"><path d=\"M3 17 L17 3\" stroke=\"#6d4526\" stroke-width=\"3\"/><path d=\"M17 3 l-7 1 l6 6 z\" fill=\"#ccc\" stroke=\"#2b1d14\" stroke-width=\"1\"/></svg>",
  "d_pondL": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"150\" height=\"96\" viewBox=\"0 0 150 96\"><defs><radialGradient id=\"w\" cx=\".45\" cy=\".4\" r=\".7\"><stop offset=\"0\" stop-color=\"#4f9c94\"/><stop offset=\".7\" stop-color=\"#2c6a62\"/><stop offset=\"1\" stop-color=\"#1f4d46\"/></radialGradient></defs>\n    <ellipse cx=\"75\" cy=\"48\" rx=\"71\" ry=\"44\" fill=\"#3e5a26\" opacity=\".8\"/>\n    <ellipse cx=\"75\" cy=\"48\" rx=\"66\" ry=\"39\" fill=\"url(#w)\" stroke=\"#263a18\" stroke-width=\"3\"/>\n    <path d=\"M45 33.599999999999994 q15 -6 30 0\" stroke=\"#bfe8e0\" stroke-width=\"2.5\" fill=\"none\" opacity=\".6\"/>\n    <path d=\"M93 57.599999999999994 l14 -4 a10 7 0 1 1 -14 4 z\" fill=\"#5fae3f\" stroke=\"#2d5a1e\" stroke-width=\"2\"/>\n    <path d=\"M37.5 62.400000000000006 l10 -2 a8 6 0 1 1 -10 2 z\" fill=\"#6fbe4a\" stroke=\"#2d5a1e\" stroke-width=\"2\"/>\n    <circle cx=\"99\" cy=\"52.800000000000004\" r=\"4\" fill=\"#f2a6c8\" stroke=\"#a8507a\" stroke-width=\"1.5\"/></svg>",
  "d_pondS": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"96\" height=\"64\" viewBox=\"0 0 96 64\"><defs><radialGradient id=\"w\" cx=\".45\" cy=\".4\" r=\".7\"><stop offset=\"0\" stop-color=\"#4f9c94\"/><stop offset=\".7\" stop-color=\"#2c6a62\"/><stop offset=\"1\" stop-color=\"#1f4d46\"/></radialGradient></defs>\n    <ellipse cx=\"48\" cy=\"32\" rx=\"44\" ry=\"28\" fill=\"#3e5a26\" opacity=\".8\"/>\n    <ellipse cx=\"48\" cy=\"32\" rx=\"39\" ry=\"23\" fill=\"url(#w)\" stroke=\"#263a18\" stroke-width=\"3\"/>\n    <path d=\"M28.799999999999997 22.4 q9.600000000000001 -6 19.200000000000003 0\" stroke=\"#bfe8e0\" stroke-width=\"2.5\" fill=\"none\" opacity=\".6\"/>\n    <path d=\"M59.519999999999996 38.4 l14 -4 a10 7 0 1 1 -14 4 z\" fill=\"#5fae3f\" stroke=\"#2d5a1e\" stroke-width=\"2\"/>\n    <path d=\"M24 41.6 l10 -2 a8 6 0 1 1 -10 2 z\" fill=\"#6fbe4a\" stroke=\"#2d5a1e\" stroke-width=\"2\"/>\n    <circle cx=\"63.36\" cy=\"35.2\" r=\"4\" fill=\"#f2a6c8\" stroke=\"#a8507a\" stroke-width=\"1.5\"/></svg>",
  "d_cattails": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"64\" viewBox=\"0 0 48 64\"><path d=\"M10 60 Q10 36 14 12\" stroke=\"#6f8f2a\" stroke-width=\"3\" fill=\"none\"/><rect x=\"11\" y=\"16\" width=\"6\" height=\"14\" rx=\"3\" fill=\"#6b4122\" stroke=\"#2b1d14\" stroke-width=\"1.5\"/><path d=\"M22 62 Q22 33 24 4\" stroke=\"#6f8f2a\" stroke-width=\"3\" fill=\"none\"/><rect x=\"21\" y=\"8\" width=\"6\" height=\"14\" rx=\"3\" fill=\"#6b4122\" stroke=\"#2b1d14\" stroke-width=\"1.5\"/><path d=\"M34 60 Q34 37 32 14\" stroke=\"#6f8f2a\" stroke-width=\"3\" fill=\"none\"/><rect x=\"29\" y=\"18\" width=\"6\" height=\"14\" rx=\"3\" fill=\"#6b4122\" stroke=\"#2b1d14\" stroke-width=\"1.5\"/>\n  <path d=\"M6 62 Q2 44 8 30 M40 62 Q46 46 42 34 M28 62 Q30 40 38 24\" stroke=\"#86a83a\" stroke-width=\"2.5\" fill=\"none\"/></svg>",
  "d_rock": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"30\" viewBox=\"0 0 40 30\"><ellipse cx=\"20\" cy=\"26\" rx=\"16\" ry=\"4\" fill=\"#000\" opacity=\".28\"/><path d=\"M4 24 Q6 8 18 6 Q32 4 36 22 Q20 28 4 24 z\" fill=\"#8c8c84\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 12 q6 -3 10 0\" stroke=\"#bbb\" stroke-width=\"2\" fill=\"none\"/></svg>",
  "d_log": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"28\" viewBox=\"0 0 64 28\"><ellipse cx=\"32\" cy=\"24\" rx=\"28\" ry=\"4\" fill=\"#000\" opacity=\".28\"/><rect x=\"6\" y=\"8\" width=\"50\" height=\"14\" rx=\"7\" fill=\"#7a5430\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"56\" cy=\"15\" rx=\"5\" ry=\"7\" fill=\"#c49a5a\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"56\" cy=\"15\" r=\"2\" fill=\"#7a5430\"/><path d=\"M14 12 h20 M22 18 h22\" stroke=\"#4a3018\" stroke-width=\"2\"/><circle cx=\"30\" cy=\"8\" r=\"3\" fill=\"#6fae3f\"/></svg>",
  "d_mushroom": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"28\" height=\"28\" viewBox=\"0 0 28 28\"><rect x=\"11\" y=\"14\" width=\"6\" height=\"10\" rx=\"2\" fill=\"#efe6cc\" stroke=\"#2b1d14\" stroke-width=\"2\"/><path d=\"M3 15 Q14 0 25 15 z\" fill=\"#c9443a\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"10\" cy=\"10\" r=\"2\" fill=\"#fff\"/><circle cx=\"17\" cy=\"9\" r=\"1.6\" fill=\"#fff\"/></svg>",
  "d_rubble": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"96\" height=\"64\" viewBox=\"0 0 96 64\"><ellipse cx=\"48\" cy=\"40\" rx=\"42\" ry=\"18\" fill=\"#2e2a22\" opacity=\".7\"/><circle cx=\"24\" cy=\"36\" r=\"9\" fill=\"#6e6658\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"44\" cy=\"30\" r=\"11\" fill=\"#6e6658\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"40\" r=\"8\" fill=\"#6e6658\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"7\" fill=\"#6e6658\" stroke=\"#2b1d14\" stroke-width=\"2\"/><circle cx=\"58\" cy=\"26\" r=\"6\" fill=\"#6e6658\" stroke=\"#2b1d14\" stroke-width=\"2\"/><path d=\"M18 30 L40 44 M60 32 L78 46\" stroke=\"#6d4526\" stroke-width=\"5\"/></svg>",
  "i_gold": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"12\" fill=\"#f2c230\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"16\" r=\"7\" fill=\"none\" stroke=\"#b38512\" stroke-width=\"2.5\"/><path d=\"M11 10 q3 -2 6 0\" stroke=\"#fff6b0\" stroke-width=\"2\" fill=\"none\"/></svg>",
  "i_chicken": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><circle cx=\"15\" cy=\"18\" r=\"10\" fill=\"#f4f0e6\" stroke=\"#2b1d14\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M11 9 q2 -6 4 0 q2 -5 4 1\" fill=\"#d42a2a\" stroke=\"#2b1d14\" stroke-width=\"2\"/><path d=\"M24 16 l6 2 l-6 2 z\" fill=\"#f0a020\" stroke=\"#2b1d14\" stroke-width=\"1.5\"/><circle cx=\"19\" cy=\"16\" r=\"1.6\" fill=\"#2b1d14\"/></svg>"
 }
};
