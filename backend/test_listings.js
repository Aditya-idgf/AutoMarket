const http = require('http');

const data = JSON.stringify({ email: 'user2@example.com', password: 'User@123' });

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (d) => body += d);
  res.on('end', () => {
    const response = JSON.parse(body);
    const token = response.data.token;
    
    // Fetch listings
    const fetchOptions = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/my-listings/cars',
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
    
    const fetchReq = http.request(fetchOptions, (fetchRes) => {
      let fetchBody = '';
      fetchRes.on('data', (d) => fetchBody += d);
      fetchRes.on('end', () => {
        console.log(JSON.stringify(JSON.parse(fetchBody), null, 2));
      });
    });
    fetchReq.end();
  });
});

req.write(data);
req.end();
