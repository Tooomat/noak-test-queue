import { Doctor } from './Doctor.js'
import { calculateWaitingTime } from './calculateWaitingTime.js'

const doctors = [
    new Doctor("Agus", 3),
    new Doctor("Kusuma", 4),
    new Doctor("Moeloik", 5),
]

const patients = [1, 2, 3, 4, 5, 10]

console.log("========================== Patient Wait Time Estimator ==========================\n");
console.log(
    "Doctors:",
    doctors.map(
        (d) => `Dr. ${d.name} (avg ${d.avarageConsultationTime} min)`
    ).join(", "),
    "\n"
)

patients.forEach((pos) => {
    const result = calculateWaitingTime(doctors, pos);
    console.log(
        `#${String(pos).padStart(2)}: wait ${String(result.estimatedWaitTime).padStart(2)} min | ${result.summary}`
    )
})