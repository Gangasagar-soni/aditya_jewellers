import {Router} from 'express'; import {getRates} from '../controllers/rateController.js'; const r=Router();r.get('/',getRates);export default r;
