// test-backend.js
const axios = require('axios');
const API_BASE_URL = 'http://localhost:3001/api';

async function testConnection() {
  console.log('Testing backend connection...');

  try {
    // Test API base endpoint
    console.log('\n1. Testing API base endpoint...');
    const apiResponse = await axios.get(API_BASE_URL);
    console.log('✅ API base endpoint:', apiResponse.data);

    // Test students endpoint
    console.log('\n2. Testing students endpoint...');
    const studentsResponse = await axios.get(`${API_BASE_URL}/students`);
    console.log('✅ Students endpoint:', studentsResponse.data);

    // Test faculty login
    console.log('\n3. Testing faculty login...');
    const loginResponse = await axios.post(
      `${API_BASE_URL}/faculty/login`,
      {
        email: 'admin@absas.com',
        password: 'admin123'
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('✅ Login successful:', loginResponse.data);

    console.log('\n🎉 Backend API is working correctly!');
  } catch (error) {
    console.error('\n❌ Error testing backend:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error:', error.message);
    }
  }
}

testConnection();