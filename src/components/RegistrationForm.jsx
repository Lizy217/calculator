import React, { useState, useRef } from "react";

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        rePassword: "",
        birthPlace: "",
        birthDate: "",
    });

    const [errors, setErrors] = useState({}); // buat nampung error
    const [submittedData, setSubmittedData] = useState(null); // buat form simpan

    const usernameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const rePasswordRef = useRef();
    const birthPlaceRef = useRef();
    const birthDateRef = useRef();

    const validasikolom = (name, value) => {
        let error = "";
        if (name === "username") {
            if (value.length > 0 && value.length < 5) {
                // Hanya tampilkan error jika sudah diketik
                error = "Username Minimal 5 caracter";
            }
        } else if (name === "email") {
            // Regex untuk validasi email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value.length > 0 && !emailRegex.test(value)) {
                error = "Email nggak bener";
            }
        } else if (name === "password") {
            // Aturan: Minimal 8 karakter
            if (value.length > 0 && value.length < 8) {
                error = "password Minimal 8 karakter.";
            }
            // Aturan: Minimal 1 huruf besar, 1 huruf kecil, 1 angka, dan 1 simbol
            else if (value.length >= 8) {
                // Regex untuk mengecek semua persyaratan sekaligus
                const passwordRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})");
            }
        } else if (name === "rePassword") {
            if (value !== formData.password) {
                error = "Password must match";
            }
        }
        return error;
    };

    const validate = (name, value) => {
        const newErrors = { ...errors };

        switch (name) {
            case "username":
                if (!value) {
                    newErrors.username = "Username is required";
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    newErrors.username = "Username Hanya boleh huruf";
                } else {
                    delete newErrors.username;
                }
                break;

            case "email":
                if (!value) {
                    newErrors.email = "Email is required";
                } else if (!/\S+@\S+\.\S+/.test(value)) {
                    newErrors.email = "Email is required";
                } else {
                    delete newErrors.email;
                }
                break;

            case "password":
                if (!value) {
                    newErrors.password = "Password is required";
                } else {
                    delete newErrors.password;
                }
                break;

            case "rePassword":
                if (value !== formData.password) {
                    newErrors.rePassword = "Password must match";
                } else {
                    delete newErrors.rePassword;
                }
                break;

            case "birthPlace":
                if (!value) {
                    newErrors.birthPlace = "Birth place is required";
                } else {
                    delete newErrors.birthPlace;
                }
                break;

            case "birthDate":
                if (!value) {
                    newErrors.birthDate = "Birth Date is required";
                } else {
                    delete newErrors.birthDate;
                }
                break;
            default:
                break;
        }

        setErrors(newErrors);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        validate(name, value);

        //panggil validasikolom
        const errorMsg = validasikolom(name, value);
        setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        // Jalankan validasi ulang semua field sebelum kirim
        const newErrors = {};
        Object.keys(formData).forEach((key) => {
            const value = formData[key];
            const err = validasikolom(key, value);
            if (err) newErrors[key] = err;
            else validate(key, value);
        });

        // Kalau masih ada error → fokus ke input pertama yang salah
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);

            const firstErrorKey = Object.keys(newErrors)[0];
            switch (firstErrorKey) {
                case "username":
                    usernameRef.current.focus();
                    break;
                case "email":
                    emailRef.current.focus();
                    break;
                case "password":
                    passwordRef.current.focus();
                    break;
                case "rePassword":
                    rePasswordRef.current.focus();
                    break;
                case "birthPlace":
                    birthPlaceRef.current.focus();
                    break;
                case "birthDate":
                    birthDateRef.current.focus();
                    break;
                default:
                    break;
            }
            return; // stop submit
        }

        //alau semua valid baru submit
        setSubmittedData(formData);
        alert("Form submitted successfully!");

        // Reset form & error
        setFormData({
            username: "",
            email: "",
            password: "",
            rePassword: "",
            birthPlace: "",
            birthDate: "",
        });
        setErrors({});
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-6">
                    <div
                        className="card"
                        style={{
                            padding: "50px",
                            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        }}
                    >
                        <h3 className="text-center mb-4">Registration Form</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="row mb-3">
                                <label htmlFor="username" className="col-sm-3 col-form-label">
                                    Username
                                </label>
                                <div className="col-sm-9">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-person-fill"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className={`form-control ${errors.username ? "is-invalid" : ""}`}
                                            id="username"
                                            name="username"
                                            ref={usernameRef}
                                            value={formData.username}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {errors.username && <div className="invalid-feedback d-block">{errors.username}</div>}
                                </div>
                            </div>

                            <div className="row mb-3">
                                <label htmlFor="email" className="col-sm-3 col-form-label">
                                    Email
                                </label>
                                <div className="col-sm-9">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-envelope"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                            id="email"
                                            name="email"
                                            ref={emailRef}
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                                </div>
                            </div>

                            <div className="row mb-3">
                                <label htmlFor="password" className="col-sm-3 col-form-label">
                                    Password
                                </label>
                                <div className="col-sm-9">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-lock"></i>
                                        </span>
                                        <input
                                            type="password"
                                            className={`form-control ${errors.password ? "is-invalid" : ""}`}
                                            id="password"
                                            name="password"
                                            ref={passwordRef}
                                            value={formData.password}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="rePassword" className="col-sm-3 col-form-label">
                                    Re-Password
                                </label>
                                <div className="col-sm-9">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-lock"></i>
                                        </span>
                                        <input
                                            type="password"
                                            className={`form-control ${errors.rePassword ? "is-invalid" : ""}`}
                                            id="rePassword"
                                            name="rePassword"
                                            ref={rePasswordRef}
                                            value={formData.rePassword}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {errors.rePassword && <div className="invalid-feedback d-block">{errors.rePassword}</div>}
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="birthPlace" className="col-sm-3 col-form-label">
                                    Tempat Lahir
                                </label>
                                <div className="col-sm-9">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-geo-alt-fill"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className={`form-control ${errors.birthPlace ? "is-invalid" : ""}`}
                                            id="birthPlace"
                                            name="birthPlace"
                                            ref={birthPlaceRef}
                                            value={formData.birthPlace}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {errors.birthPlace && <div className="invalid-feedback d-block">{errors.birthPlace}</div>}
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="birthDate" className="col-sm-3 col-form-label">
                                    Tanggal Lahir
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="date"
                                        className={`form-control ${errors.birthDate ? "is-invalid" : ""}`}
                                        id="birthDate"
                                        name="birthDate"
                                        ref={birthDateRef}
                                        value={formData.birthDate}
                                        onChange={handleChange}
                                    />
                                    {errors.birthDate && <div className="invalid-feedback d-block">{errors.birthDate}</div>}
                                </div>
                            </div>
                            <div className="text-center">
                                <button type="submit" className="btn btn-primary w-100">
                                    Register
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* form Submited*/}
                <div className="col-md-6">
                    <div
                        className="card"
                        style={{
                            padding: "20px",
                            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        }}
                    >
                        <h4 className="text-center mb-3">Submitted Data:</h4>
                        <ul className="list-group mb-3">
                            <li className="list-group-item">
                                <strong>Username:</strong> {submittedData ? submittedData.username : "Not submitted yet"}
                            </li>
                            <li className="list-group-item">
                                <strong>Email:</strong> {submittedData ? submittedData.email : "Not submitted yet"}
                            </li>
                            <li className="list-group-item">
                                <strong>Password:</strong> {submittedData ? submittedData.password : "Not submitted yet"}
                            </li>
                            <li className="list-group-item">
                                <strong>Re-Password:</strong> {submittedData ? submittedData.rePassword : "Not submitted yet"}
                            </li>
                            <li className="list-group-item">
                                <strong>Tempat Lahir:</strong> {submittedData ? submittedData.birthPlace : "Not submitted yet"}
                            </li>
                            <li className="list-group-item">
                                <strong>Tanggal Lahir:</strong> {submittedData ? submittedData.birthDate : "Not submitted yet"}
                            </li>
                        </ul>
                        <button className="btn btn-danger w-100" onClick={() => setSubmittedData(null)}>
                            Clear
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistrationForm;
