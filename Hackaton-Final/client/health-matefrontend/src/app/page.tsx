

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Zap, Heart, FileText, Loader2, Shield, Users, Star, ArrowRight } from 'lucide-react';

export default function RootPage() {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            router.replace('/dashboard');
        }
    }, [isAuthenticated, isLoading, router]);

    // Show a loading spinner while checking auth status
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50">
                <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <Zap className="w-8 h-8 text-white animate-pulse" />
                    </div>
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Checking Your Session</h3>
                    <p className="text-gray-600">Please wait while we verify your authentication...</p>
                </div>
            </div>
        );
    }
    
    // Landing Page Content (for Unauthenticated Users)
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
                {/* Navigation */}
                <nav className="w-full p-6">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                                HealthMate
                            </span>
                        </div>
                        <div className="flex space-x-4">
                            <Link href="/login" passHref>
                                <Button variant="ghost" className="text-gray-600 hover:text-blue-600 transition-colors">
                                    Log In
                                </Button>
                            </Link>
                            <Link href="/register" passHref>
                                <Button className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <div className="flex flex-col items-center justify-center px-8 py-16 text-center">
                    <div className="max-w-4xl mx-auto">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-sm font-medium mb-8">
                            <Star className="w-4 h-4 mr-2 fill-current" />
                            Your AI Health Companion - Sehat ka Smart Dost
                        </div>
                        
                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                            Take Control of Your 
                            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent"> Health Journey</span>
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
                            Your AI-powered personal health companion. Upload reports, get simple explanations, 
                            and track your vitals in your preferred language.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                            <Link href="/register" passHref>
                                <Button size="lg" className="px-8 py-6 text-lg bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                    Start Your Health Journey
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/login" passHref>
                                <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-2 border-gray-300 hover:border-blue-300 hover:bg-blue-50 transition-colors">
                                    Existing Account
                                </Button>
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto mb-4">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gray-900 mb-2">1000+</div>
                                <div className="text-gray-600">Health Reports Analyzed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gray-900 mb-2">24/7</div>
                                <div className="text-gray-600">AI Support Available</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gray-900 mb-2">99%</div>
                                <div className="text-gray-600">User Satisfaction</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="bg-white/80 backdrop-blur-sm py-20 px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                Why Choose <span className="text-blue-600">HealthMate</span>?
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Discover how our AI-powered platform transforms your healthcare experience
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            <FeatureCard 
                                icon={<FileText className="w-8 h-8 text-blue-600" />}
                                title="AI Report Analysis"
                                description="Let Gemini read your PDF/image reports and provide clear, actionable insights in simple language."
                                gradient="from-blue-500 to-blue-600"
                            />
                            <FeatureCard 
                                icon={<Heart className="w-8 h-8 text-emerald-600" />}
                                title="Vitals Tracking"
                                description="Manually add BP, Sugar, and Weight readings to monitor trends and get personalized health insights."
                                gradient="from-emerald-500 to-emerald-600"
                            />
                            <FeatureCard 
                                icon={<Users className="w-8 h-8 text-purple-600" />}
                                title="Bilingual Summaries"
                                description="Get comprehensive summaries in English and Roman Urdu (Aapki Zaban Mein) for better understanding."
                                gradient="from-purple-500 to-purple-600"
                            />
                        </div>
                    </div>
                </div>

                {/* Security Section */}
                <div className="bg-gradient-to-r from-blue-50 to-emerald-50 py-16 px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <Shield className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">
                            Your Health Data is 100% Secure
                        </h3>
                        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                            We use enterprise-grade encryption and comply with healthcare data protection standards. 
                            Your privacy is our top priority.
                        </p>
                        <div className="flex justify-center space-x-8 text-sm text-gray-500">
                            <span>🔒 End-to-End Encryption</span>
                            <span>🏥 HIPAA Compliant</span>
                            <span>🌐 Secure Cloud Storage</span>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-blue-600 to-emerald-600 py-16 px-8 text-white">
                    <div className="max-w-4xl mx-auto text-center">
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Transform Your Health Journey?
                        </h3>
                        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                            Join thousands of users who trust HealthMate for their healthcare needs.
                        </p>
                        <Link href="/register" passHref>
                            <Button size="lg" className="px-8 py-6 text-lg bg-white text-blue-600 hover:bg-gray-100 shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                                Create Your Free Account
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12 px-8">
                    <div className="max-w-7xl mx-auto text-center">
                        <div className="flex items-center justify-center space-x-3 mb-6">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-lg flex items-center justify-center">
                                <Zap className="w-5 h-5 text-gray-900" />
                            </div>
                            <span className="text-2xl font-bold">HealthMate</span>
                        </div>
                        <p className="text-gray-400 mb-6">
                            Your trusted partner in health and wellness
                        </p>
                        <div className="flex justify-center space-x-6 text-sm text-gray-400">
                            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                            <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
                        </div>
                        <div className="mt-6 text-gray-500 text-sm">
                            © 2025 HealthMate. All rights reserved.
                        </div>
                    </div>
                </footer>
            </div>
        );
    }

    return null;
}

const FeatureCard = ({ icon, title, description, gradient }: { 
    icon: React.ReactNode, 
    title: string, 
    description: string,
    gradient: string 
}) => (
    <div className="group p-8 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        <div className={`w-16 h-16 bg-gradient-to-r ${gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
);