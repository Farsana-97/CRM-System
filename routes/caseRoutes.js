import express from 'express'
import { checkAuth } from '../middlewares/authMiddleware.js'
import { createCase, deleteCase, getCaseById, getCases, updateCase } from '../controller/caseController.js'


const caseRouter = express.Router()

caseRouter.post('/',checkAuth,createCase)
caseRouter.get('/',checkAuth,getCases)
caseRouter.get('/:id',checkAuth,getCaseById)
caseRouter.patch('/:id',checkAuth,updateCase)
caseRouter.delete('/:id',checkAuth,deleteCase)


export default caseRouter;
