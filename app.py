#!/usr/bin/env python3
"""
Flask application for serving Himanshi Ghar website
Serves the React frontend and provides API endpoints for medical assistance data
"""

import os
from flask import Flask, send_from_directory, send_file, jsonify, request
from flask_cors import CORS
import logging
from dotenv import load_dotenv
from models import db, Zone, AnimalFacility, EmergencyHelpline, ZoneEmergencyContact

# Load environment variables from .env file
load_dotenv()

# Create Flask application
app = Flask(__name__, static_folder='dist', static_url_path='')

# Enable CORS for all routes (useful for development and API calls)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configuration
class Config:
    """Application configuration"""
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')
    PORT = int(os.environ.get('PORT', 5000))
    HOST = os.environ.get('HOST', '0.0.0.0')
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL', 'postgresql://admin:admin123@localhost:5432/himanshi_ghar')
    SQLALCHEMY_TRACK_MODIFICATIONS = False

app.config.from_object(Config)

# Initialize database
db.init_app(app)

@app.route('/')
def index():
    """Serve the main React application"""
    try:
        return send_file('dist/index.html')
    except FileNotFoundError:
        logger.error("dist/index.html not found. Make sure to build the frontend first.")
        return jsonify({
            'error': 'Frontend not built',
            'message': 'Please run "npm run build" to build the frontend first'
        }), 500

@app.route('/health')
def health_check():
    """Health check endpoint for monitoring"""
    return jsonify({
        'status': 'healthy',
        'service': 'himanshi-ghar-website',
        'version': '1.0.0'
    })

@app.route('/api/status')
def api_status():
    """API status endpoint"""
    return jsonify({
        'api_status': 'running',
        'message': 'Backend API is ready for medical assistance data'
    })

@app.route('/api/medical-assistance/zones')
def get_zones():
    """Get all zones with their facilities"""
    try:
        zones = Zone.query.all()
        zones_data = {}
        
        for zone in zones:
            facilities = AnimalFacility.query.filter_by(zone_id=zone.id).all()
            emergency_contacts = ZoneEmergencyContact.query.filter_by(zone_id=zone.id).all()
            
            zones_data[zone.zone_key] = {
                'name': zone.name,
                'description': zone.description,
                'facilities': [facility.to_dict() for facility in facilities],
                'emergencyContacts': [contact.contact_info for contact in emergency_contacts]
            }
        
        return jsonify(zones_data)
    except Exception as e:
        logger.error(f"Error fetching zones: {e}")
        return jsonify({'error': 'Failed to fetch zones data'}), 500

@app.route('/api/medical-assistance/emergency-helplines')
def get_emergency_helplines():
    """Get all emergency helplines"""
    try:
        helplines = EmergencyHelpline.query.filter_by(is_active=True).all()
        return jsonify([helpline.to_dict() for helpline in helplines])
    except Exception as e:
        logger.error(f"Error fetching emergency helplines: {e}")
        return jsonify({'error': 'Failed to fetch emergency helplines'}), 500

@app.route('/api/medical-assistance/facilities')
def get_facilities():
    """Get all facilities with optional zone filtering"""
    try:
        zone_key = request.args.get('zone')
        
        if zone_key:
            zone = Zone.query.filter_by(zone_key=zone_key).first()
            if not zone:
                return jsonify({'error': 'Zone not found'}), 404
            facilities = AnimalFacility.query.filter_by(zone_id=zone.id).all()
        else:
            facilities = AnimalFacility.query.all()
        
        return jsonify([facility.to_dict() for facility in facilities])
    except Exception as e:
        logger.error(f"Error fetching facilities: {e}")
        return jsonify({'error': 'Failed to fetch facilities'}), 500

# Serve static files from the React build
@app.route('/<path:path>')
def serve_static(path):
    """Serve static files from the React build directory"""
    try:
        return send_from_directory('dist', path)
    except FileNotFoundError:
        # For SPA routing, return index.html for non-static file requests
        if not path.startswith('assets/') and '.' not in path:
            return send_file('dist/index.html')
        return jsonify({'error': 'File not found'}), 404

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors by serving the React app (for client-side routing)"""
    return send_file('dist/index.html')

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    logger.error(f"Internal server error: {error}")
    return jsonify({
        'error': 'Internal server error',
        'message': 'Something went wrong on our end'
    }), 500

if __name__ == '__main__':
    # Development server (use Gunicorn for production)
    logger.info(f"Starting development server on {Config.HOST}:{Config.PORT}")
    app.run(
        host=Config.HOST,
        port=Config.PORT,
        debug=Config.DEBUG
    )
