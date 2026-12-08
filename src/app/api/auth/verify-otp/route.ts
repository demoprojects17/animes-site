import { serverVerifyOtpSchema } from "@/server/auth/schemas";
import { authService } from "@/server/services/auth.service";
import {
  createErrorResponse,
  createSuccessResponse,
  formatZodError,
} from "@/shared/lib/errors";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = serverVerifyOtpSchema.safeParse(body);

    if (!parsed.success) {
      return createErrorResponse(formatZodError(parsed.error));
    }

    const result = await authService.verifyOtpAndCreateAccount(parsed.data);
    return createSuccessResponse(result, 200);
  } catch (error) {
    return createErrorResponse(error);
  }
}
