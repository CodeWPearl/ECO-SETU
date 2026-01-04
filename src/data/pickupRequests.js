// This file contains dummy pickup requests for the Kabariwala dashboard
// In a real app, this would come from a backend API

export const pickupRequests = [
  {
    id: 1,
    name: "Priya Sharma",
    address: "123 MG Road, Sector 15, Noida, UP - 201301",
    phone: "+91 98765 43210",
    materialType: "Paper",
    quantity: 15,
    unit: "kg",
    preferredTime: "2026-01-05 10:00 AM",
    status: "pending",
    createdAt: "2026-01-04 09:30 AM"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    address: "456 Park Street, Malviya Nagar, Delhi - 110017",
    phone: "+91 87654 32109",
    materialType: "Plastic Bottles",
    quantity: 8,
    unit: "kg",
    preferredTime: "2026-01-05 02:00 PM",
    status: "pending",
    createdAt: "2026-01-04 11:15 AM"
  },
  {
    id: 3,
    name: "Anjali Verma",
    address: "789 Gandhi Nagar, Bandra West, Mumbai - 400050",
    phone: "+91 76543 21098",
    materialType: "E-Waste",
    quantity: 12,
    unit: "kg",
    preferredTime: "2026-01-06 11:00 AM",
    status: "pending",
    createdAt: "2026-01-04 01:45 PM"
  },
  {
    id: 4,
    name: "Vikram Singh",
    address: "321 Residency Road, Jayanagar, Bangalore - 560041",
    phone: "+91 65432 10987",
    materialType: "Iron/Steel",
    quantity: 25,
    unit: "kg",
    preferredTime: "2026-01-05 04:00 PM",
    status: "completed",
    createdAt: "2026-01-03 10:00 AM"
  },
  {
    id: 5,
    name: "Meera Patel",
    address: "654 SG Highway, Ahmedabad, Gujarat - 380015",
    phone: "+91 54321 09876",
    materialType: "Cardboard",
    quantity: 20,
    unit: "kg",
    preferredTime: "2026-01-07 09:00 AM",
    status: "pending",
    createdAt: "2026-01-04 03:20 PM"
  },
  {
    id: 6,
    name: "Arjun Reddy",
    address: "987 Jubilee Hills, Hyderabad - 500033",
    phone: "+91 43210 98765",
    materialType: "Glass Bottles",
    quantity: 6,
    unit: "kg",
    preferredTime: "2026-01-05 03:30 PM",
    status: "in-progress",
    createdAt: "2026-01-04 12:00 PM"
  }
];

// Status color mapping for UI
export const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800"
};
