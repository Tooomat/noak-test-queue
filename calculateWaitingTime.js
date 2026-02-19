import { Queue } from "./Queue.js"

export function calculateWaitingTime(doctors, positionPatient) {
    if (!doctors || doctors.length <= 0) {
        throw new Error("At least one doctor avaible")
    }
    if (positionPatient <= 0) {
        throw new Error("Patient position at least 1")
    }

    const patientQueue = new Queue()
    for (let p = 1; p <= positionPatient; p++) {
        patientQueue.enqueue(p)
    }

    const doctorAvaibility = doctors.map((doctor) => ({
        doctor: doctor,
        avaibleAt: doctor.avaibleAt
    }))

    let waitTime = 0
    let assignedDoctor = null

    while(!patientQueue.isEmpty()) {
        const currentPosition = patientQueue.dequeue()

        doctorAvaibility.sort((A, B) => A.avaibleAt - B.avaibleAt)
        const nextDoctor = doctorAvaibility[0]

        if (currentPosition === positionPatient) {
            waitTime = nextDoctor.avaibleAt
            assignedDoctor = nextDoctor.doctor
        }

        nextDoctor.avaibleAt += nextDoctor.doctor.avarageConsultationTime
    }

    const estimatedConsultationEnd = waitTime + (assignedDoctor? assignedDoctor.avarageConsultationTime : 0)

    return {
        positionPatient,
        estimatedWaitTime: waitTime,
        unit: "minutes",
        assignedDoctor: assignedDoctor ? {
            name: assignedDoctor.name,
            avarageConsultationTime: assignedDoctor.avarageConsultationTime,
        } : null,
        estimatedConsultationStart: waitTime,
        estimatedConsultationEnd,
        summary: waitTime === 0 
            ? `Patient #${positionPatient} will be seen immediately by Dr. ${assignedDoctor?.name}`
            : `Patient #${positionPatient} waits ~${waitTime} min, seen by Dr. ${assignedDoctor?.name}`,    

    }
}