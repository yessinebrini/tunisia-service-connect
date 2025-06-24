
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Users, MapPin, Shield, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-900">
          Services Tunisia
        </div>
        <div className="flex gap-4">
          <Link to="/app">
            <Button variant="outline">Accéder à l'app</Button>
          </Link>
          <Link to="/admin">
            <Button className="bg-blue-600 hover:bg-blue-700">Admin</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-4 bg-blue-100 text-blue-800">
          Plateforme Officielle Tunisienne
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Connecter les Citoyens avec les
          <span className="text-blue-600 block">Prestataires Agréés</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Une plateforme gouvernementale moderne qui facilite l'accès aux services 
          de qualité pour tous les Tunisiens. Plomberie, électricité, nettoyage et plus encore.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/app">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 text-lg">
              Commencer Maintenant
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
            En savoir plus
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Pourquoi choisir notre plateforme?
          </h2>
          <p className="text-xl text-gray-600">
            Une solution complète approuvée par le gouvernement tunisien
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Prestataires Certifiés</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Tous nos prestataires sont vérifiés et certifiés par les autorités compétentes
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">Couverture Nationale</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Services disponibles dans toute la Tunisie avec des temps de réponse optimisés
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Contrôle Qualité</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Chaque intervention est contrôlée par nos inspecteurs gouvernementaux
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">2,500+</div>
              <div className="text-blue-200">Prestataires Certifiés</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15,000+</div>
              <div className="text-blue-200">Services Réalisés</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24</div>
              <div className="text-blue-200">Gouvernorats Couverts</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8/5</div>
              <div className="text-blue-200">Satisfaction Client</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600">
            Une gamme complète de services pour votre maison
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Plomberie", icon: "🔧", color: "bg-blue-500" },
            { name: "Électricité", icon: "⚡", color: "bg-yellow-500" },
            { name: "Nettoyage", icon: "🧹", color: "bg-green-500" },
            { name: "Jardinage", icon: "🌱", color: "bg-emerald-500" },
            { name: "Peinture", icon: "🎨", color: "bg-purple-500" },
            { name: "Climatisation", icon: "❄️", color: "bg-cyan-500" },
            { name: "Réparations", icon: "🔨", color: "bg-orange-500" },
            { name: "Sécurité", icon: "🔒", color: "bg-red-500" }
          ].map((service) => (
            <Card key={service.name} className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-6">
                <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-4 text-2xl`}>
                  {service.icon}
                </div>
                <h3 className="font-semibold text-lg">{service.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Prêt à commencer?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez des milliers de Tunisiens qui font confiance à notre plateforme
          </p>
          <Link to="/app">
            <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
              Créer ma première demande
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Services Tunisia</h3>
              <p className="text-gray-400">
                Plateforme officielle du gouvernement tunisien pour les services à domicile.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Plomberie</li>
                <li>Électricité</li>
                <li>Nettoyage</li>
                <li>Jardinage</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Centre d'aide</li>
                <li>Nous contacter</li>
                <li>FAQ</li>
                <li>Signaler un problème</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Gouvernement</h4>
              <ul className="space-y-2 text-gray-400">
                <li>République Tunisienne</li>
                <li>Ministère du Commerce</li>
                <li>Conditions d'utilisation</li>
                <li>Politique de confidentialité</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 République Tunisienne. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
