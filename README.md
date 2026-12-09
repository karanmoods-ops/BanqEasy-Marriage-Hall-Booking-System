# BanqEasy – Marriage Hall Booking System

## 📌 Project Overview

BanqEasy – Marriage Hall Booking System is a web-based application developed using Java, Spring Boot, and MySQL. It helps manage marriage hall reservations efficiently by allowing users to create, view, search, update, and delete booking records.

The application provides RESTful APIs for managing marriage hall bookings. It also includes a user-friendly web interface to manage reservations, check booking availability, and generate booking reports.

## 🎯 Objectives

- To manage marriage hall bookings digitally.
- To reduce manual reservation and record-keeping work.
- To provide easy access to customer and booking information.
- To prevent duplicate bookings for the same hall and event date.
- To perform CRUD operations efficiently.
- To generate booking reports based on event dates, hall capacity, and booking status.

## 🚀 Features

- **Create Booking:** Add customer details, hall name, event date, hall capacity, rent amount, and booking status.
- **View Bookings:** Retrieve and display all marriage hall booking records.
- **Search Bookings:** Find booking records using Booking ID.
- **Update Booking:** Modify existing customer and booking details.
- **Delete Booking:** Remove existing booking records.
- **Date-wise Report:** Retrieve bookings within a specified event date range.
- **Capacity-wise Report:** Filter bookings based on minimum hall capacity.
- **Status-wise Report:** Display bookings based on CONFIRMED, PENDING, or CANCELLED status.
- **Duplicate Booking Prevention:** Prevent multiple active bookings for the same hall on the same event date.
- **Input Validation:** Validate customer names, hall names, event dates, hall capacity, rent amount, and booking status.
- **Exception Handling:** Handle errors such as invalid requests, missing records, and duplicate bookings.
- **Dashboard:** Display total bookings and confirmed, pending, and cancelled booking statistics.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming |
| Spring Boot 3.3.5 | Application development |
| Spring Web | Developing RESTful APIs |
| Spring Data JPA | Database operations |
| MySQL | Database management |
| Maven | Dependency management and build |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Bootstrap 5.3.3 | Responsive user interface |
| REST API | Communication between frontend and backend |
| Docker | Application containerization |

## 🏗️ Project Architecture

The project follows a layered architecture:

- **Controller Layer:** Handles HTTP requests and REST API endpoints for managing hall bookings.
- **Service Layer:** Contains business logic, booking management, and duplicate booking validation.
- **Repository Layer:** Communicates with the MySQL database using Spring Data JPA.
- **Entity Layer:** Represents the marriage hall booking database table.
- **DTO Layer:** Transfers booking information between the frontend and backend.
- **Exception Layer:** Handles application errors, booking conflicts, and records not found.

## 📂 Project Structure

```text
BanqEasy-Marriage-Hall-Booking-System/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/marriagehall/
│       │       ├── MarriageHallBookingApplication.java
│       │       │
│       │       ├── controller/
│       │       │   └── MarriageHallController.java
│       │       │
│       │       ├── dto/
│       │       │   └── HallBookingDTO.java
│       │       │
│       │       ├── entity/
│       │       │   └── MarriageHallBooking.java
│       │       │
│       │       ├── exception/
│       │       │   ├── BookingConflictException.java
│       │       │   ├── GlobalExceptionHandler.java
│       │       │   └── ResourceNotFoundException.java
│       │       │
│       │       ├── repository/
│       │       │   └── MarriageHallRepository.java
│       │       │
│       │       └── service/
│       │           ├── MarriageHallService.java
│       │           └── MarriageHallServiceImpl.java
│       │
│       └── resources/
│           ├── application.properties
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
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

Open the cloned project in Eclipse, Spring Tool Suite, IntelliJ IDEA, or Visual Studio Code.

### Step 3: Install Requirements

Make sure you have installed:

- Java JDK 17 or above
- MySQL Server
- Apache Maven
- Eclipse / Spring Tool Suite or Visual Studio Code

### Step 4: Configure MySQL Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE marriage_hall_db;
```

Alternatively, execute the provided `database.sql` file to create the database and booking table.

Open `src/main/resources/application.properties` and configure your MySQL username and password:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/marriage_hall_db?createDatabaseIfNotExist=true

spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL password.

### Step 5: Run the Application

Using Maven:

```bash
mvn spring-boot:run
```

Or run the main Java class:

`MarriageHallBookingApplication.java`

### Step 6: Open the Application

After successfully starting the Spring Boot application, open:

http://localhost:8080/

The BanqEasy marriage hall booking management dashboard will be displayed.

## 🔗 REST API Endpoints

Base URL:

`http://localhost:8080/api/v1/hall-bookings`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/hall-bookings` | Create a new booking |
| GET | `/api/v1/hall-bookings` | View all bookings |
| GET | `/api/v1/hall-bookings/{id}` | Search booking by ID |
| PUT | `/api/v1/hall-bookings/{id}` | Update booking details |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete booking record |
| GET | `/api/v1/hall-bookings/reports/dates?start=2027-01-01&end=2027-12-31` | Filter bookings by event date range |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=100` | Filter by minimum hall capacity |
| GET | `/api/v1/hall-bookings/reports/status?status=CONFIRMED` | Filter by booking status |

## 📥 Sample JSON Request

To create a new marriage hall booking, send a POST request with the following JSON:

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

**Valid Booking Statuses:**
- CONFIRMED
- PENDING
- CANCELLED

## 🗄️ Database Structure

**Database Name:** `marriage_hall_db`

**Table Name:** `MarriageHallBookings`

| Column Name | Data Type | Description |
|---|---|---|
| BookingID | INT | Primary key, auto-increment |
| CustomerName | VARCHAR(100) | Customer name |
| HallName | VARCHAR(100) | Marriage hall name |
| EventDate | DATE | Event date |
| HallCapacity | INT | Maximum guest capacity |
| RentAmount | DECIMAL(10,2) | Hall rental amount |
| BookingStatus | VARCHAR(20) | Booking status |

## 🔒 Validation and Exception Handling

The application includes validation rules to maintain data accuracy:

- Customer name cannot be empty.
- Customer name must contain only letters and spaces.
- Customer name must not exceed 100 characters.
- Hall name cannot be empty.
- Hall name must not exceed 100 characters.
- Event date must be in the future.
- Hall capacity must be greater than 50.
- Rent amount must be greater than zero.
- Booking status must be CONFIRMED, PENDING, or CANCELLED.
- The same hall cannot have two non-cancelled bookings on the same event date.
- Appropriate error responses are provided when a booking record is not found.

**HTTP Error Handling:**

- 400 – Bad Request
- 404 – Not Found
- 409 – Conflict

## 🔮 Future Enhancements

- Customer login and authentication.
- Admin dashboard with additional management features.
- Online payment integration.
- Email and SMS booking confirmations.
- Hall availability calendar.
- PDF and Excel booking report generation.
- Customer feedback and rating system.

## 👨‍💻 Author

Developed as an academic project.

## 📜 License

This project is intended for educational and learning purposes.

## 📸 Screenshots

##output 1 : 

<img width="1897" height="962" alt="Dashboarad" src="https://github.com/user-attachments/assets/fd15a4c4-498e-473f-b7a7-8246406c85c0" />

##output 2 :

<img width="1872" height="702" alt="Bookind directory" src="https://github.com/user-attachments/assets/d9b5b98c-17b9-4766-aad7-eedaffea25d4" />

##output 3 : 

<img width="1825" height="492" alt="booking reports" src="https://github.com/user-attachments/assets/a273a0df-4e2e-46dc-a8f4-f1703129b394" />

##output 4 : 

<img width="1917" height="976" alt="Booking" src="https://github.com/user-attachments/assets/95265ed4-691b-4de0-aa30-69dd42bf5721" />

##output 5 : 

<img width="1827" height="932" alt="Edit bookin" src="https://github.com/user-attachments/assets/76dab5ca-d513-459e-a64f-349dd4f31a8b" />

##output 6 : 

<img width="1892" height="780" alt="delete boking" src="https://github.com/user-attachments/assets/8abb50d3-b3bb-4e9c-bcb9-a7c2ddb1141c" />


