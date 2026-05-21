# CaronaShare - Database Schema (Prisma)

## Visão Geral

Schema relacional usando PostgreSQL com Prisma ORM. Entidades principais:
User, Vehicle, Ride, RideRequest, Review, Payment, Notification.

---

## Prisma Schema

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ==========================================
// USER
// ==========================================
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String
  name          String
  phone         String
  cpf           String    @unique
  avatarUrl     String?
  bio           String?
  role          UserRole  @default(PASSENGER)
  isVerified    Boolean   @default(false)
  documentUrl   String?
  documentStatus DocumentStatus @default(NOT_SUBMITTED)

  // Reputation
  averageRating Float     @default(0)
  totalReviews  Int       @default(0)
  totalRides    Int       @default(0) // as driver
  totalTrips    Int       @default(0) // as passenger

  // Relations
  vehicles      Vehicle[]
  driverRides   Ride[]     @relation("DriverRides")
  rideRequests  RideRequest[]
  givenReviews  Review[]   @relation("ReviewAuthor")
  receivedReviews Review[] @relation("ReviewTarget")
  notifications Notification[]

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([email])
  @@index([cpf])
}

enum UserRole {
  DRIVER
  PASSENGER
  BOTH
}

enum DocumentStatus {
  NOT_SUBMITTED
  PENDING
  APPROVED
  REJECTED
}

// ==========================================
// VEHICLE
// ==========================================
model Vehicle {
  id          String   @id @default(cuid())
  userId      String
  brand       String
  model       String
  year        Int
  color       String
  plate       String   @unique
  capacity    Int
  photoUrl    String?
  isActive    Boolean  @default(true)

  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  rides       Ride[]

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId])
  @@index([plate])
}

// ==========================================
// RIDE
// ==========================================
model Ride {
  id              String      @id @default(cuid())
  driverId        String
  vehicleId       String

  // Route
  originName      String
  originLat       Float
  originLng       Float
  destinationName String
  destinationLat  Float
  destinationLng  Float

  // Intermediate stops (JSON array of {name, lat, lng, order})
  stops           Json?

  // Schedule
  departureTime   DateTime
  isRecurring     Boolean     @default(false)
  recurringDays   Int[]       // 0=Sunday, 1=Monday, etc.
  recurringUntil  DateTime?

  // Details
  availableSeats  Int
  pricePerSeat    Float
  description     String?
  status          RideStatus  @default(SCHEDULED)

  // Relations
  driver          User        @relation("DriverRides", fields: [driverId], references: [id])
  vehicle         Vehicle     @relation(fields: [vehicleId], references: [id])
  requests        RideRequest[]
  reviews         Review[]

  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt

  @@index([driverId])
  @@index([departureTime])
  @@index([status])
  @@index([originLat, originLng])
  @@index([destinationLat, destinationLng])
}

enum RideStatus {
  SCHEDULED
  IN_PROGRESS
  COMPLETED
  CANCELLED
}

// ==========================================
// RIDE REQUEST
// ==========================================
model RideRequest {
  id              String          @id @default(cuid())
  rideId          String
  passengerId     String

  // Pickup/dropoff points
  pickupName      String
  pickupLat       Float
  pickupLng       Float
  dropoffName     String
  dropoffLat      Float
  dropoffLng      Float

  // Status
  status          RequestStatus   @default(PENDING)
  message         String?
  rejectionReason String?

  // Payment
  amount          Float
  paymentStatus   PaymentStatus   @default(PENDING)

  // Relations
  ride            Ride            @relation(fields: [rideId], references: [id])
  passenger       User            @relation(fields: [passengerId], references: [id])
  payment         Payment?

  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  @@unique([rideId, passengerId])
  @@index([rideId])
  @@index([passengerId])
  @@index([status])
}

enum RequestStatus {
  PENDING
  ACCEPTED
  REJECTED
  CANCELLED
  COMPLETED
}

enum PaymentStatus {
  PENDING
  AUTHORIZED
  CAPTURED
  REFUNDED
  FAILED
}

// ==========================================
// REVIEW
// ==========================================
model Review {
  id          String   @id @default(cuid())
  rideId      String
  authorId    String
  targetId    String

  rating      Int      // 1-5
  comment     String?

  ride        Ride     @relation(fields: [rideId], references: [id])
  author      User     @relation("ReviewAuthor", fields: [authorId], references: [id])
  target      User     @relation("ReviewTarget", fields: [targetId], references: [id])

  createdAt   DateTime @default(now())

  @@unique([rideId, authorId])
  @@index([targetId])
  @@index([rideId])
}

// ==========================================
// PAYMENT
// ==========================================
model Payment {
  id                String        @id @default(cuid())
  rideRequestId     String        @unique

  // Stripe
  stripePaymentIntentId String?
  stripeTransferId      String?

  // Amounts
  amount            Float         // total paid by passenger
  platformFee       Float         // 10% fee
  driverAmount      Float         // amount - platformFee

  status            PaymentStatus @default(PENDING)

  rideRequest       RideRequest   @relation(fields: [rideRequestId], references: [id])

  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt

  @@index([stripePaymentIntentId])
}

// ==========================================
// NOTIFICATION
// ==========================================
model Notification {
  id        String           @id @default(cuid())
  userId    String
  type      NotificationType
  title     String
  message   String
  data      Json?            // additional context (rideId, etc.)
  read      Boolean          @default(false)

  user      User             @relation(fields: [userId], references: [id], onDelete: Cascade)

  createdAt DateTime         @default(now())

  @@index([userId, read])
  @@index([createdAt])
}

enum NotificationType {
  RIDE_REQUEST
  REQUEST_ACCEPTED
  REQUEST_REJECTED
  RIDE_CANCELLED
  RIDE_REMINDER
  PAYMENT_RECEIVED
  REVIEW_RECEIVED
  DOCUMENT_STATUS
  SYSTEM
}
```

---

## Índices Estratégicos

| Índice | Propósito |
|--------|-----------|
| `Ride(originLat, originLng)` | Busca geoespacial de caronas próximas |
| `Ride(destinationLat, destinationLng)` | Filtro por destino |
| `Ride(departureTime)` | Ordenação cronológica |
| `RideRequest(rideId, passengerId)` | Unicidade de solicitação |
| `Notification(userId, read)` | Contagem de não-lidas |

---

## Migrações

As migrações serão gerenciadas pelo Prisma Migrate:

```bash
# Criar migração
npx prisma migrate dev --name init

# Aplicar em produção
npx prisma migrate deploy

# Resetar banco (dev)
npx prisma migrate reset
```
