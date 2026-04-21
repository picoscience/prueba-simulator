"use client";

import { useForm } from "react-hook-form";
import { IOnboardingFormData } from "../types";
import InputWrapper from "./InputWrapper";
import { getCaptchaToken } from "../utils/captcha";
import toast from "react-hot-toast";
import { useState } from "react";
import { onboardingFormAction } from "../actions/onboarding";

export default function OnboardingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IOnboardingFormData>();
  const [isLoading, setIsLoading] = useState(false);
  const onSubmit = async (data: IOnboardingFormData) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("documentId", data.documentId);
    formData.append("email", data.email);
    setIsLoading(true);
    toast.loading("Enviando formulario...");

    const token = await getCaptchaToken();

    const res = await onboardingFormAction(token, formData);

    toast.dismiss();
    setIsLoading(false);

    if (res.success) {
      toast.success(
        res.data?.userId
          ? `Solicitud creada con ID: ${res.data.userId}`
          : res.message,
      );
    } else {
      toast.error(res.message);
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-sm space-y-5"
    >
      <InputWrapper label="Nombre completo" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          {...register("name", {
            required: "Este campo es obligatorio",
            pattern: {
              value: /^[a-zA-Z\s]+$/,
              message: "Solo se permiten letras",
            },
          })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </InputWrapper>
      <InputWrapper
        label="Documento de identidad"
        error={errors.documentId?.message}
      >
        <input
          id="documentId"
          type="text"
          {...register("documentId", {
            required: "Este campo es obligatorio",
            pattern: { value: /^\d+$/, message: "Solo se permiten números" },
          })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </InputWrapper>
      <InputWrapper label="Correo electrónico" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "Este campo es obligatorio",
            pattern: {
              value:
                /^(?!.*\.\.)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "El correo electrónico no es válido",
            },
          })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </InputWrapper>
      <div className="w-full mt-4">
        <button
          disabled={isLoading}
          type="submit"
          className={`w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-wait`}
        >
          Continuar
        </button>
      </div>
    </form>
  );
}
