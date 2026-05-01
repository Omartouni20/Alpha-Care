import AnalyticsEvent from '../models/AnalyticsEvent.js';
import Contact from '../models/Contact.js';
import Story from '../models/Story.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const getClientIp = (req) => {
  return (
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    ''
  );
};

export const trackVisit = asyncHandler(async (req, res) => {
  const event = await AnalyticsEvent.create({
    eventType: 'page_visit',
    page: req.body.page,
    sessionId: req.body.sessionId || '',
    referrer: req.body.referrer || req.get('referer') || '',
    userAgent: req.get('user-agent') || '',
    ip: getClientIp(req)
  });

  res.status(201).json({
    success: true,
    message: 'Visit tracked',
    data: event
  });
});

export const trackSectionView = asyncHandler(async (req, res) => {
  const event = await AnalyticsEvent.create({
    eventType: 'section_view',
    page: req.body.page,
    section: req.body.section,
    sessionId: req.body.sessionId || '',
    referrer: req.body.referrer || req.get('referer') || '',
    userAgent: req.get('user-agent') || '',
    ip: getClientIp(req)
  });

  res.status(201).json({
    success: true,
    message: 'Section view tracked',
    data: event
  });
});

export const getAnalyticsOverview = asyncHandler(async (_req, res) => {
  const [
    totalVisits,
    uniqueVisitsAgg,
    totalSectionViews,
    storyCount,
    totalStoryViewsAgg,
    contactCount,
    unreadMessages,
    topPages,
    topSections,
    visitsOverTime
  ] = await Promise.all([
    AnalyticsEvent.countDocuments({ eventType: 'page_visit' }),
    AnalyticsEvent.aggregate([
      { $match: { eventType: 'page_visit', sessionId: { $ne: '' } } },
      { $group: { _id: '$sessionId' } },
      { $count: 'count' }
    ]),
    AnalyticsEvent.countDocuments({ eventType: 'section_view' }),
    Story.countDocuments(),
    Story.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]),
    Contact.countDocuments(),
    Contact.countDocuments({ status: 'new' }),
    AnalyticsEvent.aggregate([
      { $match: { eventType: 'page_visit' } },
      { $group: { _id: '$page', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]),
    AnalyticsEvent.aggregate([
      { $match: { eventType: 'section_view', section: { $ne: '' } } },
      { $group: { _id: '$section', count: { $sum: 1 }, page: { $first: '$page' } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]),
    AnalyticsEvent.aggregate([
      { $match: { eventType: 'page_visit' } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } },
      { $limit: 30 }
    ])
  ]);

  res.json({
    success: true,
    data: {
      totalVisits,
      uniqueVisits: uniqueVisitsAgg[0]?.count || 0,
      totalSectionViews,
      storyCount,
      totalStoryViews: totalStoryViewsAgg[0]?.total || 0,
      contactCount,
      unreadMessages,
      topPages,
      topSections,
      visitsOverTime
    }
  });
});

export const getTopPages = asyncHandler(async (_req, res) => {
  const pages = await AnalyticsEvent.aggregate([
    { $match: { eventType: 'page_visit' } },
    { $group: { _id: '$page', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  res.json({ success: true, data: pages });
});

export const getTopSections = asyncHandler(async (_req, res) => {
  const sections = await AnalyticsEvent.aggregate([
    { $match: { eventType: 'section_view', section: { $ne: '' } } },
    { $group: { _id: '$section', count: { $sum: 1 }, page: { $first: '$page' } } },
    { $sort: { count: -1 } }
  ]);

  res.json({ success: true, data: sections });
});
