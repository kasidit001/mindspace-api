import * as chatService from "../../services/chat.service";
import type { Viewer } from "../../utils/courseAccess";
import type { AskResult } from "../../interfaces/chat.interface";

export function askQuestion(question: string, viewer: Viewer): Promise<AskResult> {
  return chatService.askQuestion(question, viewer);
}
