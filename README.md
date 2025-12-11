# BMI Calculator Web Application

A simple, elegant BMI (Body Mass Index) calculator built with Node.js and Express.

## Features

✓ Interactive HTML form for weight and height input  
✓ BMI calculation using the formula: BMI = weight(kg) / height²(m)  
✓ Four BMI categories with color-coded results:
  - **Underweight** (BMI < 18.5) - Blue
  - **Normal Weight** (18.5 ≤ BMI < 24.9) - Green
  - **Overweight** (25 ≤ BMI < 29.9) - Orange
  - **Obese** (BMI ≥ 30) - Red

✓ Beautiful responsive UI with gradient background  
✓ Instant calculation and result display  

## Project Structure

```
WebTech 2/
├── index.js          # Express server with routes
├── package.json      # Project dependencies
└── README.md         # This file
```

## Installation

1. Ensure Node.js and npm are installed
2. Navigate to the project directory:
   ```
   cd "c:\Users\Ilias\WebTech 2"
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Running the Application

```powershell
npm start
```

Or run directly with Node:
```powershell
node index.js
```

The server will start on `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Enter your weight (in kg) and height (in meters)
3. Click "Calculate BMI"
4. View your BMI result and category
5. Click "Calculate Again" to perform another calculation

## API Endpoints

### GET /
Returns the BMI calculator HTML form.

### POST /calculate-bmi
Calculates BMI from user input.

**Request Body:**
```json
{
  "weight": 70,
  "height": 1.75
}
```

**Response:**
HTML page displaying BMI result, category, and details.

## Example Calculations

| Weight | Height | BMI   | Category      |
|--------|--------|-------|---------------|
| 50     | 1.60   | 19.53 | Normal Weight |
| 70     | 1.75   | 22.86 | Normal Weight |
| 80     | 1.70   | 27.68 | Overweight    |
| 95     | 1.80   | 29.32 | Overweight    |
| 100    | 1.65   | 36.73 | Obese         |

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **HTML/CSS** - Frontend interface

## Stopping the Server

Press `Ctrl+C` in the terminal where the server is running, or:
```powershell
Stop-Process -Name node -Force
```

## License

MIT
