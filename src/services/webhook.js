const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL;

export async function sendSurvey(data) {
  console.log("URL:", WEBHOOK_URL);
  console.log("Dados:", data);

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toLocaleString("pt-BR").replace(",", "")
      }),
    });

    console.log("Status:", response.status);
    console.log("OK:", response.ok);

    return response.ok;
  } catch (error) {
    console.error("Erro:", error);
    return false;
  }
}