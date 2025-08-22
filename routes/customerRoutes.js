import express from 'express'
import { checkAuth } from '../middlewares/authMiddleware.js'
import { createCustomer, deleteCustomer, getAllCustomers, getCustomerById, updateCustomer } from '../controller/customerController.js'

const customerRouter = express.Router()

customerRouter.post('/',checkAuth ,createCustomer)
customerRouter.get('/',checkAuth,getAllCustomers)
customerRouter.get('/:id',checkAuth,getCustomerById)
customerRouter.patch('/:id',checkAuth,updateCustomer)
customerRouter.delete('/:id',checkAuth,deleteCustomer)

export default customerRouter;