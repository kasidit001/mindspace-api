import * as chatService from "../../services/chat.service";
import type { Viewer } from "../../utils/courseAccess";
import type { StreamEvent } from "../../interfaces/chat.interface";

export function streamAnswer(question: string, viewer: Viewer): AsyncGenerator<StreamEvent> {
  return chatService.streamAnswer(question, viewer);
}
