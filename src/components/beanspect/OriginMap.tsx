import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { PredictionResponse } from "@/services/api";
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface OriginMapProps {
    data: PredictionResponse | null;
}

const MapUpdater: React.FC<{ center: [number, number] }> = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, 6);
    }, [center, map]);
    return null;
};

export const OriginMap: React.FC<OriginMapProps> = ({ data }) => {
    const origin = data?.origin;

    // Default center (Ethiopia - home of Arabica) if no data
    const center: [number, number] = origin
        ? [origin.latitude, origin.longitude]
        : [7.0, 36.0];

    return (
        <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <MapContainer
                center={center}
                zoom={origin ? 6 : 4}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {origin && (
                    <>
                        <Marker position={[origin.latitude, origin.longitude]}>
                            <Popup>
                                <div className="p-1">
                                    <h3 className="font-bold">{origin.species.toUpperCase()}</h3>
                                    <p className="text-sm m-0">{origin.region}, {origin.country}</p>
                                </div>
                            </Popup>
                        </Marker>
                        <MapUpdater center={[origin.latitude, origin.longitude]} />
                    </>
                )}
            </MapContainer>
        </div>
    );
};
