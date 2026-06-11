import React, { useState } from 'react';

const Calculator = () => {
    const [data, setData] = useState('');

    const getValue = (event) => {
        setData((prev) => prev + event.target.value);
    };

    const calculation = () => {
        try {
            setData(eval(data).toString());
        } catch (error) {
            setData('Error');
        }
    };

    const back = () => {
        setData((prev) => prev.slice(0, -1));
    };

    const clear = () => {
        setData('');
    };

    return (
        <div className="container">
            <h1>Calculator by Sohail Khan</h1>

            <div>
                <input type="text" placeholder="0" value={data} readOnly />
            </div>

            <br />

            <div>
                <button onClick={getValue} value="(">(</button>
                <button onClick={getValue} value=")">)</button>
                <button onClick={getValue} value="%">%</button>
                <button onClick={clear}>AC</button>

                <button onClick={getValue} value="1">1</button>
                <button onClick={getValue} value="2">2</button>
                <button onClick={getValue} value="3">3</button>
                <button onClick={getValue} value="+">+</button>

                <button onClick={getValue} value="4">4</button>
                <button onClick={getValue} value="5">5</button>
                <button onClick={getValue} value="6">6</button>
                <button onClick={getValue} value="-">-</button>

                <button onClick={getValue} value="7">7</button>
                <button onClick={getValue} value="8">8</button>
                <button onClick={getValue} value="9">9</button>
                <button onClick={getValue} value="*">*</button>

                <button onClick={back}>Back</button>
                <button onClick={getValue} value="0">0</button>
                <button onClick={calculation}>=</button>
                <button onClick={getValue} value="/">/</button>
            </div>
        </div>
    );
};

export default Calculator;

