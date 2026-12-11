// roomsData.js — all 60 rooms as a plain JS array
// Used by seed.js to load data into MongoDB

const rooms = [
  {
    "roomNumber": "101",
    "floor": 1,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "102",
    "floor": 1,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "103",
    "floor": 1,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "104",
    "floor": 1,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "105",
    "floor": 1,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "106",
    "floor": 1,
    "capacity": 3,
    "occupied": 1,
    "rent": 8000
  },
  {
    "roomNumber": "107",
    "floor": 1,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "108",
    "floor": 1,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "109",
    "floor": 1,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "110",
    "floor": 1,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "201",
    "floor": 2,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "202",
    "floor": 2,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "203",
    "floor": 2,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "204",
    "floor": 2,
    "capacity": 3,
    "occupied": 4,
    "rent": 8000
  },
  {
    "roomNumber": "205",
    "floor": 2,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "206",
    "floor": 2,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "207",
    "floor": 2,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "208",
    "floor": 2,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "209",
    "floor": 2,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "210",
    "floor": 2,
    "capacity": 3,
    "occupied": 1,
    "rent": 8000
  },
  {
    "roomNumber": "301",
    "floor": 3,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "302",
    "floor": 3,
    "capacity": 3,
    "occupied": 2,
    "rent": 8000
  },
  {
    "roomNumber": "303",
    "floor": 3,
    "capacity": 3,
    "occupied": 1,
    "rent": 8000
  },
  {
    "roomNumber": "304",
    "floor": 3,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "305",
    "floor": 3,
    "capacity": 3,
    "occupied": 1,
    "rent": 8000
  },
  {
    "roomNumber": "306",
    "floor": 3,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "307",
    "floor": 3,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "308",
    "floor": 3,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "309",
    "floor": 3,
    "capacity": 3,
    "occupied": 1,
    "rent": 8000
  },
  {
    "roomNumber": "310",
    "floor": 3,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "401",
    "floor": 4,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "402",
    "floor": 4,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "403",
    "floor": 4,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "404",
    "floor": 4,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "405",
    "floor": 4,
    "capacity": 3,
    "occupied": 1,
    "rent": 8000
  },
  {
    "roomNumber": "406",
    "floor": 4,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "407",
    "floor": 4,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "408",
    "floor": 4,
    "capacity": 3,
    "occupied": 2,
    "rent": 8000
  },
  {
    "roomNumber": "409",
    "floor": 4,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "410",
    "floor": 4,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "501",
    "floor": 5,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "502",
    "floor": 5,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "503",
    "floor": 5,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "504",
    "floor": 5,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "505",
    "floor": 5,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "506",
    "floor": 5,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "507",
    "floor": 5,
    "capacity": 3,
    "occupied": 2,
    "rent": 8000
  },
  {
    "roomNumber": "508",
    "floor": 5,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "509",
    "floor": 5,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "510",
    "floor": 5,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "601",
    "floor": 6,
    "capacity": 2,
    "occupied": 0,
    "rent": 10000
  },
  {
    "roomNumber": "602",
    "floor": 6,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  },
  {
    "roomNumber": "603",
    "floor": 6,
    "capacity": 3,
    "occupied": 0,
    "rent": 8000
  },
  {
    "roomNumber": "604",
    "floor": 6,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "605",
    "floor": 6,
    "capacity": 3,
    "occupied": 2,
    "rent": 8000
  },
  {
    "roomNumber": "606",
    "floor": 6,
    "capacity": 3,
    "occupied": 4,
    "rent": 8000
  },
  {
    "roomNumber": "607",
    "floor": 6,
    "capacity": 3,
    "occupied": 3,
    "rent": 8000
  },
  {
    "roomNumber": "608",
    "floor": 6,
    "capacity": 2,
    "occupied": 2,
    "rent": 10000
  },
  {
    "roomNumber": "609",
    "floor": 6,
    "capacity": 3,
    "occupied": 2,
    "rent": 8000
  },
  {
    "roomNumber": "610",
    "floor": 6,
    "capacity": 2,
    "occupied": 1,
    "rent": 10000
  }
];

module.exports = {roomsData: rooms};
