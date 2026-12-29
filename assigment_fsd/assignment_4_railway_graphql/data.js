// In-memory sample data for Railway Ticket Booking GraphQL API

const trains = [
  {
    id: '1',
    trainNumber: '12951',
    name: 'Mumbai Rajdhani Express',
    source: 'Mumbai',
    destination: 'Delhi',
    availableSeats: 5
  },
  {
    id: '2',
    trainNumber: '12301',
    name: 'Howrah Rajdhani Express',
    source: 'Kolkata',
    destination: 'Delhi',
    availableSeats: 3
  },
  {
    id: '3',
    trainNumber: '12627',
    name: 'Karnataka Express',
    source: 'Bengaluru',
    destination: 'Delhi',
    availableSeats: 1
  },
  {
    id: '4',
    trainNumber: '12009',
    name: 'Shatabdi Express',
    source: 'Mumbai',
    destination: 'Ahmedabad',
    availableSeats: 0
  }
];

const passengers = [
  { id: '1', name: 'Aarav Sharma', age: 28 },
  { id: '2', name: 'Priya Verma', age: 24 },
  { id: '3', name: 'Rohan Patel', age: 35 }
];

const bookings = [
  {
    pnr: 'PNR100101',
    trainId: '1',
    passengerId: '1',
    seatClass: 'AC_2',
    status: 'CONFIRMED'
  },
  {
    pnr: 'PNR100102',
    trainId: '2',
    passengerId: '2',
    seatClass: 'AC_3',
    status: 'CONFIRMED'
  }
];

module.exports = {
  trains,
  passengers,
  bookings
};
