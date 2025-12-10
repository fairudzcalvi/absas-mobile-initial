-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 10, 2025 at 03:45 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `absas_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE `attendance` (
  `Attendance_ID` int(11) NOT NULL,
  `Student_Record_ID` int(11) NOT NULL,
  `Date` date NOT NULL,
  `Status` enum('present','absent','late','excused') NOT NULL,
  `Remarks` text DEFAULT NULL,
  `Created_At` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`Attendance_ID`, `Student_Record_ID`, `Date`, `Status`, `Remarks`, `Created_At`) VALUES
(1, 1, '2025-12-01', 'present', 'On time', '2025-12-04 15:26:29'),
(2, 1, '2025-12-02', 'late', 'Arrived 15 minutes late', '2025-12-04 15:26:29'),
(3, 2, '2025-12-01', 'present', 'On time', '2025-12-04 15:26:29'),
(4, 2, '2025-12-02', 'absent', 'Sick leave', '2025-12-04 15:26:29'),
(5, 1, '2025-12-04', 'present', 'On time', '2025-12-04 15:30:19');

-- --------------------------------------------------------

--
-- Table structure for table `attendances`
--

CREATE TABLE `attendances` (
  `Attendance_ID` int(11) NOT NULL,
  `Student_Record_ID` varchar(50) NOT NULL,
  `Subject_ID` int(11) DEFAULT NULL,
  `Attendance_Date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `faculty`
--

CREATE TABLE `faculty` (
  `Faculty_Record_ID` int(11) NOT NULL,
  `Faculty_ID` varchar(50) DEFAULT NULL,
  `Employee_Number` varchar(50) DEFAULT NULL,
  `Faculty_First_Name` varchar(50) DEFAULT NULL,
  `Faculty_Last_Name` varchar(50) DEFAULT NULL,
  `Faculty_Department` varchar(50) DEFAULT NULL,
  `Faculty_Position` varchar(50) DEFAULT NULL,
  `Faculty_Hire_Date` datetime DEFAULT NULL,
  `Faculty_Employment_Status` varchar(10) DEFAULT NULL,
  `Faculty_Role` varchar(50) DEFAULT NULL,
  `Faculty_Subjects_Taught` varchar(50) DEFAULT NULL,
  `Faculty_Email_Address` varchar(50) DEFAULT NULL,
  `Faculty_Contact_Number` varchar(50) DEFAULT NULL,
  `Faculty_BirthDate` datetime DEFAULT NULL,
  `Faculty_Password` varchar(50) DEFAULT NULL,
  `Faculty_Address` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `faculty`
--

INSERT INTO `faculty` (`Faculty_Record_ID`, `Faculty_ID`, `Employee_Number`, `Faculty_First_Name`, `Faculty_Last_Name`, `Faculty_Department`, `Faculty_Position`, `Faculty_Hire_Date`, `Faculty_Employment_Status`, `Faculty_Role`, `Faculty_Subjects_Taught`, `Faculty_Email_Address`, `Faculty_Contact_Number`, `Faculty_BirthDate`, `Faculty_Password`, `Faculty_Address`) VALUES
(1, 'F009', 'EMO', 'KK', 'kkk', 'Elementary', 'Teacher', '2025-12-05 00:00:00', 'Active', 'Teacher', 'English', 'kkk@gmail.com', '54454646', '2025-12-03 00:00:00', 'kkk', 'KKK'),
(2, 'F010', NULL, 'Jane', 'Smith', NULL, NULL, '2025-12-04 23:07:38', NULL, NULL, NULL, 'jane.smith@school.edu', NULL, NULL, 'secure123', NULL),
(3, 'F010', NULL, 'Jane', 'Smith', NULL, NULL, '2025-12-04 23:07:45', NULL, NULL, NULL, 'jane.smith@school.edu', NULL, NULL, 'secure123', NULL),
(4, 'F009', 'EMO', 'KK', 'kkk', 'Elementary', 'Teacher', '2025-12-05 00:00:00', 'Active', 'Teacher', 'English', 'kkk@gmail.com', '54454646', '2025-12-03 00:00:00', 'kkk', 'KKK'),
(5, 'F009', 'EMO', 'KK', 'kkk', 'Elementary', 'Teacher', '2025-12-05 00:00:00', 'Active', 'Teacher', 'English', 'kkk@gmail.com', '54454646', '2025-12-03 00:00:00', 'kkk', 'KKK'),
(6, 'F009', 'EMO', 'KK', 'kkk', 'Elementary', 'Teacher', '2025-12-05 00:00:00', 'Active', 'Teacher', 'English', 'kkk@gmail.com', '54454646', '2025-12-03 00:00:00', 'kkk', 'KKK'),
(7, 'F009', 'EMO', 'KK', 'kkk', 'Elementary', 'Teacher', '2025-12-05 00:00:00', 'Active', 'Teacher', 'English', 'kkk@gmail.com', '54454646', '2025-12-03 00:00:00', 'kkk', 'KKK');

-- --------------------------------------------------------

--
-- Table structure for table `grade`
--

CREATE TABLE `grade` (
  `Grade_ID` int(11) NOT NULL,
  `Student_Record_ID` int(11) DEFAULT NULL,
  `q1_sub1` int(11) DEFAULT 75,
  `q1_sub2` int(11) DEFAULT 75,
  `q1_sub3` int(11) DEFAULT 75,
  `q1_sub4` int(11) DEFAULT 75,
  `q1_sub5` int(11) DEFAULT 75,
  `q1_sub6` int(11) DEFAULT 75,
  `q1_sub7` int(11) DEFAULT 75,
  `q2_sub1` int(11) DEFAULT 75,
  `q2_sub2` int(11) DEFAULT 75,
  `q2_sub3` int(11) DEFAULT 75,
  `q2_sub4` int(11) DEFAULT 75,
  `q2_sub5` int(11) DEFAULT 75,
  `q2_sub6` int(11) DEFAULT 75,
  `q2_sub7` int(11) DEFAULT 75,
  `q3_sub1` int(11) DEFAULT 75,
  `q3_sub2` int(11) DEFAULT 75,
  `q3_sub3` int(11) DEFAULT 75,
  `q3_sub4` int(11) DEFAULT 75,
  `q3_sub5` int(11) DEFAULT 75,
  `q3_sub6` int(11) DEFAULT 75,
  `q3_sub7` int(11) DEFAULT 75,
  `q4_sub1` int(11) DEFAULT 75,
  `q4_sub2` int(11) DEFAULT 75,
  `q4_sub3` int(11) DEFAULT 75,
  `q4_sub4` int(11) DEFAULT 75,
  `q4_sub5` int(11) DEFAULT 75,
  `q4_sub6` int(11) DEFAULT 75,
  `q4_sub7` int(11) DEFAULT 75
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `grade`
--

INSERT INTO `grade` (`Grade_ID`, `Student_Record_ID`, `q1_sub1`, `q1_sub2`, `q1_sub3`, `q1_sub4`, `q1_sub5`, `q1_sub6`, `q1_sub7`, `q2_sub1`, `q2_sub2`, `q2_sub3`, `q2_sub4`, `q2_sub5`, `q2_sub6`, `q2_sub7`, `q3_sub1`, `q3_sub2`, `q3_sub3`, `q3_sub4`, `q3_sub5`, `q3_sub6`, `q3_sub7`, `q4_sub1`, `q4_sub2`, `q4_sub3`, `q4_sub4`, `q4_sub5`, `q4_sub6`, `q4_sub7`) VALUES
(1, 1, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75),
(2, 2, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75);

-- --------------------------------------------------------

--
-- Table structure for table `grades`
--

CREATE TABLE `grades` (
  `Grade_ID` int(11) NOT NULL,
  `Student_Record_ID` int(11) NOT NULL,
  `subject` varchar(100) NOT NULL,
  `grade` varchar(10) NOT NULL,
  `semester` varchar(20) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `grades`
--

INSERT INTO `grades` (`Grade_ID`, `Student_Record_ID`, `subject`, `grade`, `semester`, `created_at`, `updated_at`) VALUES
(1, 1, 'Mathematics', '95', '1', '2025-12-04 15:29:42', '2025-12-04 15:30:07'),
(2, 1, 'Science', 'B+', '1st Semester 2025', '2025-12-04 15:29:42', '2025-12-04 15:29:42'),
(3, 1, 'English', 'A-', '1st Semester 2025', '2025-12-04 15:29:42', '2025-12-04 15:29:42'),
(4, 2, 'Mathematics', 'B', '1st Semester 2025', '2025-12-04 15:29:42', '2025-12-04 15:29:42'),
(5, 2, 'Science', 'A', '1st Semester 2025', '2025-12-04 15:29:42', '2025-12-04 15:29:42');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `Student_Record_ID` int(11) NOT NULL,
  `Student_ID` varchar(50) DEFAULT NULL,
  `LRN_ID` varchar(100) DEFAULT NULL,
  `Student_First_Name` varchar(100) DEFAULT NULL,
  `Student_Middle_Name` varchar(100) DEFAULT NULL,
  `Student_Last_Name` varchar(100) DEFAULT NULL,
  `Student_Grade_Level` varchar(50) DEFAULT NULL,
  `Student_Enrollment_Date` datetime DEFAULT NULL,
  `Student_Password` varchar(100) DEFAULT NULL,
  `Student_Gender` varchar(10) DEFAULT NULL,
  `Student_Age` int(11) DEFAULT NULL,
  `Student_BirthDate` date DEFAULT NULL,
  `Student_Contact` varchar(20) DEFAULT NULL,
  `Student_Email` varchar(50) DEFAULT NULL,
  `Student_Guardian_Name` varchar(50) DEFAULT NULL,
  `Student_Guardian_Contact` varchar(20) DEFAULT NULL,
  `Student_Home_Address` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`Student_Record_ID`, `Student_ID`, `LRN_ID`, `Student_First_Name`, `Student_Middle_Name`, `Student_Last_Name`, `Student_Grade_Level`, `Student_Enrollment_Date`, `Student_Password`, `Student_Gender`, `Student_Age`, `Student_BirthDate`, `Student_Contact`, `Student_Email`, `Student_Guardian_Name`, `Student_Guardian_Contact`, `Student_Home_Address`) VALUES
(1, 'S0011', 'LRN - 1001', 'Katherine', 'Jonk', 'Sampang', '1', '2025-12-03 00:00:00', 'Kath123', 'Male', 12, '2005-03-02', '09937073145', 'Kath@gmail.com', 'Leonal Sampang', '0998667675', '-'),
(2, 'S001', 'rr3', 'KK', 'KK', 'kkk', '3', '2025-12-04 00:00:00', 'kkk', 'Male', 12, '2025-12-11', '5545', 'kkk1@gmail.com', 'KKK', '66565', 'KKK'),
(4, 'S007', 'GDD', 'GD ', 'KK', 'Dragon', '1', '2025-12-04 00:00:00', 'GDD', 'Male', 12, '2025-12-11', '5545', 'GDD@gmail.com', 'KKK', '66565', 'KKK'),
(5, 'S013', NULL, 'Jane', NULL, 'Boe', '10', '2025-12-04 22:17:51', '12345', NULL, NULL, NULL, NULL, 'janeboe@school.edu', NULL, NULL, NULL),
(6, 'S011', NULL, 'Test', NULL, 'User', '10', '2025-12-04 22:18:02', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(7, 'S012', NULL, 'UpdatedName', NULL, 'Name', '10', '2025-12-04 22:18:15', NULL, NULL, NULL, NULL, '1234567890', 'updated.email@example.com', NULL, NULL, NULL),
(9, 'S999', NULL, 'John', NULL, 'Doe', '10', '2025-12-04 22:47:12', '12345', NULL, NULL, NULL, '1234567890', 'john.doe@example.com', NULL, NULL, NULL),
(10, 'S0011', 'LRN - 1001', 'Katherine', 'Jonk', 'Sampang', '1', '2025-12-03 00:00:00', 'Kath123', 'Male', 12, '2005-03-02', '09937073145', 'Kath@gmail.com', 'Leonal Sampang', '0998667675', 'Upper Calarian');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`Attendance_ID`),
  ADD KEY `Student_Record_ID` (`Student_Record_ID`);

--
-- Indexes for table `attendances`
--
ALTER TABLE `attendances`
  ADD PRIMARY KEY (`Attendance_ID`);

--
-- Indexes for table `faculty`
--
ALTER TABLE `faculty`
  ADD PRIMARY KEY (`Faculty_Record_ID`);

--
-- Indexes for table `grade`
--
ALTER TABLE `grade`
  ADD PRIMARY KEY (`Grade_ID`),
  ADD KEY `Student_Record_ID` (`Student_Record_ID`);

--
-- Indexes for table `grades`
--
ALTER TABLE `grades`
  ADD PRIMARY KEY (`Grade_ID`),
  ADD KEY `Student_Record_ID` (`Student_Record_ID`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`Student_Record_ID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attendance`
--
ALTER TABLE `attendance`
  MODIFY `Attendance_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `attendances`
--
ALTER TABLE `attendances`
  MODIFY `Attendance_ID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `faculty`
--
ALTER TABLE `faculty`
  MODIFY `Faculty_Record_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `grade`
--
ALTER TABLE `grade`
  MODIFY `Grade_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `grades`
--
ALTER TABLE `grades`
  MODIFY `Grade_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `Student_Record_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attendance`
--
ALTER TABLE `attendance`
  ADD CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`Student_Record_ID`) REFERENCES `students` (`Student_Record_ID`) ON DELETE CASCADE;

--
-- Constraints for table `grade`
--
ALTER TABLE `grade`
  ADD CONSTRAINT `grade_ibfk_1` FOREIGN KEY (`Student_Record_ID`) REFERENCES `students` (`Student_Record_ID`);

--
-- Constraints for table `grades`
--
ALTER TABLE `grades`
  ADD CONSTRAINT `grades_ibfk_1` FOREIGN KEY (`Student_Record_ID`) REFERENCES `students` (`Student_Record_ID`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
