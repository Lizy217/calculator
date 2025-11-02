import React, { useState } from "react";

function Calculator() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState("");
    const [errorMessage, seterrorMesage] = useState("");

    //menghandle perubahan input
    const handleInputChange = (e) => {
        const value = e.target.value;
        const validPattern = /^[0-9+\-*/]*$/; // regex untuk angak dan operator tnpa spasi

        if (validPattern.test(value)) {
            setInput(value);
            seterrorMesage("");
        } else {
            seterrorMesage("Input hanya boleh berupa angka dan operator (+, -, *, /)");
        }
    };

    //fungsi untuk elakukan perhitungan berdasarkan operator
    const calculate = () => {
        try {
            //regex untuk mengekstrak angak dan operatot
            const pattern = /(\d+)([\+\-\*\/])(\d+)/;
            const match = input.match(pattern);

            if (match) {
                const operand1 = parseFloat(match[1]);
                const operator = match[2];
                const operand2 = parseFloat(match[3]);

                let calculationResult;

                // gunakan switch operator

                switch (operator) {
                    case "+":
                        calculationResult = operand1 + operand2;
                        break;
                    case "-":
                        calculationResult = operand1 - operand2;
                        break;
                    case "*":
                        calculationResult = operand1 * operand2;
                        break;
                    case "/":
                        if (operand2 === 0) {
                            throw new Error("Tidak bisa membagi dengan nol ");
                        }
                        calculationResult = operand1 / operand2;
                        break;
                    default:
                        throw new Error("Operator tidak valid");
                }

                setResult(calculationResult);
            } else {
                throw new Error("Input tidak valid,Gunakan format: angka operator angka )");
            }
        } catch (error) {
            seterrorMesage(error.message);
            setResult("");
        }
    };

    //menghapus input dan hasil
    const clear = () => {
        setInput("");
        setResult("");
        seterrorMesage("");
    };

    return (
        <div className="card mx-auto" style={{ maxWidth: "400px", padding: "20px" }}>
            <div>
                <input type="text" value={input} placeholder="Masukkan operasi (misal: 2 + 3)" onChange={handleInputChange} />
            </div>
            {errorMessage && <div className="aleert alert-danger">{errorMessage}</div>}

            <br></br>
            <button className="btn btn-primary btn-block mb-3" onClick={calculate} disabled={errorMessage !== "" || input === ""}>
                Hitung
            </button>
            <button className="btn btn-danger btn-block mb-3" onClick={clear}>
                Bersihkan
            </button>
            {result && (
                <div className="alert alert-info">
                    <strong>Hasil: </strong> {result}
                </div>
            )}
        </div>
    );
}

export default Calculator;
