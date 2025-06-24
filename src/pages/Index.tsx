
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, CheckCircle, Clock, AlertCircle, MapPin, User, Phone } from "lucide-react";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import ServiceRequestCard from "@/components/ServiceRequestCard";

interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  location: string;
  address: string;
  clientName: string;
  clientPhone: string;
  serviceType: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'assigned' | 'in-progress' | 'pending-approval' | 'completed' | 'paid';
  providerId?: string;
  providerName?: string;
  createdAt: string;
  estimatedCost?: number;
}

const mockRequests: ServiceRequest[] = [
  {
    id: '1',
    title: 'Réparation de plomberie urgente',
    description: 'Fuite d\'eau dans la cuisine, besoin d\'intervention rapide',
    location: 'Tunis',
    address: '15 Rue Habib Bourguiba, Tunis',
    clientName: 'Ahmed Ben Ali',
    clientPhone: '+216 98 123 456',
    serviceType: 'plumbing',
    priority: 'high',
    status: 'assigned',
    providerId: 'p1',
    providerName: 'Plomberie Moderne',
    createdAt: '2024-06-24T10:00:00Z',
    estimatedCost: 150
  },
  {
    id: '2',
    title: 'Installation électrique',
    description: 'Installation de nouveaux prises électriques dans le salon',
    location: 'Sfax',
    address: '42 Avenue Hedi Chaker, Sfax',
    clientName: 'Fatma Trabelsi',
    clientPhone: '+216 97 234 567',
    serviceType: 'electrical',
    priority: 'medium',
    status: 'open',
    createdAt: '2024-06-24T09:30:00Z'
  },
  {
    id: '3',
    title: 'Nettoyage professionnel',
    description: 'Nettoyage complet d\'un appartement de 3 pièces',
    location: 'Sousse',
    address: '28 Rue de la République, Sousse',
    clientName: 'Mohamed Sassi',
    clientPhone: '+216 96 345 678',
    serviceType: 'cleaning',
    priority: 'low',
    status: 'pending-approval',
    providerId: 'p3',
    providerName: 'Clean Pro',
    createdAt: '2024-06-24T08:15:00Z',
    estimatedCost: 80
  }
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("client");
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requests, setRequests] = useState<ServiceRequest[]>(mockRequests);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <Clock className="h-4 w-4" />;
      case 'assigned': return <User className="h-4 w-4" />;
      case 'in-progress': return <AlertCircle className="h-4 w-4" />;
      case 'pending-approval': return <CheckCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'assigned': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-orange-100 text-orange-800';
      case 'pending-approval': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'paid': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Ouvert';
      case 'assigned': return 'Assigné';
      case 'in-progress': return 'En cours';
      case 'pending-approval': return 'En attente d\'approbation';
      case 'completed': return 'Terminé';
      case 'paid': return 'Payé';
      default: return status;
    }
  };

  const handleCreateRequest = (newRequest: Omit<ServiceRequest, 'id' | 'createdAt' | 'status'>) => {
    const request: ServiceRequest = {
      ...newRequest,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'open'
    };
    setRequests([request, ...requests]);
    setShowRequestForm(false);
  };

  const handleUpdateStatus = (requestId: string, newStatus: ServiceRequest['status']) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: newStatus } : req
    ));
  };

  const handleTakeJob = (requestId: string) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { 
        ...req, 
        status: 'assigned', 
        providerId: 'current-provider',
        providerName: 'Mon Entreprise'
      } : req
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Plateforme Services Tunisie
          </h1>
          <p className="text-lg text-gray-600">
            Connecter les citoyens avec les prestataires de services agréés
          </p>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="client">Client</TabsTrigger>
            <TabsTrigger value="provider">Prestataire</TabsTrigger>
            <TabsTrigger value="government">Contrôleur</TabsTrigger>
          </TabsList>

          {/* Client View */}
          <TabsContent value="client" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-gray-900">Mes Demandes de Service</h2>
              <Button onClick={() => setShowRequestForm(true)} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle Demande
              </Button>
            </div>

            {showRequestForm && (
              <ServiceRequestForm
                onSubmit={handleCreateRequest}
                onCancel={() => setShowRequestForm(false)}
              />
            )}

            <div className="grid gap-6">
              {requests.map((request) => (
                <ServiceRequestCard
                  key={request.id}
                  request={request}
                  userRole="client"
                  onUpdateStatus={handleUpdateStatus}
                  onTakeJob={handleTakeJob}
                  getStatusIcon={getStatusIcon}
                  getStatusColor={getStatusColor}
                  getStatusText={getStatusText}
                />
              ))}
            </div>
          </TabsContent>

          {/* Provider View */}
          <TabsContent value="provider" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-gray-900">Opportunités de Travail</h2>
              <Badge variant="outline" className="text-sm">
                Entreprise Agréée
              </Badge>
            </div>

            <div className="grid gap-6">
              {requests.filter(req => req.status === 'open' || req.providerId === 'current-provider').map((request) => (
                <ServiceRequestCard
                  key={request.id}
                  request={request}
                  userRole="provider"
                  onUpdateStatus={handleUpdateStatus}
                  onTakeJob={handleTakeJob}
                  getStatusIcon={getStatusIcon}
                  getStatusColor={getStatusColor}
                  getStatusText={getStatusText}
                />
              ))}
            </div>
          </TabsContent>

          {/* Government View */}
          <TabsContent value="government" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-gray-900">Contrôle et Validation</h2>
              <Badge variant="outline" className="text-sm">
                Inspecteur Gouvernemental
              </Badge>
            </div>

            <div className="grid gap-6">
              {requests.filter(req => ['pending-approval', 'completed', 'paid'].includes(req.status)).map((request) => (
                <ServiceRequestCard
                  key={request.id}
                  request={request}
                  userRole="government"
                  onUpdateStatus={handleUpdateStatus}
                  onTakeJob={handleTakeJob}
                  getStatusIcon={getStatusIcon}
                  getStatusColor={getStatusColor}
                  getStatusText={getStatusText}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
