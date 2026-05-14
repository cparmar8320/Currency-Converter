import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {

    const [amount, setAmount] = useState(0);
    const [from, setFrom] = useState("usd");
    const [to, setTo] = useState("inr");
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const currencyOptions = ["usd","inr","eur","gbp","jpy","cad","aud","cny"];

    useEffect(() => {
      setLoading(true);
      fetch(`https://latest.currency-api.pages.dev/v1/currencies/${from}.json`)
            
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch currency data");
        }
        return res.json();  
      })

      .then((res) => {
        setData(res[from]);
        setLoading(false);
      })

      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
    
    }, [from]);

    
  const convertedAmount =
    data[to] ? (amount * data[to]): 0;

  
  const swapCurrency = () => {
        setFrom(to);
        setTo(from);
  };

    return (
      <>
        <div
          className="container-fluid min-vh-100 d-flex justify-content-center align-items-center"
          style={{
            background:"linear-gradient(135deg, rgb(160, 184, 202), #032d43, #6f8db5)"
          }}
        >

          <div
            className="card border-0 shadow-lg p-4"
            style=
            {{
              width: "450px",
              borderRadius: "40px",
              background: "rgba(255,255,255,0.1)",
              color: "white"
            }}
          >
                    
          <div className="text-center mb-4">
            <div
              className="d-inline-flex justify-content-center align-items-center mb-3"
              style=
              {{
                width: "85px",
                height: "85px",
                borderRadius: "50%",
                background:"linear-gradient(to right, #5c7fb7, #06b6d4)"
              }}
            >

            <i
              className="bi bi-currency-exchange"
              style=
              {{
                fontSize: "38px",
                color: "white",
              }}
            ></i>
          
          </div>

          <h1 className="fw-bold">
            Currency Converter
          </h1>

          <p className="opacity-75">
            Real-time exchange rates
          </p>

        </div>
       
        <div className="mb-4">
          <label className="form-label fw-semibold">
            Amount
          </label>

        <div className="input-group">
          <span
            className="input-group-text border-0"
            style={{
              background:"rgba(153, 132, 132, 0.15)",
              color: "white"
            }}
          >
            <i className="bi bi-cash-stack"></i>
          </span>

          <input
            type="number"
            className="form-control border-0 shadow-none"
            style={{
              height: "55px",
              background:"rgba(255,255,255,0.15)",
              color: "white"
            }}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          </div>
        
        </div>
              
        <div
          className="d-flex align-items-center justify-content-between mb-4"
          style={{ gap: "15px" }}
        >
        
        <div className="w-100">
          <label className="form-label fw-semibold">From</label>
          <select
            className="form-select border-0 shadow-none"
            style=
            {{
            height: "55px",
            borderRadius: "15px",
            background:"rgba(255,255,255,0.15)",
            color: "white"
            }}
            value={from}
            onChange={(e) =>setFrom(e.target.value)}
          >
            {currencyOptions.map((currency) => (
              <option
                key={currency}
                value={currency}
                style=
                {{
                  color: "black"
                }}
              >
                {currency.toUpperCase()}
              </option>
            ))}

          </select>

        </div>

                       
        <div
          className="d-flex justify-content-center align-items-end"
          style={{marginTop: "30px"}}
        >
          <button
            className="btn border-0 shadow"
            onClick={swapCurrency}
            style=
            {{
              width: "65px",
              height: "65px",
              borderRadius: "50%",
              background:"linear-gradient(to right, #06b6d4, #3b82f6)",
              color: "white",
              fontSize: "24px",
              transition: "0.3s"
            }}
          >
            ⇄
          </button>

        </div>

                        
        <div className="w-100">
          <label className="form-label fw-semibold">To</label>

          <select
            className="form-select border-0 shadow-none"
            style=
            {{
              height: "55px",
              borderRadius: "15px",
              background:"rgba(255,255,255,0.15)",
              color: "white"
            }}
            value={to}
            onChange={(e) =>setTo(e.target.value)}
          >
            {currencyOptions.map((currency) => (
              <option
                key={currency}
                value={currency}
                style=
                {{
                  color: "black"
                }}
              >
                {currency.toUpperCase()}  
              </option>
            ))}
          </select>

        </div>
      </div>

                    
          <div
            className="p-4 text-center"
            style=
            {{
              borderRadius: "20px",
              background:"rgba(255,255,255,0.12)"
            }}
          >
            <p className="mb-2 opacity-75">
              Converted Amount
            </p>

            <h1 className="fw-bold">
              {
                loading? "Loading...": error? error: convertedAmount
              }
            </h1>

            <small className="opacity-75">1
              {from.toUpperCase()} ={" "}
              {data[to]?.toFixed(4)}{" "}
              {to.toUpperCase()}
            </small>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;