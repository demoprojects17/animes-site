import { authService } from "@/server/services/auth.service";
import {
  createErrorResponse,
  createSuccessResponse,
} from "@/shared/lib/errors";

export async function POST() {
  try {
    await authService.logout();
    return createSuccessResponse({ loggedOut: true }, 200);
  } catch (error) {
    return createErrorResponse(error);
  }
}
