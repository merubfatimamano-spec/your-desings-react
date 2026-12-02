import express from 'express'
import {
  getRiders,
  getWorkers,
  registerRider,
  registerWorker,
} from '../controller/directoryController.js'
import auth from '../middleware/auth.js'
import authorizeRole from '../middleware/authorizeRole.js'

const router = express.Router()

router.get('/workers', auth, authorizeRole('admin'), getWorkers)
router.post('/workers', registerWorker)
router.get('/riders', auth, authorizeRole('admin'), getRiders)
router.post('/riders', registerRider)

export default router
