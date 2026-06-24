import express from 'express';
import { addItem, deleteItem, getAllItems, getSingleItem, updateItem } from '../controllers/inventoryController.js';
import {validateItem} from '../middleware/validation.js'

const router = express.Router()

router.post('/', validateItem, addItem)
router.put('/:id', validateItem, updateItem)
router.delete('/:id', deleteItem)
router.get('/', getAllItems)
router.get('/:id', getSingleItem)

export default router