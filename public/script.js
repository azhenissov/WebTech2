// Get DOM elements
const bmiForm = document.getElementById('bmiForm');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const resultSection = document.getElementById('resultSection');
const resultBox = document.getElementById('resultBox');
const bmiValueDisplay = document.getElementById('bmiValue');
const bmiCategoryDisplay = document.getElementById('bmiCategory');
const displayWeight = document.getElementById('displayWeight');
const displayHeight = document.getElementById('displayHeight');
const calculationDisplay = document.getElementById('calculation');
const resetBtn = document.getElementById('resetBtn');

// Form submission handler
bmiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  calculateBMI();
});

// Reset button handler
resetBtn.addEventListener('click', resetForm);

// Calculate BMI function
function calculateBMI() {
  const weight = parseFloat(weightInput.value);
  const height = parseFloat(heightInput.value);

  // Validation
  if (!weight || !height || weight <= 0 || height <= 0) {
    alert('Please enter valid weight and height values');
    return;
  }

  // BMI = weight (kg) / height² (m)
  const bmi = weight / (height * height);

  // Determine category and color
  let category = '';
  let categoryClass = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    categoryClass = 'underweight';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal Weight';
    categoryClass = 'normal';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    categoryClass = 'overweight';
  } else {
    category = 'Obese';
    categoryClass = 'obese';
  }

  // Update result display
  bmiValueDisplay.textContent = bmi.toFixed(2);
  bmiCategoryDisplay.textContent = category;
  displayWeight.textContent = weight;
  displayHeight.textContent = height;
  calculationDisplay.textContent = `${weight} / (${height}²) = ${bmi.toFixed(2)}`;

  // Update result box color
  resultBox.className = 'result-box ' + categoryClass;

  // Show result section and hide form
  resultSection.style.display = 'block';
  bmiForm.style.display = 'none';
}

// Reset form function
function resetForm() {
  bmiForm.reset();
  resultSection.style.display = 'none';
  bmiForm.style.display = 'block';
  weightInput.focus();
}

// Auto-focus on weight input when page loads
window.addEventListener('load', () => {
  weightInput.focus();
});

// Allow Enter key to submit form
document.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && (e.target === weightInput || e.target === heightInput)) {
    e.preventDefault();
    calculateBMI();
  }
});
