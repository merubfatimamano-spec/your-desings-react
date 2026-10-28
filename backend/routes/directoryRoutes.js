import express from 'express'
import {
  getRiders,
  getWorkers,
  registerRider,
  registerWorker,
} from '../controller/directoryController.js'

const router = express.Router()

router.get('/workers', getWorkers)
router.post('/workers', registerWorker)
router.get('/riders', getRiders)
router.post('/riders', registerRider)

export default router
