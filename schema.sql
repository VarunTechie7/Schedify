CREATE DATABASE IF NOT EXISTS schedify;
USE schedify;

-- Users Table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    institution_type ENUM('school', 'college', 'coaching') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Timetables
CREATE TABLE timetables (
    timetable_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(150) NOT NULL,
    periods_per_day INT,
    working_days JSON, -- e.g., ["Monday","Tuesday","Wednesday"]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Period Timings
CREATE TABLE period_timings (
    timing_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    period_number INT,
    start_time TIME,
    end_time TIME,
    is_break BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE
);

-- Subjects / Courses
CREATE TABLE subjects (
    subject_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    subject_name VARCHAR(100),
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE
);

-- Teachers / Staff
CREATE TABLE teachers (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    teacher_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE
);

-- Classes / Batches / Years
CREATE TABLE classes (
    class_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    class_name VARCHAR(100),
    class_teacher_id INT,
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE,
    FOREIGN KEY (class_teacher_id) REFERENCES teachers(teacher_id) ON DELETE SET NULL
);

-- Rooms (Labs / Classrooms)
CREATE TABLE rooms (
    room_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    room_name VARCHAR(100),
    shared_with_class INT,
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE,
    FOREIGN KEY (shared_with_class) REFERENCES classes(class_id) ON DELETE SET NULL
);

-- Assignments (Lessons → Teachers + Classes + Rooms)
CREATE TABLE lesson_assignments (
    assignment_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    class_id INT,
    subject_id INT,
    teacher_id INT,
    room_id INT,
    lessons_per_week INT,
    period_length INT,
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(class_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES teachers(teacher_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES rooms(room_id) ON DELETE SET NULL
);

-- Constraints (For analysis & conflict resolution)
CREATE TABLE scheduling_constraints (
    constraint_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    constraint_type VARCHAR(100), -- e.g., "no_overlap", "max_periods_per_day"
    constraint_value VARCHAR(255),
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE
);

-- Final Generated Schedule (Optional Pre-Rendered Table)
CREATE TABLE generated_schedule (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT,
    class_id INT,
    day_of_week VARCHAR(20),
    period_number INT,
    subject_id INT,
    teacher_id INT,
    room_id INT,
    FOREIGN KEY (timetable_id) REFERENCES timetables(timetable_id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(class_id),
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id),
    FOREIGN KEY (teacher_id) REFERENCES teachers(teacher_id),
    FOREIGN KEY (room_id) REFERENCES rooms(room_id)
);
