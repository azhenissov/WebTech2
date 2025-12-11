const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint for BMI calculation
app.post('/api/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  // Validate inputs
  if (!weight || !height || isNaN(weight) || isNaN(height)) {
    return res.status(400).json({
      error: 'Invalid input. Please provide valid weight and height.'
    });
  }

  const w = parseFloat(weight);
  const h = parseFloat(height);

  // Validation for positive numbers
  if (w <= 0 || h <= 0) {
    return res.status(400).json({
      error: 'Weight and height must be positive numbers.'
    });
  }

  // BMI = weight (kg) / height² (m)
  const bmi = w / (h * h);

  // Return JSON response
  res.json({
    bmi: parseFloat(bmi.toFixed(2)),
    weight: w,
    height: h,
    calculation: `${w} / (${h}²) = ${bmi.toFixed(2)}`
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(port, () => {
  console.log('BMI Calculator server is running at http://localhost:' + port);
  console.log("Press Ctrl+C to stop the server");
});
