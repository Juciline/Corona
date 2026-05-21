import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

export interface MatchResult {
  ride: any;
  score: number;
  detourKm: number;
  pickupPoint: { lat: number; lng: number };
  dropoffPoint: { lat: number; lng: number };
  estimatedPrice: number;
}

@Injectable()
export class MatchingService {
  constructor(private prisma: PrismaService) {}

  async findMatches(params: {
    originLat: number;
    originLng: number;
    destinationLat: number;
    destinationLng: number;
    date?: string;
    maxDetourKm?: number;
  }): Promise<MatchResult[]> {
    const maxDetour = params.maxDetourKm || 5;

    // Find rides that are scheduled and have seats
    const rides = await this.prisma.ride.findMany({
      where: {
        status: 'SCHEDULED',
        availableSeats: { gte: 1 },
        ...(params.date
          ? {
              departureTime: {
                gte: new Date(params.date + 'T00:00:00'),
                lte: new Date(params.date + 'T23:59:59'),
              },
            }
          : { departureTime: { gte: new Date() } }),
      },
      include: {
        driver: { select: { id: true, name: true, avatarUrl: true, averageRating: true, totalReviews: true } },
        vehicle: true,
      },
    });

    const results: MatchResult[] = [];

    for (const ride of rides) {
      const match = this.calculateMatch(
        params.originLat, params.originLng,
        params.destinationLat, params.destinationLng,
        ride, maxDetour,
      );

      if (match) {
        results.push(match);
      }
    }

    // Sort by score descending
    results.sort((a, b) => b.score - a.score);

    return results;
  }

  private calculateMatch(
    passengerOriginLat: number, passengerOriginLng: number,
    passengerDestLat: number, passengerDestLng: number,
    ride: any, maxDetourKm: number,
  ): MatchResult | null {
    // Calculate direct passenger trip distance
    const passengerDirectDistance = this.haversineDistance(
      passengerOriginLat, passengerOriginLng,
      passengerDestLat, passengerDestLng,
    );

    // Calculate ride total distance
    const rideTotalDistance = this.haversineDistance(
      ride.originLat, ride.originLng,
      ride.destinationLat, ride.destinationLng,
    );

    // Find closest point on ride route to passenger origin
    const originProximity = this.findClosestPointOnRoute(
      passengerOriginLat, passengerOriginLng,
      ride.originLat, ride.originLng,
      ride.destinationLat, ride.destinationLng,
    );

    // Find closest point on ride route to passenger destination
    const destProximity = this.findClosestPointOnRoute(
      passengerDestLat, passengerDestLng,
      ride.originLat, ride.originLng,
      ride.destinationLat, ride.destinationLng,
    );

    // Check if detour is acceptable
    const totalDetour = originProximity.distance + destProximity.distance;
    if (totalDetour > maxDetourKm) return null;

    // Calculate score
    const proximityScore = Math.max(0, 1 - (totalDetour / maxDetourKm));
    const directionScore = this.calculateDirectionScore(
      ride.originLat, ride.originLng,
      ride.destinationLat, ride.destinationLng,
      passengerOriginLat, passengerOriginLng,
      passengerDestLat, passengerDestLng,
    );

    const score = proximityScore * 0.6 + directionScore * 0.4;

    // Calculate price proportional to distance
    const priceRatio = passengerDirectDistance / rideTotalDistance;
    const estimatedPrice = Math.max(5, Math.round(ride.pricePerSeat * priceRatio * 100) / 100);

    return {
      ride,
      score: Math.round(score * 100) / 100,
      detourKm: Math.round(totalDetour * 10) / 10,
      pickupPoint: originProximity.point,
      dropoffPoint: destProximity.point,
      estimatedPrice,
    };
  }

  private findClosestPointOnRoute(
    pointLat: number, pointLng: number,
    routeStartLat: number, routeStartLng: number,
    routeEndLat: number, routeEndLng: number,
  ): { distance: number; point: { lat: number; lng: number } } {
    // Simple linear interpolation to find closest point on route line
    const A = { lat: routeStartLat, lng: routeStartLng };
    const B = { lat: routeEndLat, lng: routeEndLng };
    const P = { lat: pointLat, lng: pointLng };

    const AB = { lat: B.lat - A.lat, lng: B.lng - A.lng };
    const AP = { lat: P.lat - A.lat, lng: P.lng - A.lng };

    const ab2 = AB.lat * AB.lat + AB.lng * AB.lng;
    const ap_ab = AP.lat * AB.lat + AP.lng * AB.lng;

    let t = ap_ab / ab2;
    t = Math.max(0, Math.min(1, t));

    const closestPoint = {
      lat: A.lat + t * AB.lat,
      lng: A.lng + t * AB.lng,
    };

    const distance = this.haversineDistance(P.lat, P.lng, closestPoint.lat, closestPoint.lng);

    return { distance, point: closestPoint };
  }

  private calculateDirectionScore(
    rideOriginLat: number, rideOriginLng: number,
    rideDestLat: number, rideDestLng: number,
    passOriginLat: number, passOriginLng: number,
    passDestLat: number, passDestLng: number,
  ): number {
    // Calculate angle between ride direction and passenger direction
    const rideBearing = this.calculateBearing(rideOriginLat, rideOriginLng, rideDestLat, rideDestLng);
    const passBearing = this.calculateBearing(passOriginLat, passOriginLng, passDestLat, passDestLng);

    const angleDiff = Math.abs(rideBearing - passBearing);
    const normalizedDiff = angleDiff > 180 ? 360 - angleDiff : angleDiff;

    return Math.max(0, 1 - normalizedDiff / 180);
  }

  private calculateBearing(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const dLng = this.toRad(lng2 - lng1);
    const y = Math.sin(dLng) * Math.cos(this.toRad(lat2));
    const x = Math.cos(this.toRad(lat1)) * Math.sin(this.toRad(lat2)) -
              Math.sin(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) * Math.cos(dLng);
    let bearing = Math.atan2(y, x) * (180 / Math.PI);
    return (bearing + 360) % 360;
  }

  haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371;
    const dLat = this.toRad(lat2 - lat1);
    const dLng = this.toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}
