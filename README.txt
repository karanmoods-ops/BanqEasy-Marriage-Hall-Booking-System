MARRIAGE HALL BOOKING MANAGEMENT SYSTEM
Spring Boot REST API + Bootstrap 5 Website + MySQL

REQUIREMENTS
- JDK 17
- Eclipse IDE with Spring Tools (or Eclipse Enterprise Java)
- MySQL Server 8.x (or compatible)
- Maven (Eclipse can resolve dependencies through the Maven project)

ECLIPSE SETUP
1. Extract this ZIP file.
2. In Eclipse, choose File > Import > Maven > Existing Maven Projects.
3. Browse to the extracted MarriageHallBookingAPI folder and click Finish.
4. Wait for Maven dependencies to finish downloading.
5. Open src/main/resources/application.properties.
6. Set DB_USERNAME and DB_PASSWORD environment variables to your MySQL credentials, or edit the datasource username/password in application.properties. The default username is root and the default password is blank.
7. Start the MySQL server.
8. Run database.sql in MySQL Workbench (optional if the configured MySQL account can create databases; Hibernate creates/updates the table).
9. Run MarriageHallBookingApplication.java > Run As > Spring Boot App.
10. Open http://localhost:8080/ in your browser.
11. Follow TESTING_GUIDE.md to verify CRUD, validation, conflict handling, and reports.

DATABASE
Database: marriage_hall_db
Table: MarriageHallBookings
Run database.sql in MySQL Workbench. The application.properties URL also has createDatabaseIfNotExist=true.

WEBSITE FEATURES
- Dashboard counts for total, confirmed, pending, and cancelled bookings.
- Add and edit bookings with client-side validation.
- Display/search/filter bookings in a responsive table.
- Delete/cancel a booking after confirmation.
- Date-range, minimum-capacity, and status reports using the REST API.
- Toasts and alerts for API success and failure messages.

REST API BASE URL
http://localhost:8080/api/v1/hall-bookings

CRUD ENDPOINTS
POST   /api/v1/hall-bookings              Create (201)
GET    /api/v1/hall-bookings              List all (200)
GET    /api/v1/hall-bookings/{id}         Get by ID (200)
PUT    /api/v1/hall-bookings/{id}         Update (200)
DELETE /api/v1/hall-bookings/{id}         Delete (204)

REPORT ENDPOINTS
GET /api/v1/hall-bookings/reports/dates?start=2027-01-01&end=2027-12-31
GET /api/v1/hall-bookings/reports/capacity?minCapacity=100
GET /api/v1/hall-bookings/reports/status?status=CONFIRMED

VALIDATION AND BUSINESS RULES
- Event date must be in the future.
- Hall capacity must be at least 51.
- Rent amount must be greater than zero.
- Booking status must be CONFIRMED, PENDING, or CANCELLED.
- The same hall cannot have two non-cancelled bookings on the same date. A new booking submitted as CANCELLED does not reserve the date.
- Updating a booking excludes that booking's own ID from the conflict check.

TROUBLESHOOTING
- Whitelabel / database connection error: verify MySQL is running and the username/password in application.properties are correct.
- Port 8080 already in use: stop the other application using that port or change server.port.
- If Eclipse shows Maven dependency errors: right-click project > Maven > Update Project.
- Visit the root URL http://localhost:8080/ (not the API URL) to open the website.

See API_DOCUMENTATION.md for request JSON, complete endpoint details, and error status behavior.
