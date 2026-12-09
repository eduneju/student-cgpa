# Student Management System

**Course:** CSC 317 — System Analysis and Design  
**Project type:** Beginner web application  
**Technologies:** HTML, CSS, JavaScript

## 1. Project overview
The Student Management System is a small browser-based application for keeping basic student records. It lets a user add student information, search records, view simple statistics, and delete records.

## 2. Problem statement
Keeping student details in notebooks or scattered files can make records difficult to search, update, and maintain. This project demonstrates a simple digital approach to organising student information.

## 3. Aim and objectives
The aim is to demonstrate how a basic information system can organise student records.

Objectives:
- Add a student's name, registration number, department, and gender.
- Display saved records in a table.
- Search records by name, registration number, department, or gender.
- Prevent duplicate registration numbers.
- Delete records that are no longer needed.
- Display total, male, and female student counts.

## 4. System requirements
- A modern web browser.
- No installation or internet connection is required after the files are downloaded.
- JavaScript enabled in the browser.

## 5. System design
### Inputs
Student name, registration number, department, and gender.

### Processes
The application validates fields, checks for duplicate registration numbers, stores records in the browser's local storage, and filters records during search.

### Outputs
A table of student records and summary counts.

### Basic workflow
1. User opens `index.html`.
2. User enters student details and selects **Add student**.
3. The system validates the details and saves the record in the current browser.
4. User searches records or deletes a record when needed.

## 6. How to run
1. Download or clone this repository.
2. Open `index.html` in a web browser.
3. Add a few sample student records to test the features.

## 7. Important limitations
- This is a learning/demo project, not a production school database.
- Records are stored only in the current browser on the current device; they are not automatically shared with a lecturer or other users.
- There is no login, cloud database, or role-based access control.
- Do not enter real confidential student information into this demo.

## 8. Possible future improvements
- Add a secure backend database.
- Add login and access permissions.
- Add editing and export-to-CSV features.
- Add course registration and result management.

## 9. Academic note
This sample project was prepared as a starter for a CSC 317 assignment. Review the code, test it, and make sure you understand and can explain its features before submitting it. Follow your lecturer's rules on the use of AI assistance.
