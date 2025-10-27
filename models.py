"""
Database models for Himanshi Ghar Medical Assistance data
"""

from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Zone(db.Model):
    """Zones/areas in Delhi NCT"""
    __tablename__ = 'zones'
    
    id = db.Column(db.Integer, primary_key=True)
    zone_key = db.Column(db.String(50), unique=True, nullable=False)
    name = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    facilities = db.relationship('AnimalFacility', backref='zone_ref', lazy=True)
    emergency_contacts = db.relationship('ZoneEmergencyContact', backref='zone_ref', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'zone_key': self.zone_key,
            'name': self.name,
            'description': self.description,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class AnimalFacility(db.Model):
    """Veterinary hospitals, clinics, and dispensaries"""
    __tablename__ = 'animal_facilities'
    
    id = db.Column(db.Integer, primary_key=True)
    facility_id = db.Column(db.String(100), unique=True, nullable=False)
    name = db.Column(db.String(255), nullable=False)
    type = db.Column(db.String(50), nullable=False)  # Hospital, Clinic, Dispensary
    ownership = db.Column(db.String(100), nullable=False)
    is_24x7 = db.Column(db.Boolean, default=False)
    zone_id = db.Column(db.Integer, db.ForeignKey('zones.id'), nullable=True)
    zone_name = db.Column(db.String(255))
    locality = db.Column(db.String(255))
    full_address = db.Column(db.Text)
    phone = db.Column(db.String(255))
    email = db.Column(db.String(255))
    website = db.Column(db.String(500))
    verified_source = db.Column(db.String(255))
    latitude = db.Column(db.Numeric(10, 8))
    longitude = db.Column(db.Numeric(11, 8))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.facility_id,
            'name': self.name,
            'type': self.type,
            'ownership': self.ownership,
            'is24x7': self.is_24x7,
            'zone': self.zone_name,
            'locality': self.locality,
            'fullAddress': self.full_address,
            'phone': self.phone,
            'email': self.email,
            'website': self.website,
            'verifiedSource': self.verified_source,
            'latitude': float(self.latitude) if self.latitude else None,
            'longitude': float(self.longitude) if self.longitude else None
        }

class EmergencyHelpline(db.Model):
    """Emergency contact numbers for animal assistance"""
    __tablename__ = 'emergency_helplines'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    number = db.Column(db.String(50), nullable=False)
    description = db.Column(db.Text)
    availability = db.Column(db.String(100))
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'name': self.name,
            'number': self.number,
            'description': self.description,
            'availability': self.availability
        }

class ZoneEmergencyContact(db.Model):
    """Zone-specific emergency contact information"""
    __tablename__ = 'zone_emergency_contacts'
    
    id = db.Column(db.Integer, primary_key=True)
    zone_id = db.Column(db.Integer, db.ForeignKey('zones.id'), nullable=False)
    contact_info = db.Column(db.String(500), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'zone_id': self.zone_id,
            'contact_info': self.contact_info
        }
