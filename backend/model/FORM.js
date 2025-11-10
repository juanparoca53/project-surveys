import mongoose from 'mongoose';

const formSchema = new mongoose.Schema({

    id: {
        type: String,
        unique: true,
        required: true
    },

    question: {
        type: String,
        required: true
    },

    options: [
        {
            id: {
                    type: String,
                    unique: true,
                    required: true
                },
            option: String,
            summary: {
                type: Number,
                default: 0
            }
        }
    ],

    date: {
        type: Date,
        default: Date.now
    }
})

export default mongoose.model("Forms", formSchema);