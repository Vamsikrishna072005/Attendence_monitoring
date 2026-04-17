import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: () => new Date().toDateString(),
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'leave'],
      required: true,
    },
    remarks: String,
    class: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Attendance', attendanceSchema);
