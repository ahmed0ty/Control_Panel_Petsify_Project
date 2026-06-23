import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Mail,
    Phone,
    User,
    ShieldCheck,
    ShieldX,
    MapPin,
    Clock,
    FileText,
    ExternalLink,
    Briefcase,
    Building2,
    Stethoscope
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getUserDetails } from '../api';

const UserDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const IMAGE_BASE_URL = 'https://petsify-project.onrender.com/uploads';

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true);
                const res = await getUserDetails(id);
                if (res.data.status === 'success') {
                    setUser(res.data.data);
                }
            } catch (err) {
                console.error(err);
                setError('Failed to fetch user details');
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
                />
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
                <h2 className="text-2xl font-bold text-red-500 mb-4">{error || 'User not found'}</h2>
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                >
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>
            </div>
        );
    }

    const getProofUrl = () => {
    if (user.role === 'sitter') return user.proofOfExperience;
    if (user.role === 'seller') return user.proofOfBusiness;
    if (user.role === 'clinic') return user.professionalLicense;
    return null;
};

    const getProofLabel = () => {
        if (user.role === 'sitter') return 'Proof of Experience';
        if (user.role === 'seller') return 'Proof of Business';
        if (user.role === 'clinic') return 'Professional License';
        return null;
    };

    const getRoleIcon = () => {
        switch (user.role) {
            case 'sitter': return <Briefcase className="text-primary" />;
            case 'seller': return <Building2 className="text-secondary" />;
            case 'clinic': return <Stethoscope className="text-accent" />;
            default: return <User className="text-muted-foreground" />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 mb-8 text-muted-foreground hover:text-foreground transition-colors group"
                >
                    <div className="p-2 rounded-full group-hover:bg-primary/10 transition-colors">
                        <ArrowLeft size={20} />
                    </div>
                    <span className="font-medium">Back to Dashboard</span>
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-white/20 backdrop-blur-sm"
                >
                    {/* Header/Banner Area */}
                    <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 relative" />

                    <div className="px-8 pb-8">
                        <div className="relative flex flex-col md:flex-row md:items-end gap-6 -mt-16 mb-8">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-muted flex items-center justify-center">
                                    {user.picture ? (
                                        <img
                                            src={user.picture?.startsWith("http") ? user.picture : `${IMAGE_BASE_URL}/user/${user.picture}`}

                                            alt={user.fullName}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.fullName);
                                            }}
                                        />
                                    ) : (
                                        <User size={48} className="text-muted-foreground" />
                                    )}
                                </div>
                                {user.isActive ? (
                                    <div className="absolute -bottom-2 -right-2 p-1.5 bg-green-500 rounded-full border-4 border-white shadow-md">
                                        <ShieldCheck size={16} className="text-white" />
                                    </div>
                                ) : (
                                    <div className="absolute -bottom-2 -right-2 p-1.5 bg-red-500 rounded-full border-4 border-white shadow-md">
                                        <ShieldX size={16} className="text-white" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 pt-4 md:pt-0">
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-3xl font-bold text-foreground">{user.fullName}</h1>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 flex items-center gap-1.5`}>
                                        {getRoleIcon()}
                                        {user.role}
                                    </span>
                                </div>
                                <div className="text-muted-foreground flex items-center gap-4 flex-wrap">
                                    <span className="flex items-center gap-1.5"><Mail size={16} /> {user.email}</span>
                                    <span className="flex items-center gap-1.5"><Phone size={16} /> {user.phone}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Profile Information */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <FileText className="text-primary" size={24} />
                                    Profile Details
                                </h3>

                                <div className="bg-muted/30 rounded-2xl p-6 space-y-4">
                                    {user.location && (
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                                <MapPin className="text-primary" size={20} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Location</p>
                                                <p className="font-semibold">{user.location}</p>
                                            </div>
                                        </div>
                                    )}

                                    {(user.startWorkAt || user.finishWorkAt) && (
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                                <Clock className="text-primary" size={20} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Working Hours</p>
                                                <p className="font-semibold">{user.startWorkAt || 'N/A'} - {user.finishWorkAt || 'N/A'}</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-start gap-3">
                                        <div className="p-2 bg-white rounded-lg shadow-sm">
                                            <ShieldCheck className="text-primary" size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Account Status</p>
                                            <p className={`font-semibold ${user.isActive ? 'text-green-600' : 'text-red-500'}`}>
                                                {user.isActive ? 'Active and Verified' : 'Deactivated'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Legal Documents/Proofs */}
                            {getProofUrl() && (
                                <div className="space-y-6">
                                    <h3 className="text-xl font-bold flex items-center gap-2">
                                        <ShieldCheck className="text-secondary" size={24} />
                                        Verification Documents
                                    </h3>

                                    <div className="bg-muted/30 rounded-2xl p-6">
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-4">{getProofLabel()}</p>

                                        <div className="relative group rounded-xl overflow-hidden border-2 border-dashed border-muted bg-white aspect-video flex flex-col items-center justify-center gap-4 transition-all hover:border-primary/50">
                                            <img
                                              src={getProofUrl()?.startsWith("http") ? getProofUrl() : `${IMAGE_BASE_URL}/${user.role}/${getProofUrl()}`}


                                                className="absolute inset-0 w-full h-full object-contain p-2 opacity-40 group-hover:opacity-100 transition-opacity"
                                            />
                                            <div className="z-10 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold text-primary opacity-100 group-hover:opacity-0 transition-opacity">
                                                <FileText size={20} />
                                                View Document
                                            </div>
                                            <a
                                                href={getProofUrl()?.startsWith("http") ? getProofUrl() : `${IMAGE_BASE_URL}${getProofUrl()}`}

                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="absolute bottom-4 right-4 p-2 bg-primary text-white rounded-full shadow-xl opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all hover:scale-110"
                                            >
                                                <ExternalLink size={20} />
                                            </a>
                                        </div>

                                        <p className="text-sm text-center text-muted-foreground mt-4 italic">
                                            Click the icon to open the document in a new tab for full review
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default UserDetails;
