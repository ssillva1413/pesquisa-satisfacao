import { useState } from "react";
import styles from "./App.module.css";
import logo from "./assets/clinica.jpeg";
import { sendSurvey } from "./services/webhook";

function App() {
  const [screen, setScreen] = useState("home");
  const [rating, setRating] = useState("");
  const [recommend, setRecommend] = useState("");
  const [improvements, setImprovements] = useState([]);
  const [otherImprovement, setOtherImprovement] = useState("");

  function toggleImprovement(item) {
    if (improvements.includes(item)) {
      setImprovements(improvements.filter(i => i !== item));
    } else {
      setImprovements([...improvements, item]);
    }
  }

 async function handleSend(answer) {
  setScreen("loading");

  const startTime = Date.now();

  const now = new Date();

  const payload = {
    rating,
    recommend: answer,
    improvements,
    other: otherImprovement,

    date: now.toISOString().split("T")[0], // 2026-07-03
    hour: now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  };

  const success = await sendSurvey(payload);

  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, 1500 - elapsed);

  setTimeout(() => {
    if (success) {
      setScreen("thanks");

      setRating("");
      setRecommend("");
      setImprovements([]);
      setOtherImprovement("");

      setTimeout(() => setScreen("home"), 4000);
    } else {
      alert("Erro ao enviar resposta.");
      setScreen("home");
    }
  }, remaining);
}
  return (
    <div className={styles.container}>
      <div className={styles.card}>

        {screen === "loading" && (
          <div className={styles.screen}>
            <div className={styles.spinner}></div>

            <h1 className={styles.title}>
              Registrando sua avaliação...
            </h1>

            <p className={styles.subtitle}>
              Aguarde um instante...
            </p>
          </div>
        )}

        {screen === "home" && (
          <div className={styles.screen}>
            <img src={logo} className={styles.logo} alt="Logo Clínica" />

            <h1 className={styles.title}>
              Pesquisa de Satisfação
            </h1>

            <p className={styles.subtitle}>
              Sua opinião é muito importante para melhorarmos nossos serviços.
            </p>

            <button
              className={styles.button}
              onClick={() => setScreen("rating")}
            >
              Iniciar
            </button>
          </div>
        )}

        {screen === "rating" && (
          <div className={styles.screen}>

            <h1 className={styles.title}>
              Como você avalia o nosso atendimento?
            </h1>

            <div className={styles.emojis}>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Péssimo");
                  setScreen("improvements");
                }}
              >
                😡
                <span>Péssimo</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Ruim");
                  setScreen("improvements");
                }}
              >
                😕
                <span>Ruim</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Regular");
                  setScreen("improvements");
                }}
              >
                😐
                <span>Regular</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Bom");
                  setScreen("recommend");
                }}
              >
                🙂
                <span>Bom</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Excelente");
                  setScreen("recommend");
                }}
              >
                😍
                <span>Excelente</span>
              </button>

            </div>
          </div>
        )}

        {screen === "improvements" && (
          <div className={styles.screen}>

            <h1 className={styles.title}>
              O que podemos melhorar?
            </h1>

            <p className={styles.subtitle}>
              Marque uma ou mais opções.
            </p>

            <div className={styles.checklist}>

              {[
                "Tempo de espera",
                "Atendimento da recepção",
                "Atendimento médico",
                "Atendimento da enfermagem",
                "Limpeza e organização",
                "Agendamento"
              ].map(item => (

                <label key={item} className={styles.checkboxItem}>

                  <input
                    type="checkbox"
                    checked={improvements.includes(item)}
                    onChange={() => toggleImprovement(item)}
                  />

                  {item}

                </label>

              ))}

              <label className={styles.checkboxItem}>

                <input
                  type="checkbox"
                  checked={improvements.includes("Outro")}
                  onChange={() => toggleImprovement("Outro")}
                />

                Outro

              </label>

              {improvements.includes("Outro") && (

                <input
                  className={styles.otherInput}
                  placeholder="Descreva..."
                  value={otherImprovement}
                  onChange={(e) => setOtherImprovement(e.target.value)}
                />

              )}

              <button
                className={styles.button}
                onClick={() => setScreen("recommend")}
              >
                Continuar
              </button>

            </div>

          </div>
        )}
                {screen === "recommend" && (
          <div className={styles.screen}>

            <h1 className={styles.title}>
              Você indicaria nossa Clínica?
            </h1>

            <div className={styles.recommend}>

              <button
                className={styles.yes}
                onClick={() => handleSend("Sim")}
              >
                SIM
              </button>

              <button
                className={styles.no}
                onClick={() => handleSend("Não")}
              >
                NÃO
              </button>

            </div>

          </div>
        )}

        {screen === "thanks" && (
          <div className={styles.screen}>

            <div className={styles.success}>
              ✓
            </div>

            <h1 className={styles.title}>
              Obrigado!
            </h1>

            <p className={styles.subtitle}>
              Sua avaliação foi registrada com sucesso.
              <br />
              Ela é muito importante para melhorarmos nossos serviços.
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;