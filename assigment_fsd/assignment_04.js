/**
 * Assignment 4: Railway Ticket Booking GraphQL API (Single-File Solution)
 * Types: Train, Passenger, Booking, SeatClass (SLEEPER, AC_3, AC_2), BookingInput
 * Operations: searchTrains, bookingByPNR, bookTicket, cancelTicket
 */

const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLSchema,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull
} = require('graphql');

const app = express();
const PORT = process.env.PORT || 4000;

const trains = [
  { id: '1', trainNumber: '12951', name: 'Mumbai Rajdhani Express', source: 'Mumbai', destination: 'Delhi', availableSeats: 5 },
  { id: '2', trainNumber: '12301', name: 'Howrah Rajdhani Express', source: 'Kolkata', destination: 'Delhi', availableSeats: 3 },
  { id: '3', trainNumber: '12009', name: 'Shatabdi Express', source: 'Mumbai', destination: 'Ahmedabad', availableSeats: 0 }
];

const passengers = [
  { id: '1', name: 'Aarav Sharma', age: 28 },
  { id: '2', name: 'Priya Verma', age: 24 }
];

const bookings = [
  { pnr: 'PNR100101', trainId: '1', passengerId: '1', seatClass: 'AC_2', status: 'CONFIRMED' }
];

function generatePNR() {
  const pnr = `PNR${Math.floor(100000 + Math.random() * 900000)}`;
  return bookings.some((b) => b.pnr === pnr) ? generatePNR() : pnr;
}

const SeatClassEnum = new GraphQLEnumType({
  name: 'SeatClass',
  values: { SLEEPER: { value: 'SLEEPER' }, AC_3: { value: 'AC_3' }, AC_2: { value: 'AC_2' } }
});

const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) }
  })
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLList(BookingType),
      resolve: (parent) => bookings.filter((b) => b.passengerId === parent.id)
    }
  })
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    train: { type: TrainType, resolve: (parent) => trains.find((t) => t.id === parent.trainId) },
    passenger: { type: PassengerType, resolve: (parent) => passengers.find((p) => p.id === parent.passengerId) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(GraphQLString) }
  })
});

const BookingInputType = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) }
  }
});

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    searchTrains: {
      type: new GraphQLList(TrainType),
      args: {
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) }
      },
      resolve: (_, { source, destination }) =>
        trains.filter(
          (t) =>
            t.source.toLowerCase() === source.trim().toLowerCase() &&
            t.destination.toLowerCase() === destination.trim().toLowerCase()
        )
    },
    bookingByPNR: {
      type: BookingType,
      args: { pnr: { type: new GraphQLNonNull(GraphQLString) } },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr === pnr.trim());
        if (!booking) throw new Error(`No booking found with PNR "${pnr}".`);
        return booking;
      }
    }
  }
});

const RootMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    bookTicket: {
      type: BookingType,
      args: { input: { type: new GraphQLNonNull(BookingInputType) } },
      resolve: (_, { input: { trainId, passengerId, seatClass } }) => {
        const train = trains.find((t) => t.id === trainId);
        if (!train) throw new Error(`Train "${trainId}" not found.`);
        const passenger = passengers.find((p) => p.id === passengerId);
        if (!passenger) throw new Error(`Passenger "${passengerId}" not found.`);
        if (train.availableSeats <= 0) {
          throw new Error(`No seats available on ${train.name} (${train.trainNumber}).`);
        }
        train.availableSeats -= 1;
        const booking = { pnr: generatePNR(), trainId, passengerId, seatClass, status: 'CONFIRMED' };
        bookings.push(booking);
        return booking;
      }
    },
    cancelTicket: {
      type: BookingType,
      args: { pnr: { type: new GraphQLNonNull(GraphQLString) } },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr === pnr.trim());
        if (!booking) throw new Error(`No booking found with PNR "${pnr}".`);
        if (booking.status === 'CANCELLED') throw new Error(`Booking "${pnr}" is already cancelled.`);
        booking.status = 'CANCELLED';
        const train = trains.find((t) => t.id === booking.trainId);
        if (train) train.availableSeats += 1;
        return booking;
      }
    }
  }
});

const schema = new GraphQLSchema({ query: RootQuery, mutation: RootMutation });
app.use('/graphql', graphqlHTTP({ schema, graphiql: true }));
app.listen(PORT, () => console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`));
