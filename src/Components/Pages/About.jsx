import React from 'react';
import { Star, Users, Globe, Shield, Truck, Heart, Award, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "10,000+" },
    { icon: Globe, label: "Countries Served", value: "25+" },
    { icon: Award, label: "Years in Business", value: "5+" },
    { icon: Star, label: "Average Rating", value: "4.9/5" }
  ];

  const values = [
    {
      icon: Shield,
      title: "Quality First",
      description: "We carefully curate every product to ensure it meets our high standards of quality and durability."
    },
    {
      icon: Heart,
      title: "Customer Care",
      description: "Your satisfaction is our priority. We're here to help you every step of the way."
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick and reliable shipping to get your orders to you as soon as possible."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving customers worldwide with local care and attention in every market."
    }
  ];

  const team = [
    {
      name: "Mohammad Balees",
      role: "Founder & CEO",
      image: "/Images/profile.jpg",
      description: "Passionate about bringing quality products to customers worldwide."
    },
    {
      name: "Michael Chen",
      role: "Head of Product",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      description: "Expert in sourcing and quality assurance with 10+ years experience."
    },
    {
      name: "Emily Rodriguez",
      role: "Customer Success",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      description: "Dedicated to ensuring every customer has an amazing shopping experience."
    }
  ];

  const milestones = [
    {
      year: "2019",
      title: "The Beginning",
      description: "Started as a small online store with a vision to provide quality products at affordable prices."
    },
    {
      year: "2020",
      title: "First 1,000 Customers",
      description: "Reached our first major milestone and expanded our product catalog significantly."
    },
    {
      year: "2022",
      title: "Global Expansion",
      description: "Launched international shipping and opened our first warehouse in Europe."
    },
    {
      year: "2024",
      title: "Award Recognition",
      description: "Won 'Best Online Shopping Experience' award and reached 10,000+ happy customers."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            About Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Story</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're more than just an online store. We're a community of passionate people dedicated to bringing you the best products and shopping experience possible.
          </p>
        </div>
      </section>

     

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Founded in 2019 with a simple mission: to make quality products accessible to everyone, everywhere. What started as a small passion project has grown into a trusted destination for thousands of customers worldwide.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  We believe that shopping online should be easy, enjoyable, and reliable. That's why we've built our business around three core principles: quality products, exceptional service, and genuine care for our customers.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Every product in our catalog is carefully selected and tested to ensure it meets our high standards. We're not just selling products – we're building relationships and creating experiences that our customers love.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=600&fit=crop" 
                  alt="Our workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-20 animate-pulse animation-delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Journey</h2>
            <p className="text-xl text-gray-600">
              Key milestones that have shaped our company and community.
            </p>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative flex items-center group">
                
                <div className="ml-8 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex-1 border border-gray-100">
                  <div className="flex items-center mb-2">
                    <span className="text-sm font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mr-4">
                      {milestone.year}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The passionate people behind our success, dedicated to making your shopping experience exceptional.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative mb-6">
                  <div className="w-48 h-48 mx-auto rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow duration-300">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Discover amazing products, enjoy exceptional service, and become part of our growing family of satisfied customers.
          </p>
          <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:bg-gray-50">
                <a href="/shop">            Start Shopping Now
                </a>
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;