
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, User, Phone, Calendar, CheckCircle } from "lucide-react";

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

interface ServiceRequestCardProps {
  request: ServiceRequest;
  userRole: 'client' | 'provider' | 'government';
  onUpdateStatus: (requestId: string, newStatus: ServiceRequest['status']) => void;
  onTakeJob: (requestId: string) => void;
  getStatusIcon: (status: string) => JSX.Element;
  getStatusColor: (status: string) => string;
  getStatusText: (status: string) => string;
}

const ServiceRequestCard = ({ 
  request, 
  userRole, 
  onUpdateStatus, 
  onTakeJob, 
  getStatusIcon, 
  getStatusColor, 
  getStatusText 
}: ServiceRequestCardProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getServiceTypeText = (type: string) => {
    switch (type) {
      case 'plumbing': return 'Plomberie';
      case 'electrical': return 'Électricité';
      case 'cleaning': return 'Nettoyage';
      case 'maintenance': return 'Maintenance';
      case 'renovation': return 'Rénovation';
      default: return type;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const canTakeJob = userRole === 'provider' && request.status === 'open';
  const canStartWork = userRole === 'provider' && request.status === 'assigned' && request.providerId === 'current-provider';
  const canFinishWork = userRole === 'provider' && request.status === 'in-progress' && request.providerId === 'current-provider';
  const canApprove = userRole === 'government' && request.status === 'pending-approval';
  const canMarkPaid = userRole === 'government' && request.status === 'completed';

  return (
    <Card className="w-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold text-gray-900">
            {request.title}
          </CardTitle>
          <div className="flex gap-2">
            <Badge className={getPriorityColor(request.priority)}>
              {request.priority === 'high' ? 'Urgent' : 
               request.priority === 'medium' ? 'Moyen' : 'Bas'}
            </Badge>
            <Badge className={getStatusColor(request.status)}>
              <span className="flex items-center gap-1">
                {getStatusIcon(request.status)}
                {getStatusText(request.status)}
              </span>
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-700">{request.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{request.location} - {request.address}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(request.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <User className="h-4 w-4" />
            <span>{request.clientName}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Phone className="h-4 w-4" />
            <span>{request.clientPhone}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{getServiceTypeText(request.serviceType)}</Badge>
          {request.estimatedCost && (
            <Badge variant="outline">{request.estimatedCost} TND</Badge>
          )}
          {request.providerName && (
            <Badge variant="outline">Assigné à: {request.providerName}</Badge>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4">
          {canTakeJob && (
            <Button 
              onClick={() => onTakeJob(request.id)}
              className="bg-green-600 hover:bg-green-700"
            >
              Prendre ce Travail
            </Button>
          )}
          
          {canStartWork && (
            <Button 
              onClick={() => onUpdateStatus(request.id, 'in-progress')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Commencer le Travail
            </Button>
          )}
          
          {canFinishWork && (
            <Button 
              onClick={() => onUpdateStatus(request.id, 'pending-approval')}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Travail Terminé
            </Button>
          )}
          
          {canApprove && (
            <div className="flex gap-2">
              <Button 
                onClick={() => onUpdateStatus(request.id, 'completed')}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approuver
              </Button>
              <Button 
                onClick={() => onUpdateStatus(request.id, 'in-progress')}
                variant="outline"
                className="border-red-300 text-red-600 hover:bg-red-50"
              >
                Demander Corrections
              </Button>
            </div>
          )}
          
          {canMarkPaid && (
            <Button 
              onClick={() => onUpdateStatus(request.id, 'paid')}
              className="bg-gray-600 hover:bg-gray-700"
            >
              Marquer comme Payé
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ServiceRequestCard;
