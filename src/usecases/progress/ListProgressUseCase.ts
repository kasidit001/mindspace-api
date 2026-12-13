import * as progressService from "../../services/progress.service";

export function listProgress(userId: number) {
  return progressService.listProgress(userId);
}
