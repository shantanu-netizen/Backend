import express from 'express';
import { createUser } from './controllers/userController.mjs';
const router = express.Router();
router.get('/', (req, res) => {
    res.send("Hey this is golu backend")
})
router.post('/register',createUser)

export default router;
