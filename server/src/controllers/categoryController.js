import { validationResult } from 'express-validator';
import Category from '../models/Category.js';
import Jewellery from '../models/Jewellery.js';
import asyncHandler from '../utils/asyncHandler.js';
import { slugify } from '../utils/slug.js';
import { uploadBuffer } from '../services/uploadService.js';

function assertValid(req) { const errors = validationResult(req); if (!errors.isEmpty()) { const error = new Error(errors.array()[0].msg); error.status = 422; throw error; } }
export const list = asyncHandler(async (req, res) => { const includeInactive = req.query.all === 'true' && Boolean(req.admin); const categories = await Category.find(includeInactive ? {} : { active: true }).select('name slug parentGroup image displayOrder active').sort({ parentGroup: 1, displayOrder: 1, name: 1 }).lean(); res.json({ categories }); });
export const create = asyncHandler(async (req, res) => { assertValid(req); if (!req.file) { const error = new Error('Display image is required'); error.status = 422; throw error; } const name = req.body.name; const category = await Category.create({ ...req.body, name, slug: slugify(name), image: await uploadBuffer(req.file.buffer) }); res.status(201).json({ category }); });
export const update = asyncHandler(async (req, res) => { assertValid(req); const update = { ...req.body }; if (update.name) update.slug = slugify(update.name); if (req.file) update.image = await uploadBuffer(req.file.buffer); const category = await Category.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }); if (!category) return res.status(404).json({ message: 'Category not found' }); return res.json({ category }); });
export const status = asyncHandler(async (req, res) => { const category = await Category.findByIdAndUpdate(req.params.id, { active: req.body.active }, { new: true }); if (!category) return res.status(404).json({ message: 'Category not found' }); return res.json({ category }); });
export const remove = asyncHandler(async (req, res) => { if (await Jewellery.exists({ category: req.params.id })) return res.status(409).json({ message: 'Move or remove jewellery in this category before deleting it' }); const category = await Category.findByIdAndDelete(req.params.id); if (!category) return res.status(404).json({ message: 'Category not found' }); return res.status(204).end(); });
