Output:  https://github.com/user-attachments/assets/51b38bda-2bfe-4726-9bf2-33431ff4515d 

BanqEasy – Marriage Hall Booking System
A web-based Marriage Hall Booking Management System built using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript. It allows users to manage hall bookings, view booking records, update or delete bookings, and generate booking reports.

BanqEasy

Features
Create, view, update, and delete marriage hall bookings.
Validate customer and booking details.
Prevent duplicate active bookings for the same hall and event date.
Filter bookings by event date, minimum hall capacity, and booking status.
Web interface served directly by the Spring Boot application.
MySQL database integration for storing booking records.
Technologies Used
Backend: Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA
Database: MySQL
Frontend: HTML, CSS, Vanilla JavaScript
Build Tool: Maven
Deployment: Docker
Project Structure
marriage-hall-booking/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── example/
│       │           └── marriagehall/
│       │               ├── MarriageHallBookingApplication.java
│       │               │
│       │               ├── controller/
│       │               │   └── MarriageHallController.java
│       │               │
│       │               ├── dto/
│       │               │   └── HallBookingDTO.java
│       │               │
│       │               ├── entity/
│       │               │   └── MarriageHallBooking.java
│       │               │
│       │               ├── exception/
│       │               │   ├── BookingConflictException.java
│       │               │   ├── GlobalExceptionHandler.java
│       │               │   └── ResourceNotFoundException.java
│       │               │
│       │               ├── repository/
│       │               │   └── MarriageHallRepository.java
│       │               │
│       │               └── service/
│       │                   ├── MarriageHallService.java
│       │                   └── MarriageHallServiceImpl.java
│       │
│       └── resources/
│           ├── application.properties
│           │
│           └── static/
│               ├── index.html
│               ├── css/
│               │   └── style.css
│               └── js/
│                   └── app.js
│
├── database.sql
├── API_DOCUMENTATION.md
├── TESTING_GUIDE.md
├── Dockerfile
├── pom.xml
└── README.md
Package Description
Package / File	Description
controller	Handles incoming REST API requests for hall bookings.
dto	Defines the Data Transfer Object used to transfer booking data.
entity	Contains the booking entity mapped to the database table.
exception	Handles booking conflicts, missing records, and application exceptions.
repository	Provides database operations using Spring Data JPA.
service	Contains the booking service interface and business logic implementation.
resources/static	Contains the frontend HTML, CSS, and JavaScript files.
application.properties	Holds Spring Boot and database configuration.
database.sql	Creates the MySQL database and booking table.
Database Setup
Start your MySQL server.
Execute the database.sql file in MySQL Workbench or the MySQL command line.
Configure your database username and password using the DB_USERNAME and DB_PASSWORD environment variables, or update the local database settings in application.properties.
Ensure the database name is marriage_hall_db.
Run the Project
Using Eclipse / Spring Tool Suite
Import the project as an Existing Maven Project.

Make sure JDK 17 and MySQL are configured.

Update the database credentials.

Run MarriageHallBookingApplication.java as a Spring Boot App.

Open the application in your browser:

http://localhost:8080/

Using Maven
Run the following command from the project root:

mvn spring-boot:run
API Endpoints
Base URL: http://localhost:8080/api/v1/hall-bookings

Method	Endpoint	Description
POST	/api/v1/hall-bookings	Create a booking
GET	/api/v1/hall-bookings	Get all bookings
GET	/api/v1/hall-bookings/{id}	Get a booking by ID
PUT	/api/v1/hall-bookings/{id}	Update a booking
DELETE	/api/v1/hall-bookings/{id}	Delete a booking
GET	/api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD	Filter bookings by event date range
GET	/api/v1/hall-bookings/reports/capacity?minCapacity=100	Filter by minimum hall capacity
GET	/api/v1/hall-bookings/reports/status?status=CONFIRMED	Filter by booking status
For request examples, validation rules, and response details, see API_DOCUMENTATION.md.

Testing
Refer to TESTING_GUIDE.md for setup checks, sample requests, test cases, and suggested screenshots for project evaluation.

Author
Karan M

GitHub: karanmoods-ops
