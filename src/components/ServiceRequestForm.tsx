
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface ServiceRequestFormProps {
  onSubmit: (request: {
    title: string;
    description: string;
    location: string;
    address: string;
    clientName: string;
    clientPhone: string;
    serviceType: string;
    priority: 'low' | 'medium' | 'high';
  }) => void;
  onCancel: () => void;
}

const ServiceRequestForm = ({ onSubmit, onCancel }: ServiceRequestFormProps) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    address: '',
    clientName: '',
    clientPhone: '',
    serviceType: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Nouvelle Demande de Service</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName">Nom Complet</Label>
              <Input
                id="clientName"
                value={formData.clientName}
                onChange={(e) => handleChange('clientName', e.target.value)}
                placeholder="Ahmed Ben Ali"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientPhone">Téléphone</Label>
              <Input
                id="clientPhone"
                value={formData.clientPhone}
                onChange={(e) => handleChange('clientPhone', e.target.value)}
                placeholder="+216 98 123 456"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Titre du Service</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Réparation de plomberie urgente"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description Détaillée</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Décrivez le problème et le travail nécessaire..."
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="serviceType">Type de Service</Label>
              <Select value={formData.serviceType} onValueChange={(value) => handleChange('serviceType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez le service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plumbing">Plomberie</SelectItem>
                  <SelectItem value="electrical">Électricité</SelectItem>
                  <SelectItem value="cleaning">Nettoyage</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="renovation">Rénovation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priorité</Label>
              <Select value={formData.priority} onValueChange={(value: 'low' | 'medium' | 'high') => handleChange('priority', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez la priorité" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Basse</SelectItem>
                  <SelectItem value="medium">Moyenne</SelectItem>
                  <SelectItem value="high">Haute</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Gouvernorat</Label>
              <Select value={formData.location} onValueChange={(value) => handleChange('location', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez le gouvernorat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Tunis">Tunis</SelectItem>
                  <SelectItem value="Ariana">Ariana</SelectItem>
                  <SelectItem value="Ben Arous">Ben Arous</SelectItem>
                  <SelectItem value="Manouba">Manouba</SelectItem>
                  <SelectItem value="Nabeul">Nabeul</SelectItem>
                  <SelectItem value="Zaghouan">Zaghouan</SelectItem>
                  <SelectItem value="Bizerte">Bizerte</SelectItem>
                  <SelectItem value="Béja">Béja</SelectItem>
                  <SelectItem value="Jendouba">Jendouba</SelectItem>
                  <SelectItem value="Kef">Kef</SelectItem>
                  <SelectItem value="Siliana">Siliana</SelectItem>
                  <SelectItem value="Sousse">Sousse</SelectItem>
                  <SelectItem value="Monastir">Monastir</SelectItem>
                  <SelectItem value="Mahdia">Mahdia</SelectItem>
                  <SelectItem value="Sfax">Sfax</SelectItem>
                  <SelectItem value="Kairouan">Kairouan</SelectItem>
                  <SelectItem value="Kasserine">Kasserine</SelectItem>
                  <SelectItem value="Sidi Bouzid">Sidi Bouzid</SelectItem>
                  <SelectItem value="Gabès">Gabès</SelectItem>
                  <SelectItem value="Médenine">Médenine</SelectItem>
                  <SelectItem value="Tataouine">Tataouine</SelectItem>
                  <SelectItem value="Gafsa">Gafsa</SelectItem>
                  <SelectItem value="Tozeur">Tozeur</SelectItem>
                  <SelectItem value="Kebili">Kebili</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Adresse Complète</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="15 Rue Habib Bourguiba, Tunis"
                required
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
              Créer la Demande
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Annuler
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ServiceRequestForm;
