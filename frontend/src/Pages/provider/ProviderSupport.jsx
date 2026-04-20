import { useState, useContext } from "react";
import { MessageSquare, HelpCircle, AlertTriangle, LifeBuoy, ChevronRight, Mail, X, Send } from "lucide-react";
import API from "../../api/axios";
import { ProviderAuthContext } from "../../context/ProviderAuthContext";

const ProviderSupport = () => {
    const { provider } = useContext(ProviderAuthContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");

    const handleRaiseIssue = () => {
        setIsModalOpen(true);
        setSuccessMsg("");
    };

    const submitTicket = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            await API.post("/support/create", {
                providerId: provider?._id,
                subject,
                message,
            });
            setSuccessMsg("Ticket raised successfully! Admin will contact you shortly.");
            setSubject("");
            setMessage("");
            setTimeout(() => {
                setIsModalOpen(false);
                setSuccessMsg("");
            }, 2000);
        } catch (error) {
            console.error("Failed to raise ticket", error);
            alert("Failed to send message. Please try again.");
        } finally {
            setSending(false);
        }
    };

    const supportOptions = [
        {
            title: "Raise Issue with Admin",
            description: "Directly escalate critical platform issues to the administration team.",
            icon: MessageSquare,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
            action: handleRaiseIssue,
        },
        {
            title: "FAQ",
            description: "Find answers to frequently asked questions about bookings, payments, and more.",
            icon: HelpCircle,
            color: "text-purple-400",
            bg: "bg-purple-400/10",
            action: () => alert("FAQ page would open here"),
        },
        {
            title: "Report Problem with Booking",
            description: "Submit a report regarding a specific booking or customer interaction.",
            icon: AlertTriangle,
            color: "text-orange-400",
            bg: "bg-orange-400/10",
            action: () => alert("Report booking modal would open here"),
        },
        {
            title: "Contact Support",
            description: "Get in touch with our 24/7 support team for general inquiries.",
            icon: LifeBuoy,
            color: "text-green-400",
            bg: "bg-green-400/10",
            action: () => alert("Contact support modal would open here"),
        },
    ];

    return (
        <div className="space-y-8 max-w-5xl mx-auto relative">
            <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    Support / Help Center <span className="text-2xl">🆘</span>
                </h1>
                <p className="text-gray-400 mt-2">
                    We're here to help. Choose an option below to get started.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {supportOptions.map((option, index) => (
                    <div
                        key={index}
                        onClick={option.action}
                        className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 cursor-pointer group hover:shadow-lg hover:shadow-gray-900/50 flex flex-col justify-between"
                    >
                        <div>
                            <div className={`w-12 h-12 rounded-xl ${option.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                <option.icon className={`w-6 h-6 ${option.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                {option.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {option.description}
                            </p>
                        </div>

                        <div className="mt-6 flex items-center text-sm font-medium text-gray-500 group-hover:text-white transition-colors">
                            Access Now <ChevronRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                        <Mail className="text-gray-400 w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="text-white font-medium">Need direct email support?</h4>
                        <p className="text-sm text-gray-400">Our team usually responds within 2 hours.</p>
                    </div>
                </div>
                <button className="px-6 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors font-medium text-sm">
                    Email us at support@servicehub.com
                </button>
            </div>

            {/* Raise Issue Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity">
                    <div className="bg-gray-800 rounded-2xl w-full max-w-lg shadow-2xl border border-gray-700 transform transition-transform scale-100">
                        <div className="flex justify-between items-center p-6 border-b border-gray-700">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-blue-400" />
                                Raise Issue
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={submitTicket} className="p-6 space-y-4">
                            {successMsg ? (
                                <div className="p-4 bg-green-500/20 text-green-300 rounded-lg text-center font-medium">
                                    {successMsg}
                                </div>
                            ) : (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                                        <input
                                            type="text"
                                            required
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                            placeholder="Briefly describe the issue..."
                                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                                        <textarea
                                            required
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="Provide detailed information so we can help you faster..."
                                            rows="5"
                                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                                        ></textarea>
                                    </div>
                                    <div className="pt-2 flex justify-end gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            className="px-5 py-2.5 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={sending}
                                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-lg shadow-blue-900/20 text-sm font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {sending ? "Sending..." : (
                                                <>
                                                    Send Message <Send size={16} />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProviderSupport;
