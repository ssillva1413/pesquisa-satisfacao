import { useState } from "react";
import styles from "./App.module.css";
import logo from "./assets/clinica.jpeg";
import { sendSurvey } from "./services/webhook";

function App() {
  const [screen, setScreen] = useState("home");
  const [rating, setRating] = useState("");
  const [recommend, setRecommend] = useState("");
  
  async function handleSend(answer) {
  setScreen("loading");

  const startTime = Date.now();

  const success = await sendSurvey({
    rating,
    recommend: answer,
  });


  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, 1500 - elapsed);

  setTimeout(() => {
    if (success) {
      setScreen("thanks");

      setRating("");
      setRecommend("");

      setTimeout(() => {
        setScreen("home");
      }, 4000);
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
                  setScreen("recommend");
                }}
              >
                😡 <span>Péssimo</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Ruim");
                  setScreen("recommend");
                }}
              >
                😕 <span>Ruim</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Regular");
                  setScreen("recommend");
                }}
              >
                😐 <span>Regular</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Bom");
                  setScreen("recommend");
                }}
              >
                🙂 <span>Bom</span>
              </button>

              <button
                className={styles.emoji}
                onClick={() => {
                  setRating("Excelente");
                  setScreen("recommend");
                }}
              >
                😍 <span>Excelente</span>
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