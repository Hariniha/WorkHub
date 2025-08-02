// export const skills = [
//   { id: 'plumber', name: 'Plumber', icon: 'Wrench' },
//   { id: 'electrician', name: 'Electrician', icon: 'Zap' },
//   { id: 'painter', name: 'Painter', icon: 'Paintbrush' },
//   { id: 'carpenter', name: 'Carpenter', icon: 'Hammer' },
//   { id: 'mechanic', name: 'Mechanic', icon: 'Settings' },
//   { id: 'gardener', name: 'Gardener', icon: 'TreePine' },
// ];


export const skills = [
  { id: 'plumber', name: 'Plumber', icon: 'Wrench' },
  { id: 'electrician', name: 'Electrician', icon: 'Zap' },
  { id: 'painter', name: 'Painter', icon: 'Paintbrush' },
  { id: 'carpenter', name: 'Carpenter', icon: 'Hammer' },
  { id: 'mechanic', name: 'Mechanic', icon: 'Settings' },
  { id: 'gardener', name: 'Gardener', icon: 'TreePine' },
  { id: 'mason', name: 'Mason / Bricklayer' },
  { id: 'welder', name: 'Welder' },
  { id: 'hvac', name: 'HVAC Technician' },
  { id: 'tile-setter', name: 'Tile Setter' },
  { id: 'roofer', name: 'Roofer' },
  { id: 'fabricator', name: 'Fabricator' },
  { id: 'cleaner', name: 'House Cleaner' },
  { id: 'cook', name: 'Cook / Chef' },
  { id: 'babysitter', name: 'Babysitter / Nanny' },
  { id: 'elderly-care', name: 'Elderly Caregiver' },
  { id: 'pest-control', name: 'Pest Control Technician' },
  { id: 'car-washer', name: 'Car Washer' },
  { id: 'driver', name: 'Driver (Personal)' },
  { id: 'security', name: 'Security Guard' },
  { id: 'fire-safety', name: 'Fire Safety Technician' },
  { id: 'watchman', name: 'Watchman / Gatekeeper' },
  { id: 'site-labor', name: 'Site Laborer' },
  { id: 'crane-operator', name: 'Crane Operator' },
  { id: 'jcb-operator', name: 'Backhoe/JCB Operator' },
  { id: 'scaffolder', name: 'Scaffolder' },
  { id: 'surveyor', name: 'Surveyor Assistant' },
  { id: 'bar-bender', name: 'Bar Bender' },
  { id: 'auto-mechanic', name: 'Auto Mechanic' },
  { id: 'bike-mechanic', name: 'Bike Mechanic' },
  { id: 'machine-operator', name: 'Machine Operator' },
  { id: 'diesel-mechanic', name: 'Diesel Mechanic' },
  { id: 'fitter-turner', name: 'Fitter / Turner' },
  { id: 'elevator-tech', name: 'Elevator Technician' },
  { id: 'boiler-operator', name: 'Boiler Operator' },
  { id: 'delivery', name: 'Delivery Boy' },
  { id: 'truck-driver', name: 'Truck Driver' },
  { id: 'tempo-driver', name: 'Tempo Driver' },
  { id: 'loader', name: 'Loader / Unloader' },
  { id: 'warehouse-picker', name: 'Warehouse Picker / Packer' },
  { id: 'office-boy', name: 'Office Boy / Peon' },
  { id: 'lift-operator', name: 'Lift Operator' },
  { id: 'janitor', name: 'Janitor' },
  { id: 'maintenance-helper', name: 'Maintenance Helper' },
  { id: 'iti-technician', name: 'ITI Technician' },
  { id: 'assembly-worker', name: 'Assembly Line Worker' },
  { id: 'packaging-staff', name: 'Packaging Staff' },
  { id: 'quality-checker', name: 'Quality Checker' },
  { id: 'forklift', name: 'Forklift Operator' },
  { id: 'cnc-operator', name: 'CNC Machine Operator' },
];

// Mock workers data: read from localStorage if available, else use default
export const workers = (() => {
  const local = typeof window !== 'undefined' && window.localStorage.getItem('mock_workers');
  if (local) {
    try {
      return JSON.parse(local);
    } catch {
      // fallback to default
    }
  }
  // Default mock workers
  return [
    {
      _id: '1',
      name: 'Ramesh Kumar',
      skill: 'plumber',
      phone: '9876543210',
      experience: 5,
      serviceArea: 'Koramangala, Bangalore',
      pincode: '560034',
      availability: 'Mon-Sat, 9 AM - 6 PM',
      languages: ['Hindi', 'English'],
      rating: 4.8,
    },
    {
      _id: '2',
      name: 'Suresh Singh',
      skill: 'electrician',
      phone: '9123456780',
      experience: 7,
      serviceArea: 'BTM Layout, Bangalore',
      pincode: '560076',
      availability: 'Mon-Sun, 8 AM - 8 PM',
      languages: ['Kannada', 'English'],
      rating: 4.6,
    },
    {
      _id: '3',
      name: 'Lakshmi Devi',
      skill: 'cleaner',
      phone: '9988776655',
      experience: 3,
      serviceArea: 'HSR Layout, Bangalore',
      pincode: '560102',
      availability: 'Mon-Fri, 10 AM - 5 PM',
      languages: ['Hindi', 'Kannada'],
      rating: 4.9,
    },
  ];
})();
