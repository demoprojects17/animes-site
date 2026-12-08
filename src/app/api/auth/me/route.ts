import { getServerSession } from "@/server/auth/session";
import {
  AppError,
  createErrorResponse,
  createSuccessResponse,
  ERROR_CODES,
} from "@/shared/lib/errors";

export async function GET() {
  try {
    const user = await getServerSession();
    if (!user) {
      return createErrorResponse(
        new AppError(ERROR_CODES.UNAUTHORIZED, "Not authenticated", 401)
      );
    }

    return createSuccessResponse({ user }, 200);
  } catch (error) {
    return createErrorResponse(error);
  }
}
