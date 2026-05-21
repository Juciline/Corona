'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface MapViewProps {
  center: [number, number]
  zoom?: number
  markers?: { position: [number, number]; label: string }[]
  route?: [number, number][]
  className?: string
}

export default function MapView({ center, zoom = 10, markers = [], route, className = '' }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    const map = L.map(mapRef.current).setView(center, zoom)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer)
      }
    })

    // Add markers
    markers.forEach(({ position, label }) => {
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div class="bg-primary-500 text-white px-2 py-1 rounded-lg text-xs font-semibold shadow-md whitespace-nowrap">${label}</div>`,
        iconSize: [80, 30],
        iconAnchor: [40, 15],
      })

      L.marker(position, { icon }).addTo(map)
    })

    // Add route line
    if (route && route.length > 1) {
      L.polyline(route, {
        color: '#1B6B4A',
        weight: 3,
        opacity: 0.7,
        dashArray: '10, 10',
      }).addTo(map)
    }

    // Fit bounds
    if (markers.length > 0) {
      const bounds = L.latLngBounds(markers.map((m) => m.position))
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [markers, route])

  return (
    <div className={`w-full h-[400px] rounded-xl overflow-hidden shadow-md ${className}`}>
      <div ref={mapRef} className="w-full h-full" />
    </div>
  )
}
