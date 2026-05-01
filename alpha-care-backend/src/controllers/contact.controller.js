import Contact from '../models/Contact.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createContact = asyncHandler(async (req, res) => {
  const contact = await Contact.create({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone || '',
    message: req.body.message
  });

  res.status(201).json({
    success: true,
    message: 'Message sent successfully',
    data: contact
  });
});

export const getContacts = asyncHandler(async (req, res) => {
  const status = req.query.status;
  const query = status ? { status } : {};

  const contacts = await Contact.find(query).sort({ createdAt: -1 });

  res.json({ success: true, data: contacts });
});

export const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    throw new ApiError(404, 'Message not found');
  }

  res.json({ success: true, data: contact });
});

export const updateContactStatus = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  if (!contact) {
    throw new ApiError(404, 'Message not found');
  }

  res.json({
    success: true,
    message: 'Message status updated successfully',
    data: contact
  });
});

export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    throw new ApiError(404, 'Message not found');
  }

  await contact.deleteOne();

  res.json({
    success: true,
    message: 'Message deleted successfully'
  });
});
