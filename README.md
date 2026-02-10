# High-Scale Energy Ingestion Engine

Backend system for ingesting and analyzing telemetry from 10,000+ Smart Meters and EV Fleets.

## Architecture Overview

### Polymorphic Ingestion
- Single endpoint handles both Meter and Vehicle telemetry streams
- Custom validation pipe identifies type based on presence of `meterId` or `vehicleId`
- Validates using class-validator decorators

### Dual Storage Strategy

**Hot Storage (Operational)**
- `current_meter_status`: Latest meter readings (UPSERT)
- `current_vehicle_status`: Latest vehicle state (UPSERT)
- Purpose: Real-time dashboard queries (<1ms response)

**Cold Storage (Historical)**
- `meter_telemetry_history`: Append-only audit trail
- `vehicle_telemetry_history`: Append-only audit trail
- Purpose: 24-hour analytics and reporting
- Composite indexes on (device_id, timestamp) for fast time-range queries

### Data Correlation
- Convention-based mapping: `VEHICLE-001` ↔ `METER-001`
- Analytics endpoint correlates data by extracting numeric ID

### Handling 14.4M Daily Records
- **Write Strategy**: Transactional dual-write (hot + cold)
- **Read Strategy**: Composite indexes prevent full table scans
- **Query Performance**: 24-hour analytics queries scan ~2,880 rows instead of 14.4M

## Tech Stack
- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL with composite indexes
- **ORM**: TypeORM with query builder
- **Validation**: class-validator, class-transformer

## Setup

### Prerequisites
- Node.js 18+
- Docker & Docker Compose

### Installation

```bash
# Install dependencies
npm install

# Start database
docker compose up -d --build

---

## 📡 API Endpoints

### Ingestion

**POST /v1/ingestion/telemetry**

### Analytics

**GET /v1/analytics/performance/:vehicleId
