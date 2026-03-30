function handleSubmit() {

  // Get the values the user typed
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // Get the error message elements
  const nameErr = document.getElementById('name-err');
  const phoneErr = document.getElementById('phone-err');

  // Hide any previous error messages
  nameErr.style.display = 'none';
  phoneErr.style.display = 'none';

  // Track if the form is valid
  let valid = true;

  // Check if name is empty
  if (!name) {
    nameErr.style.display = 'block';
    valid = false;
  }

  // Check if phone number is valid (at least 7 digits)
  if (!phone || !/^[\d\s\+\-\(\)]{7,}$/.test(phone)) {
    phoneErr.style.display = 'block';
    valid = false;
  }

  // If everything is valid, show the success screen
  if (valid) {
    document.getElementById('submitted-name').textContent = name.split(' ')[0];
    document.getElementById('form-view').style.display = 'none';
    document.getElementById('success-view').style.display = 'block';
  }

}