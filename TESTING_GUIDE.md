# Lab Evaluation Testing Guide

## 1. Start-up checklist
1. Install JDK 17 and Maven (or import the project into Eclipse/STS as an Existing Maven Project).
2. Start MySQL Server.
3. Run `database.sql` in MySQL Workbench.
4. Configure `DB_USERNAME` and `DB_PASSWORD` environment variables, or update `application.properties`.
5. Run `mvn spring-boot:run` from the project root, or run `MarriageHallBookingApplication.java` as a Spring Boot App.
6. Open `http://localhost:8080/`.

## 2. Sample create request
`POST http://localhost:8080/api/v1/hall-bookings`

```json
{
  "customerName": "Rahul Sharma",
  "hallName": "Royal Palace",
  "eventDate": "2027-12-20",
  "hallCapacity": 500,
  "rentAmount": 75000.00,
  "bookingStatus": "CONFIRMED"
}
```

Expected: `201 Created` and a response containing the generated `bookingId`.

## 3. Required test cases
| Test | Action | Expected result |
|---|---|---|
| Create valid booking | POST valid future event | 201 Created |
| List bookings | GET `/api/v1/hall-bookings` | 200 OK with JSON array |
| Get existing ID | GET `/api/v1/hall-bookings/1` | 200 OK |
| Get missing ID | GET a non-existent ID | 404 Not Found |
| Update booking | PUT an existing ID with valid JSON | 200 OK |
| Delete booking | DELETE an existing ID | 204 No Content |
| Past/today event date | POST with a non-future date | 400 Bad Request |
| Capacity 50 or below | POST with `hallCapacity: 50` | 400 Bad Request |
| Zero/negative rent | POST with `rentAmount: 0` | 400 Bad Request |
| Duplicate active hall/date | POST same hall and event date again | 409 Conflict |
| Cancelled booking | POST same hall/date with status `CANCELLED` | Does not reserve that date |
| Date report | GET `/reports/dates?start=2027-01-01&end=2027-12-31` | 200 OK |
| Capacity report | GET `/reports/capacity?minCapacity=200` | 200 OK |
| Status report | GET `/reports/status?status=CONFIRMED` | 200 OK |

Use dates later than the day you execute the test. The sample dates above are examples; update them if they are no longer in the future.

## 4. Screenshots to capture for submission
- Dashboard showing the application name and booking statistics.
- Add booking form with entered sample data.
- Booking directory showing saved records and status badges.
- Edit booking modal.
- Validation error for capacity 50 or a past date.
- Duplicate booking conflict message.
- Date, capacity, and status report results.
- MySQL Workbench showing the `MarriageHallBookings` table and saved rows.
- API test output showing POST 201, GET 200, DELETE 204, and error cases.

## 5. Important verification note
A successful page load alone does not prove database persistence. Restart the Spring Boot application and reload the page to verify that records remain in MySQL.
