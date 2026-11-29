"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import {
    BookOpen,
    GraduationCap,
    MapPin,
    Wallet,
    ImagePlus,
    FileText,
    Loader2,
    UploadCloud,
    X,
} from "lucide-react";
import Image from "next/image";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface TuitionForm {
    title: string;
    subject: string;
    classLevel: string;
    mode: string;
    location: string;
    monthlyFee: string;
    daysPerWeek: string;
    description: string;
}

const initialForm: TuitionForm = {
    title: "",
    subject: "",
    classLevel: "",
    mode: "Online",
    location: "",
    monthlyFee: "",
    daysPerWeek: "",
    description: "",
};

export default function TutorDashboardPage() {
    const [formData, setFormData] = useState<TuitionForm>(initialForm);
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "mode" && value === "Online" ? { location: "" } : {}),
        }));

        setError("");
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("Please select a JPG, PNG or WEBP image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB.");
            e.target.value = "";
            return;
        }

        if (preview) URL.revokeObjectURL(preview);

        setImage(file);
        setPreview(URL.createObjectURL(file));
        setError("");
        setMessage("");
    };

    const removeImage = () => {
        if (preview) URL.revokeObjectURL(preview);

        setImage(null);
        setPreview("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const resetForm = () => {
        if (preview) URL.revokeObjectURL(preview);

        setFormData(initialForm);
        setImage(null);
        setPreview("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setMessage("");
        setError("");

        try {
            if (!SERVER_URL) {
                throw new Error("Server URL is not configured.");
            }

            if (formData.mode === "Offline" && !formData.location.trim()) {
                throw new Error("Please provide the tuition location.");
            }

            const fee = Number(formData.monthlyFee);

            if (!Number.isFinite(fee) || fee <= 0) {
                throw new Error("Please enter a valid monthly fee.");
            }

            const { data, error: tokenError } = await authClient.token();

            if (tokenError || !data?.token) {
                throw new Error("Please login again to continue.");
            }

            let bannerImage = "";

            // Upload image to ImgBB
            if (image) {
                const base64 = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();

                    reader.onload = () => {
                        const result = reader.result;

                        if (typeof result !== "string") {
                            reject(new Error("Failed to read image."));
                            return;
                        }

                        resolve(result.split(",")[1]);
                    };

                    reader.onerror = () => reject(new Error("Image reading failed."));
                    reader.readAsDataURL(image);
                });

                const uploadResponse = await fetch(`${SERVER_URL}/upload-image`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ image: base64 }),
                });

                const uploadResult = await uploadResponse.json();

                if (!uploadResponse.ok) {
                    throw new Error(uploadResult.msg || "Image upload failed.");
                }

                if (!uploadResult.imageUrl) {
                    throw new Error("Image URL was not returned.");
                }

                bannerImage = uploadResult.imageUrl;
            }

            // Post tuition
            const response = await fetch(`${SERVER_URL}/tuitions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${data.token}`,
                },
                body: JSON.stringify({
                    ...formData,
                    title: formData.title.trim(),
                    description: formData.description.trim(),
                    location: formData.mode === "Online" ? "" : formData.location.trim(),
                    monthlyFee: fee,
                    daysPerWeek: Number(formData.daysPerWeek),
                    bannerImage,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to post tuition.");
            }

            setMessage(
                result.message || "Tuition posted successfully. Waiting for admin approval."
            );

            resetForm();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/10";

    const labelClass =
        "mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700";

    return (
        <div className="min-h-screen bg-[#F4F8FA] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#0284C7]">
                        Tutor Dashboard
                    </p>

                    <h1 className="text-3xl font-bold text-[#0F172A] sm:text-4xl">
                        Post a New Tuition
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                        Share your teaching opportunity and connect with students.
                    </p>
                </div>

                {/* Form Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">

                    <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F7FF] text-[#0284C7]">
                            <BookOpen size={24} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-[#0F172A]">
                                Tuition Information
                            </h2>

                            <p className="text-sm text-slate-500">
                                Fill in the details below to create your tuition listing.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Title */}
                        <div>
                            <label className={labelClass}>
                                Tuition Title *
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Experienced Physics Tutor Needed"
                                required
                                maxLength={100}
                                className={inputClass}
                            />
                        </div>

                        {/* Subject and Class */}
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>
                                    <BookOpen size={16} className="text-[#0284C7]" />
                                    Subject *
                                </label>

                                <select
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                >
                                    <option value="">Select Subject</option>
                                    <option value="Mathematics">Mathematics</option>
                                    <option value="Physics">Physics</option>
                                    <option value="Chemistry">Chemistry</option>
                                    <option value="Biology">Biology</option>
                                    <option value="English">English</option>
                                    <option value="Bangla">Bangla</option>
                                    <option value="ICT">ICT</option>
                                    <option value="General Science">General Science</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>
                                    <GraduationCap size={17} className="text-[#0284C7]" />
                                    Class Level *
                                </label>

                                <select
                                    name="classLevel"
                                    value={formData.classLevel}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                >
                                    <option value="">Select Class</option>
                                    <option value="Class 1-5">Class 1-5</option>
                                    <option value="Class 6-8">Class 6-8</option>
                                    <option value="SSC">SSC</option>
                                    <option value="HSC">HSC</option>
                                    <option value="Admission">Admission</option>
                                    <option value="University">University</option>
                                </select>
                            </div>
                        </div>

                        {/* Mode and Location */}
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>
                                    Tuition Mode *
                                </label>

                                <select
                                    name="mode"
                                    value={formData.mode}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                >
                                    <option value="Online">Online</option>
                                    <option value="Offline">Offline</option>
                                </select>
                            </div>

                            {formData.mode === "Offline" && (
                                <div>
                                    <label className={labelClass}>
                                        <MapPin size={16} className="text-[#0284C7]" />
                                        Location *
                                    </label>

                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. Chattogram"
                                        required
                                        className={inputClass}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Monthly Fee */}
                        <div>
                            <label className={labelClass}>
                                <Wallet size={17} className="text-[#0284C7]" />
                                Monthly Fee (৳) *
                            </label>

                            <input
                                type="number"
                                name="monthlyFee"
                                value={formData.monthlyFee}
                                onChange={handleChange}
                                placeholder="e.g. 3000"
                                min="1"
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Days Per Week */}
                        <div>
                            <label className={labelClass}>
                                Days Per Week *
                            </label>

                            <select
                                name="daysPerWeek"
                                value={formData.daysPerWeek}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            >
                                <option value="">Select Days Per Week</option>
                                <option value="1">1 Day</option>
                                <option value="2">2 Days</option>
                                <option value="3">3 Days</option>
                                <option value="4">4 Days</option>
                                <option value="5">5 Days</option>
                                <option value="6">6 Days</option>
                                <option value="7">7 Days</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className={labelClass}>
                                <FileText size={17} className="text-[#0284C7]" />
                                Tuition Description *
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the tuition requirements, schedule, and other important details..."
                                rows={5}
                                required
                                maxLength={2000}
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                        {/* Banner Image */}
                        <div>
                            <label className={labelClass}>
                                <ImagePlus size={17} className="text-[#0284C7]" />
                                Tuition Banner Image
                            </label>

                            <div className="relative rounded-xl border-2 border-dashed border-slate-200 bg-[#F4F8FA] p-5 text-center transition hover:border-[#0284C7]">

                                {preview ? (
                                    <div className="relative mx-auto max-w-md">
                                        <Image
                                            src={preview}
                                            alt="Tuition banner preview"
                                            width={600}
                                            height={300}
                                            unoptimized
                                            className="h-48 w-full rounded-lg object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="absolute -right-2 -top-2 rounded-full bg-rose-500 p-2 text-white shadow transition hover:bg-rose-600"
                                            aria-label="Remove image"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <label className="flex cursor-pointer flex-col items-center">
                                        <UploadCloud size={35} className="mb-3 text-[#0284C7]" />

                                        <span className="text-sm font-semibold text-[#0F172A]">
                                            Click to upload an image
                                        </span>

                                        <span className="mt-1 text-xs text-slate-500">
                                            JPG, PNG or WEBP · Maximum 5MB
                                        </span>

                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div
                                role="alert"
                                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                            >
                                {error}
                            </div>
                        )}

                        {/* Success */}
                        {message && (
                            <div
                                role="status"
                                className="rounded-xl border border-sky-200 bg-[#E0F7FF] px-4 py-3 text-sm text-[#0369A1]"
                            >
                                {message}
                            </div>
                        )}

                        {/* Submit */}
                        <div className="border-t border-slate-100 pt-5">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    "Submit Tuition"
                                )}
                            </button>

                            <p className="mt-3 text-xs text-slate-500">
                                Your tuition will remain pending until an admin approves it.
                            </p>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
