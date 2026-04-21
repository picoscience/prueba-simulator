export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
};

export interface IAPIbodyOnboardingResponse {
  userId: string;
}

export default async function onboardingAPI(
  formData: FormData,
): Promise<ApiResponse<IAPIbodyOnboardingResponse>> {
  //simular envio a una api externa
  console.log("Enviando formulario con los siguientes datos:");
  console.log(formData);
  //generar un uuid para simular un id de usuario creado
  const userId = crypto.randomUUID();
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Formulario enviado correctamente",
        data: { userId },
      });
      //dos segundos para simular el tiempo de respuesta de la api
    }, 2000);
  });
}
