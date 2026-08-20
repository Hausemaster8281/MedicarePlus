import React, { useState } from "react";
import { predict } from "../../utils/api";
import { toast } from "react-toastify";
import { BiUpload, BiLoaderAlt, BiCheckCircle } from "react-icons/bi";

const PredictionForm = ({ service, onResult }) => {
    const [formData, setFormData] = useState({});
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let response;
            let inputPayload = {};
            if (service.type === "image") {
                if (!file) {
                    toast.error("Please select an image file");
                    setLoading(false);
                    return;
                }
                const data = new FormData();
                data.append("file", file);
                response = await predict(service.endpoint, data, true);
            } else {
                // Convert numbers
                const payload = {};
                service.fields.forEach(field => {
                    if (field.type === "number") {
                        payload[field.name] = parseFloat(formData[field.name]);
                    } else {
                        payload[field.name] = formData[field.name];
                    }
                });
                inputPayload = payload;
                response = await predict(service.endpoint, payload);
            }

            onResult({ ...response.data, _inputData: inputPayload });
            toast.success("Analysis Complete!");
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.detail || "Analysis failed. Please check your inputs.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-8 animate-fade-in mb-10">
            <h2 className="text-2xl font-bold font-outfit text-headingColor mb-2 flex items-center gap-2">
                <div className="w-2 h-8 medical-gradient rounded-full"></div>
                Analyze Your Health
            </h2>
            <p className="text-textColor mb-8">Please provide the necessary information for our AI model to process.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
                {service.type === "tabular" ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {service.fields.map((field) => (
                            <div key={field.name}>
                                <label className="label-text">{field.label}</label>
                                {field.type === "select" ? (
                                    <select
                                        name={field.name}
                                        required
                                        onChange={handleInputChange}
                                        className="input-field cursor-pointer"
                                    >
                                        <option value="">Select {field.label}</option>
                                        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                ) : (
                                    <input
                                        type={field.type}
                                        name={field.name}
                                        step={field.step || 1}
                                        min={field.min}
                                        max={field.max}
                                        placeholder={field.placeholder || `Enter ${field.label}`}
                                        required
                                        onChange={handleInputChange}
                                        className="input-field"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-3xl p-10 bg-gray-50/50 hover:bg-white hover:border-primaryColor transition-all duration-300">
                        {preview ? (
                            <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-lg mb-6">
                                <img src={preview} alt="Preview" className="w-full h-auto object-cover" />
                                <button
                                    type="button"
                                    onClick={() => { setFile(null); setPreview(null); }}
                                    className="absolute top-4 right-4 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-600 shadow-md"
                                >
                                    &times;
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="w-20 h-20 bg-primaryColor/10 rounded-full flex items-center justify-center text-primaryColor text-4xl mb-6">
                                    <BiUpload />
                                </div>
                                <h3 className="text-lg font-bold text-headingColor mb-2">Upload Medical Scan</h3>
                                <p className="text-sm text-textColor text-center max-w-xs mb-6">
                                    Select a clear clinical image (JPG, PNG) for our AI to analyze patterns for {service.name}.
                                </p>
                            </>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                            id="file-upload"
                        />
                        <label
                            htmlFor="file-upload"
                            className="btn bg-white border border-gray-200 !text-headingColor hover:!text-white hover:bg-primaryColor cursor-pointer px-10"
                        >
                            {file ? "Change Image" : "Select Image"}
                        </label>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="btn w-full h-16 text-lg medical-gradient hover:shadow-xl disabled:opacity-70 disabled:scale-100 flex items-center justify-center gap-3 mt-10"
                >
                    {loading ? (
                        <>
                            <BiLoaderAlt className="animate-spin text-2xl" />
                            Processing Data...
                        </>
                    ) : (
                        <>
                            Perform Analysis
                            <BiCheckCircle className="text-xl" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default PredictionForm;
