export const revenueData = [
  { name: "10 AM", revenue: 42000, traffic: 520 },
  { name: "12 PM", revenue: 78000, traffic: 880 },
  { name: "2 PM", revenue: 126000, traffic: 1210 },
  { name: "4 PM", revenue: 158000, traffic: 1460 },
  { name: "6 PM", revenue: 214000, traffic: 1840 },
  { name: "8 PM", revenue: 248000, traffic: 2100 }
];

export const recentTransactions = [
  {
    id: "TXN-98241",
    band: "BND-2048",
    amount: "₹720",
    item: "Combo meal",
    stall: "S-18",
    pos: "POS-33",
    event: "Neon Fest",
    time: "20:41"
  },
  {
    id: "TXN-98240",
    band: "BND-1681",
    amount: "₹140",
    item: "Cold brew",
    stall: "S-04",
    pos: "POS-09",
    event: "Neon Fest",
    time: "20:39"
  },
  {
    id: "TXN-98239",
    band: "BND-3052",
    amount: "₹430",
    item: "Merch pin",
    stall: "S-11",
    pos: "POS-21",
    event: "Neon Fest",
    time: "20:35"
  }
];

export const posMachines = [
  { id: "POS-09", stall: "S-04", status: "Online", event: "Neon Fest", lastActive: "1 min ago" },
  { id: "POS-21", stall: "S-11", status: "Maintenance", event: "Neon Fest", lastActive: "8 min ago" },
  { id: "POS-33", stall: "S-18", status: "Online", event: "Neon Fest", lastActive: "Now" },
  { id: "POS-44", stall: "S-26", status: "Offline", event: "Food Expo", lastActive: "42 min ago" }
];

export const userPurchases = [
  { id: "U-TXN-531", item: "Tacos", qty: 2, coins: 280, event: "Neon Fest", time: "Today 7:12 PM" },
  { id: "U-TXN-530", item: "Lemonade", qty: 1, coins: 90, event: "Neon Fest", time: "Today 6:46 PM" },
  { id: "U-TXN-529", item: "Parking", qty: 1, coins: 120, event: "Neon Fest", time: "Today 5:18 PM" }
];
