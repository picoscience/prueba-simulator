"use server";

import { verifyCaptchaToken } from "@/features/onboarding/utils/captcha";
import onboardingAPI, {
  IAPIbodyOnboardingResponse,
} from "../services/onboarding";

type IActionResponse =
  | {
      success: true;
      message: string;
      data?: IAPIbodyOnboardingResponse;
    }
  | {
      success: false;
      message: string;
      errors?: string[] | null;
    };

export async function onboardingFormAction(
  token: string | null,
  formData: FormData,
): Promise<IActionResponse> {
  if (!token) {
    return { success: false, message: "Token no encontrado" };
  }
  //vertificar el token con Google
  const captchaData = await verifyCaptchaToken(token);
  if (!captchaData) {
    return { success: false, message: "Error al verificar el captcha" };
  }
  if (!captchaData.success || captchaData.score < 0.5) {
    return {
      success: false,
      message: "Captcha no verificado",
      errors: !captchaData.success ? captchaData["error-codes"] : null,
    };
  }
  //enviar el formData a la api
  const apiResponse = await onboardingAPI(formData);
  if (!apiResponse.success) {
    return { success: false, message: apiResponse.message };
  }
  return {
    success: true,
    message: "Formulario enviado correctamente",
    data: apiResponse.data,
  };
}
