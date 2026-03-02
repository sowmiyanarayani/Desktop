const patients = [
  { name: "Ravi", days: 3, chargePerDay: 2000 },
  { name: "Anu", days: 2, chargePerDay: 1500 },
  { name: "Kiran", days: 5, chargePerDay: 1200 }
];

const patientInvoice = patients.map((patient) => {
  const patientBill = patient.days * patient.chargePerDay;
  const greaterThan5000 = patientBill > 5000;

  return {
    name: patient.name,
    bill: patientBill,
    highBill: greaterThan5000
  };
});

console.log(patientInvoice);
 const name = "sowmiya";
 const capitalCase = name[0].toUpperCase() + name.slice(1);
 console.log(capitalCase)