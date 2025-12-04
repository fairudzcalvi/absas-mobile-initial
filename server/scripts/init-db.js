const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDatabase() {
  // Create connection without database specified
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  });

  try {
    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`absas_db\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci`);
    console.log('Database created or already exists');

    // Switch to the database
    await connection.query('USE `absas_db`');

    // Create tables
    await connection.query(`
      CREATE TABLE IF NOT EXISTS \`students\` (
        \`Student_Record_ID\` int(11) NOT NULL AUTO_INCREMENT,
        \`Student_ID\` varchar(50) DEFAULT NULL,
        \`LRN_ID\` varchar(100) DEFAULT NULL,
        \`Student_First_Name\` varchar(100) DEFAULT NULL,
        \`Student_Middle_Name\` varchar(100) DEFAULT NULL,
        \`Student_Last_Name\` varchar(100) DEFAULT NULL,
        \`Student_Grade_Level\` varchar(50) DEFAULT NULL,
        \`Student_Enrollment_Date\` datetime DEFAULT NULL,
        \`Student_Password\` varchar(100) DEFAULT NULL,
        \`Student_Gender\` varchar(10) DEFAULT NULL,
        \`Student_Age\` int(11) DEFAULT NULL,
        \`Student_BirthDate\` date DEFAULT NULL,
        \`Student_Contact\` varchar(20) DEFAULT NULL,
        \`Student_Email\` varchar(50) DEFAULT NULL,
        \`Student_Guardian_Name\` varchar(50) DEFAULT NULL,
        \`Student_Guardian_Contact\` varchar(20) DEFAULT NULL,
        \`Student_Home_Address\` varchar(100) DEFAULT NULL,
        PRIMARY KEY (\`Student_Record_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS \`faculty\` (
        \`Faculty_Record_ID\` int(11) NOT NULL,
        \`Faculty_ID\` varchar(50) DEFAULT NULL,
        \`Employee_Number\` varchar(50) DEFAULT NULL,
        \`Faculty_First_Name\` varchar(50) DEFAULT NULL,
        \`Faculty_Last_Name\` varchar(50) DEFAULT NULL,
        \`Faculty_Department\` varchar(50) DEFAULT NULL,
        \`Faculty_Position\` varchar(50) DEFAULT NULL,
        \`Faculty_Hire_Date\` datetime DEFAULT NULL,
        \`Faculty_Employment_Status\` varchar(10) DEFAULT NULL,
        \`Faculty_Role\` varchar(50) DEFAULT NULL,
        \`Faculty_Subjects_Taught\` varchar(50) DEFAULT NULL,
        \`Faculty_Email_Address\` varchar(50) DEFAULT NULL,
        \`Faculty_Contact_Number\` varchar(50) DEFAULT NULL,
        \`Faculty_BirthDate\` datetime DEFAULT NULL,
        \`Faculty_Password\` varchar(50) DEFAULT NULL,
        \`Faculty_Address\` varchar(50) DEFAULT NULL,
        PRIMARY KEY (\`Faculty_Record_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS \`grade\` (
        \`Grade_ID\` int(11) NOT NULL AUTO_INCREMENT,
        \`Student_Record_ID\` int(11) DEFAULT NULL,
        \`q1_sub1\` int(11) DEFAULT 75,
        \`q1_sub2\` int(11) DEFAULT 75,
        \`q1_sub3\` int(11) DEFAULT 75,
        \`q1_sub4\` int(11) DEFAULT 75,
        \`q1_sub5\` int(11) DEFAULT 75,
        \`q1_sub6\` int(11) DEFAULT 75,
        \`q1_sub7\` int(11) DEFAULT 75,
        \`q2_sub1\` int(11) DEFAULT 75,
        \`q2_sub2\` int(11) DEFAULT 75,
        \`q2_sub3\` int(11) DEFAULT 75,
        \`q2_sub4\` int(11) DEFAULT 75,
        \`q2_sub5\` int(11) DEFAULT 75,
        \`q2_sub6\` int(11) DEFAULT 75,
        \`q2_sub7\` int(11) DEFAULT 75,
        \`q3_sub1\` int(11) DEFAULT 75,
        \`q3_sub2\` int(11) DEFAULT 75,
        \`q3_sub3\` int(11) DEFAULT 75,
        \`q3_sub4\` int(11) DEFAULT 75,
        \`q3_sub5\` int(11) DEFAULT 75,
        \`q3_sub6\` int(11) DEFAULT 75,
        \`q3_sub7\` int(11) DEFAULT 75,
        \`q4_sub1\` int(11) DEFAULT 75,
        \`q4_sub2\` int(11) DEFAULT 75,
        \`q4_sub3\` int(11) DEFAULT 75,
        \`q4_sub4\` int(11) DEFAULT 75,
        \`q4_sub5\` int(11) DEFAULT 75,
        \`q4_sub6\` int(11) DEFAULT 75,
        \`q4_sub7\` int(11) DEFAULT 75,
        PRIMARY KEY (\`Grade_ID\`),
        KEY \`Student_Record_ID\` (\`Student_Record_ID\`),
        CONSTRAINT \`grade_ibfk_1\` FOREIGN KEY (\`Student_Record_ID\`) REFERENCES \`students\` (\`Student_Record_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS \`attendances\` (
        \`Attendance_ID\` int(11) NOT NULL AUTO_INCREMENT,
        \`Student_Record_ID\` varchar(50) NOT NULL,
        \`Subject_ID\` int(11) DEFAULT NULL,
        \`Attendance_Date\` date NOT NULL,
        PRIMARY KEY (\`Attendance_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);

    // Insert sample data
    await connection.query(`
      INSERT IGNORE INTO \`faculty\` 
      (\`Faculty_Record_ID\`, \`Faculty_ID\`, \`Employee_Number\`, \`Faculty_First_Name\`, \`Faculty_Last_Name\`, \`Faculty_Department\`, \`Faculty_Position\`, \`Faculty_Hire_Date\`, \`Faculty_Employment_Status\`, \`Faculty_Role\`, \`Faculty_Subjects_Taught\`, \`Faculty_Email_Address\`, \`Faculty_Contact_Number\`, \`Faculty_BirthDate\`, \`Faculty_Password\`, \`Faculty_Address\`) 
      VALUES 
      (0, 'F009', 'EMO', 'KK', 'kkk', 'Elementary', 'Teacher', '2025-12-05 00:00:00', 'Active', 'Teacher', 'English', 'kkk@gmail.com', '54454646', '2025-12-03 00:00:00', 'kkk', 'KKK');
    `);

    await connection.query(`
      INSERT IGNORE INTO \`students\` 
      (\`Student_Record_ID\`, \`Student_ID\`, \`LRN_ID\`, \`Student_First_Name\`, \`Student_Middle_Name\`, \`Student_Last_Name\`, \`Student_Grade_Level\`, \`Student_Enrollment_Date\`, \`Student_Password\`, \`Student_Gender\`, \`Student_Age\`, \`Student_BirthDate\`, \`Student_Contact\`, \`Student_Email\`, \`Student_Guardian_Name\`, \`Student_Guardian_Contact\`, \`Student_Home_Address\`) 
      VALUES 
      (1, 'S007', 'rr3', 'KK', 'KK', 'kkk', '1', '2025-12-03 00:00:00', 'kkk', 'Male', 12, '2025-12-11', '5545', 'kkk@gmail.com', 'KKK', '66565', 'KKK'),
      (2, 'S007', 'rr3', 'KK', 'KK', 'kkk', '3', '2025-12-04 00:00:00', 'kkk', 'Male', 12, '2025-12-11', '5545', 'kkk1@gmail.com', 'KKK', '66565', 'KKK'),
      (4, 'S007', 'GDD', 'GDD', 'KK', 'kkk', '1', '2025-12-04 00:00:00', 'GDD', 'Male', 12, '2025-12-11', '5545', 'GDD@gmail.com', 'KKK', '66565', 'KKK');
    `);

    await connection.query(`
      INSERT IGNORE INTO \`grade\` 
      (\`Grade_ID\`, \`Student_Record_ID\`, \`q1_sub1\`, \`q1_sub2\`, \`q1_sub3\`, \`q1_sub4\`, \`q1_sub5\`, \`q1_sub6\`, \`q1_sub7\`, \`q2_sub1\`, \`q2_sub2\`, \`q2_sub3\`, \`q2_sub4\`, \`q2_sub5\`, \`q2_sub6\`, \`q2_sub7\`, \`q3_sub1\`, \`q3_sub2\`, \`q3_sub3\`, \`q3_sub4\`, \`q3_sub5\`, \`q3_sub6\`, \`q3_sub7\`, \`q4_sub1\`, \`q4_sub2\`, \`q4_sub3\`, \`q4_sub4\`, \`q4_sub5\`, \`q4_sub6\`, \`q4_sub7\`) 
      VALUES 
      (1, 1, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75),
      (2, 2, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75);
    `);

    console.log('Database tables created and sample data inserted successfully!');

  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    await connection.end();
  }
}

initializeDatabase();
