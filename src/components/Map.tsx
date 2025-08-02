import React, { useRef, useEffect } from 'react';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = 'YOUR_MAPBOX_ACCESS_TOKEN';

interface MapProps {
  longitude: number;
  latitude: number;
  zoom?: number;
}

const Map: React.FC<MapProps> = ({ longitude, latitude, zoom = 8 }) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mapContainer.current) {
      const map = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [longitude, latitude],
        zoom: zoom
      });
    }
  }, [longitude, latitude, zoom]);

  return <div ref={mapContainer} className="map-container w-full h-64" aria-label="Map" />;
};

export default Map;
