import { Router } from 'express';
import { getAccounts, createAccount, deposit, withdraw, deleteAccount } from './../controllers/accountControl.js';

const router = Router();

router.get('/', getAccounts);
router.post('/', createAccount);
router.delete('/:id', deleteAccount);
router.put('/:id/deposit', deposit);
router.put('/:id/withdraw', withdraw);

export default router;