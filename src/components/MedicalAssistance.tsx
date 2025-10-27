import React, { useState } from 'react';
import { MapPin, Phone, Clock, Building, Heart, Stethoscope, Globe, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { delhiAnimalNetwork, emergencyHelplines } from '../data/delhiAnimalNetwork';

const MedicalAssistance = () => {
  const [selectedZone, setSelectedZone] = useState<string>("");

  const getOwnershipColor = (ownership) => {
    if (ownership.includes('Government')) return 'bg-blue-100 text-blue-800';
    if (ownership === 'NGO') return 'bg-green-100 text-green-800';
    if (ownership === 'Private') return 'bg-purple-100 text-purple-800';
    return 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type) => {
    if (type === 'Hospital') return <Building className="h-4 w-4" />;
    if (type === 'Clinic') return <Stethoscope className="h-4 w-4" />;
    if (type === 'Dispensary') return <Heart className="h-4 w-4" />;
    return <Building className="h-4 w-4" />;
  };

  const filteredZones = selectedZone 
    ? { [selectedZone]: delhiAnimalNetwork[selectedZone] }
    : delhiAnimalNetwork;

  const totalFacilities = Object.values(delhiAnimalNetwork).reduce((total, zone) => total + zone.facilities.length, 0);
  const govtFacilities = Object.values(delhiAnimalNetwork).reduce((total, zone) => 
    total + zone.facilities.filter(f => f.ownership.includes('Government')).length, 0);
  const ngoFacilities = Object.values(delhiAnimalNetwork).reduce((total, zone) => 
    total + zone.facilities.filter(f => f.ownership === 'NGO').length, 0);
  const emergencyFacilities = Object.values(delhiAnimalNetwork).reduce((total, zone) => 
    total + zone.facilities.filter(f => f.is24x7).length, 0);

  return (
    <div className="container mx-auto px-4 py-8 pt-24">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Delhi Animal Medical Network
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive directory of veterinary hospitals, clinics, and emergency services across Delhi NCT
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{totalFacilities}</div>
            <div className="text-sm text-gray-600">Total Facilities</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{govtFacilities}</div>
            <div className="text-sm text-gray-600">Government</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{ngoFacilities}</div>
            <div className="text-sm text-gray-600">NGO Centers</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{emergencyFacilities}</div>
            <div className="text-sm text-gray-600">24x7 Emergency</div>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Helplines */}
      <Card className="mb-8 border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-700">
            <Phone className="h-5 w-5" />
            Emergency Helplines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {emergencyHelplines.map((helpline, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                <div>
                  <div className="font-semibold text-gray-900">{helpline.name}</div>
                  <div className="text-sm text-gray-600">{helpline.description}</div>
                  <div className="text-xs text-gray-500">{helpline.availability}</div>
                </div>
                <div className="text-lg font-bold text-red-600">{helpline.number}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Zone Filter */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <h2 className="text-2xl font-bold text-gray-900">Find Facilities by Zone</h2>
          <Select
            value={selectedZone || "__all__"}
            onValueChange={(v) => setSelectedZone(v === "__all__" ? "" : v)}
          >
            <SelectTrigger className="w-full sm:w-80">
              <SelectValue placeholder="Select a zone or view all" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">All Zones</SelectItem>
              {Object.entries(delhiAnimalNetwork).map(([key, zone]) => (
                <SelectItem key={key} value={key}>{zone.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Zone-wise Facilities */}
      <div className="space-y-8">
        {Object.entries(filteredZones).map(([zoneKey, zone]) => (
          <Card key={zoneKey} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {zone.name}
                </div>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {zone.facilities.length} facilities
                </Badge>
              </CardTitle>
              <p className="text-blue-100">{zone.description}</p>
            </CardHeader>
            <CardContent className="p-6">
              {/* Zone Emergency Contacts */}
              {zone.emergencyContacts && zone.emergencyContacts.length > 0 && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Zone Emergency Contacts
                  </h4>
                  <ul className="space-y-1">
                    {zone.emergencyContacts.map((contact, idx) => (
                      <li key={idx} className="text-sm text-yellow-700">
                        • {contact}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Facilities */}
              <div className="grid md:grid-cols-2 gap-6">
                {zone.facilities.map((facility) => (
                  <Card key={facility.id} className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            {getTypeIcon(facility.type)}
                            {facility.name}
                          </CardTitle>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge variant="outline" className={getOwnershipColor(facility.ownership)}>
                              {facility.ownership}
                            </Badge>
                            <Badge variant="outline">
                              {facility.type}
                            </Badge>
                            {facility.is24x7 && (
                              <Badge className="bg-red-100 text-red-800">
                                <Clock className="h-3 w-3 mr-1" />
                                24x7
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">{facility.locality}</div>
                            <div className="text-sm text-gray-600">{facility.fullAddress}</div>
                          </div>
                        </div>

                        {facility.phone && (
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-gray-500" />
                            <a 
                              href={`tel:${facility.phone.split(';')[0].trim()}`}
                              className="text-sm text-blue-600 hover:underline"
                            >
                              {facility.phone}
                            </a>
                          </div>
                        )}

                        {facility.email && (
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-gray-500" />
                            <a 
                              href={`mailto:${facility.email}`}
                              className="text-sm text-blue-600 hover:underline"
                            >
                              {facility.email}
                            </a>
                          </div>
                        )}

                        {facility.website && (
                          <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4 text-gray-500" />
                            <a 
                              href={facility.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 hover:underline"
                            >
                              Visit Website
                            </a>
                          </div>
                        )}

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <CheckCircle className="h-3 w-3" />
                          Source: {facility.verifiedSource}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Important Information */}
      <Card className="mt-8 border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-800">Important Information</CardTitle>
        </CardHeader>
        <CardContent className="text-orange-700 space-y-2">
          <p>• Always call ahead to confirm availability and services, especially for emergency care.</p>
          <p>• Government facilities may have specific hours of operation and fee structures.</p>
          <p>• NGO facilities often provide services for stray animals and may have different policies for pet owners.</p>
          <p>• In case of severe emergencies, contact multiple facilities to ensure immediate care.</p>
          <p>• Keep emergency contact numbers readily available for quick access during critical situations.</p>
        </CardContent>
      </Card>

      {/* Data Disclaimer */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          Data compiled from official government sources, NGO websites, and verified directory listings. 
          Information is subject to change. Please verify contact details before visiting.
        </p>
        <p className="mt-2">
          Last updated: {new Date().toLocaleDateString('en-IN')} | 
          Total verified facilities: {totalFacilities} across {Object.keys(delhiAnimalNetwork).length} zones
        </p>
      </div>
    </div>
  );
};

export default MedicalAssistance;