const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
  import.meta.env.GOOGLE_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbxG_AoT4WI-brBVPOGeeEDb3UJTy8zYEEveV6-uoipgTZLNMIFkcRsyUC6qP80NKEP3SA/exec";

export const submitApplication = async (formData) => {
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(formData),
  });

  return {
    submitted: true,
    message: "Application request sent",
  };
};

