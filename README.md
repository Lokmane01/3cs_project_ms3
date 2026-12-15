# ⚙️ Scheduling, Events & Attendance Microservice — Backend (MS3)

A **Node.js / ExpressJS** microservice managing timetables, school events, and student attendance within a **Private School Management Platform** built on a **Microservices & Event-Driven (CQRS)** architecture.

## 📌 Overview & Features

As part of a three-microservice system (alongside *Auth & User Management* and *Levels & Courses*), I designed and developed this microservice to handle:

* **Timetable Management (`Emplois du temps`):** REST APIs and scheduling logic to create, update, and validate class schedules while preventing room, teacher, and group conflicts.
* **School Events (`Événements`):** CRUD endpoints for school competitions, meetings, and workshops.
* **Student Attendance Tracking (`Suivi des absences`):** Daily/session-based absence recording.
* **Inter-Service Communication:** Integration with **Axon Server** to synchronize data across microservices.

## 🛠️ Tech Stack

* **Backend:** Node.js, ExpressJS
* **Messaging & Architecture:** Microservices, CQRS / Event-Driven Architecture, Axon Server
* **Database:** MongoDB
