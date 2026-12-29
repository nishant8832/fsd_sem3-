# Assignment 4: Railway Ticket Booking GraphQL API

Multi-relational GraphQL API built with **Express** and **express-graphql** (GraphiQL enabled).

## Setup & Run

```bash
npm install
npm start
```

Open GraphiQL at `http://localhost:4000/graphql`.

## Sample Queries & Mutations

### 1. Search Trains
```graphql
query {
  searchTrains(source: "Mumbai", destination: "Delhi") {
    id
    trainNumber
    name
    source
    destination
    availableSeats
  }
}
```

### 2. Booking by PNR (Nested Train & Passenger)
```graphql
query {
  bookingByPNR(pnr: "PNR100101") {
    pnr
    seatClass
    status
    train {
      trainNumber
      name
      availableSeats
    }
    passenger {
      name
      age
      bookings {
        pnr
        status
      }
    }
  }
}
```

### 3. Book Ticket
```graphql
mutation {
  bookTicket(input: { trainId: "1", passengerId: "3", seatClass: AC_3 }) {
    pnr
    seatClass
    status
    train {
      name
      availableSeats
    }
    passenger {
      name
    }
  }
}
```

### 4. Cancel Ticket
```graphql
mutation {
  cancelTicket(pnr: "PNR100101") {
    pnr
    status
    train {
      name
      availableSeats
    }
  }
}
```
