/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BenchLocation {
  id: string;
  name: string;
  locality: string;
  metroStation: string;
  address: string;
  distance: number; // in km
  availablePorts: number;
  totalPorts: number;
  batteryStatus: number; // percentage (e.g. 85)
  solarChargingStatus: 'Optimal' | 'Moderate' | 'Low' | 'Idle';
  solarOutputWatts: number;
  walkingTime: number; // in minutes
  coordinates: { x: number; y: number }; // Relative percentage coordinates for our custom simulated map
  latLng: { lat: number; lng: number }; // Real geographical Google Maps latitude & longitude
  googleMapsUrl: string;
}

export interface BenchComponent {
  id: string;
  name: string;
  purpose: string;
  workingPrinciple: string;
  powerRating: string;
  voltageRating: string;
  advantages: string[];
  maintenance: string;
  lifetime: string;
  x: number; // X coordinate on the vector diagram
  y: number; // Y coordinate on the vector diagram
  category: 'electrical' | 'structural' | 'energy';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
