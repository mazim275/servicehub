import { useState, useEffect } from "react";
import API from "../../api/axios";
import { MessageSquare, CheckCircle, Clock, User } from "lucide-react";

const AdminSupport = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTickets();
    }, []);

    const fetchTickets = async () => {
        try {
            const res = await API.get("/support/all");
            setTickets(res.data);
        } catch (error) {
            console.error("Failed to fetch tickets", error);
        } finally {
            setLoading(false);
        }
    };

    const handleResolve = async (id) => {
        try {
            await API.patch(`/support/${id}/resolve`);
            // Update local state to reflect change
            setTickets(tickets.map(ticket =>
                ticket._id === id ? { ...ticket, status: "resolved" } : ticket
            ));
        } catch (error) {
            console.error("Failed to resolve ticket", error);
        }
    };

    if (loading) return <div className="p-8 text-white">Loading tickets...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Support Tickets</h2>

            {tickets.length === 0 ? (
                <div className="bg-gray-800 p-10 rounded-lg text-center text-gray-400">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No support tickets found.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {tickets.map((ticket) => (
                        <div
                            key={ticket._id}
                            className={`bg-gray-800 rounded-xl p-6 border ${ticket.status === 'open' ? 'border-blue-500/30' : 'border-gray-700'} shadow-sm transition-all`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${ticket.status === 'open' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'}`}>
                                        {ticket.status === 'open' ? <Clock size={20} /> : <CheckCircle size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{ticket.subject}</h3>
                                        <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                                            <User size={14} />
                                            <span>{ticket.provider?.name || "Unknown Provider"}</span>
                                            <span className="text-gray-600">•</span>
                                            <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                {ticket.status === 'open' && (
                                    <button
                                        onClick={() => handleResolve(ticket._id)}
                                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                                    >
                                        <CheckCircle size={16} /> Mark Resolved
                                    </button>
                                )}
                            </div>

                            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {ticket.message}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminSupport;
