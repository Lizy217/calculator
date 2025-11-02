import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
<link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
    crossorigin="anonymous"
/>;

import Calculator from "./components/Calculator";
import RegistrationForm from "./components/RegistrationForm";

function App() {
    const [count, setCount] = useState(0);

    // return (
    //     <div className="App">
    //         <div className="row justify-content-center">
    //             <div className="col-md-12 text-center">
    //                 <h1>Calculator Sederhana</h1>
    //                 <Calculator />
    //             </div>
    //         </div>
    //     </div>
    // );

    return (
        <div className="App">
            <div className="container mt-5">
                <h1>Welcome to the registration page</h1>
                <RegistrationForm />
            </div>
        </div>
    );
}

export default App;
