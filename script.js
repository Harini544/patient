// modal close
const overlay = document.getElementById('overlay');
document.getElementById('closeModal').addEventListener('click', ()=> overlay.style.display='none');

// open doctor list toggle
const doctorToggle = document.getElementById('doctorToggle');
const doctorList = document.getElementById('doctorList');

function toggleDoctor(show){
  doctorList.style.display = show ? 'block' : 'none';
}

doctorToggle.addEventListener('click', (e) => {
  toggleDoctor(doctorList.style.display !== 'block');
});

// pick a doctor
doctorList.addEventListener('click', (e) => {
  if(e.target.classList.contains('item')){
    doctorToggle.querySelector('div').textContent = e.target.textContent;
    toggleDoctor(false);
  }
});

// close doctor list when clicking outside
document.addEventListener('click', (e) => {
  if(!doctorToggle.contains(e.target) && !doctorList.contains(e.target)){
    toggleDoctor(false);
  }
});

// small keyboard support
doctorToggle.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    toggleDoctor(doctorList.style.display !== 'block');
  } else if(e.key === 'Escape') toggleDoctor(false);
});

// Form submission to save appointment
document.getElementById('saveBtn').addEventListener('click', async (e) => {
  e.preventDefault();

  const form = document.getElementById('apptForm');
  const formData = new FormData(form);

  // Collect data
  const data = {
    patientSelect: document.getElementById('patientSelect').value,
    date: formData.get('date'),
    timeRange: formData.get('timeRange'),
    patientName: formData.get('patientName'),
    gender: formData.get('gender'),
    email: formData.get('email'),
    phoneCountry: formData.get('phoneCountry'),
    phoneNumber: formData.get('phoneNumber'),
    doctor: doctorToggle.querySelector('div').textContent,
    appointmentPriority: formData.get('appointmentPriority'),
    liveConsultant: formData.get('liveConsultant'),
    notes: formData.get('notes'),
    status: formData.get('status'),
    nurse: formData.get('nurse'),
    caseId: formData.get('caseId'),
    encounterId: formData.get('encounterId'),
    paymentMode: formData.get('paymentMode'),
    paymentStatus: formData.get('paymentStatus')
  };

  try {
    const response = await fetch('http://localhost:3000/api/appointments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert('Appointment saved successfully!');
      // Optionally close modal or reset form
      overlay.style.display = 'none';
    } else {
      alert('Error saving appointment.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error saving appointment.');
  }
});
