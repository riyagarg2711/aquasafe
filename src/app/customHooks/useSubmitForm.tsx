"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

type formDataType = {
  name: string;
  email: string;
  phone: string;
  company?: string;
  state?: string;
  country?: string;
  message?: string;
  referral_source?: string;
  preferred_contact_method?: string;
  query_type_description?: string;
  selected_products?: string[];
  installation_location?: string;
};

export function useSubmitForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<boolean>(false);
  const router = useRouter();

  const submitForm = async (formData: formDataType, reset: () => void) => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.post("/api/submit-form", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      sessionStorage.setItem("formSubmitted", "true");
      router.push("/contact-success");
      reset();
    } catch (err: any) {
      console.error("POST API error:", err);
      const message = err.response?.data?.error || err.message || "Internal error";
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return {
    submitForm,
    loading,
    error,
    setError
  };
}
