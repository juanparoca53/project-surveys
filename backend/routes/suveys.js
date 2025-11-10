import express from 'express'
import { 
    createSuveys,
    delateSuveys, 
    editSuveys, 
    getByIdSuveys,
    getAllSuveys,
    voteSuveys } from '../controllers/suveysController.js'

const router = express.Router();
// Save
router.post("/", createSuveys);
router.get("/", getAllSuveys);
router.delete("/", delateSuveys);
router.post("/edit", editSuveys);
router.post("/vote", voteSuveys);
router.get("/:id", getByIdSuveys);

export default router;