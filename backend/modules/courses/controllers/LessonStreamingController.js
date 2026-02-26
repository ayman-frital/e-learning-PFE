import { LessonStreamingService } from '../services/LessonStreamingService.js';

export const streamLesson = async (req, res, next) => {
  try {
    const { id } = req.params;
    // req.user might be undefined if the route allows optional auth (for public previews)
    // or if auth middleware wasn't strict. 
    // We pass req.user to the service to decide.
    const user = req.user;

    const streamData = await LessonStreamingService.getLessonStream(id, user);
    res.status(200).json(streamData);
  } catch (error) {
    next(error);
  }
};