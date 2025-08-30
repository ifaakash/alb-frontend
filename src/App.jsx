import { useState } from "react";

function App() {
  const [quote, setQuote] = useState("");
  const [quotes, setQuotes] = useState([]);

  const fetchQuote = async () => {
    const res = await fetch("http://localhost:5000/api/quote");
    const data = await res.json();
    setQuote(data.quote);
  };

  const fetchQuotes = async () => {
    const res = await fetch("http://localhost:5000/api/quotes");
    const data = await res.json();
    setQuotes(data.quotes);
  };

  return (
    <div
      style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}
    >
      <h1>📜 Quote Generator</h1>

      <button onClick={fetchQuote} style={{ margin: "10px", padding: "10px" }}>
        Get Random Quote
      </button>
      <button onClick={fetchQuotes} style={{ margin: "10px", padding: "10px" }}>
        Get All Quotes
      </button>

      {quote && (
        <p style={{ marginTop: "20px", fontSize: "18px", color: "darkblue" }}>
          {quote}
        </p>
      )}

      {quotes.length > 0 && (
        <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
          {quotes.map((q, i) => (
            <li key={i} style={{ margin: "5px 0" }}>
              {q}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
