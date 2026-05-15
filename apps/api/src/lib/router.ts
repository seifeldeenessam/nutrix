import { Router } from 'express';

import auth from '../routes/auth';
import users from '../routes/users';

const router = Router();

export default (): Router => {
	auth(router);
	users(router);

	return router;
};
