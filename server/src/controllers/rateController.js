import asyncHandler from '../utils/asyncHandler.js'; import {rates} from '../services/rateService.js'; export const getRates=asyncHandler(async(req,res)=>res.json(await rates()));
