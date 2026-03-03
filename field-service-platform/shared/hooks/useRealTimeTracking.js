// ============================================================
// FSM Pro — useRealTimeTracking Hook
// Simulates GPS tracking with smooth animated position changes
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';

// Simulate a smooth path between two points
function interpolate(start, end, t) {
  return {
    lat: start.lat + (end.lat - start.lat) * t,
    lng: start.lng + (end.lng - start.lng) * t,
  };
}

// Generate random waypoints around a center
function generatePath(center, numPoints = 8) {
  const points = [center];
  for (let i = 0; i < numPoints; i++) {
    points.push({
      lat: center.lat + (Math.random() - 0.5) * 0.02,
      lng: center.lng + (Math.random() - 0.5) * 0.02,
    });
  }
  points.push(center); // Return to start
  return points;
}

export default function useRealTimeTracking(initialPosition = { lat: 12.9716, lng: 77.5946 }) {
  const [position, setPosition] = useState(initialPosition);
  const [isTracking, setIsTracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathRef = useRef(generatePath(initialPosition));
  const segmentRef = useRef(0);
  const tRef = useRef(0);
  const intervalRef = useRef(null);

  const startTracking = useCallback(() => {
    setIsTracking(true);
    pathRef.current = generatePath(initialPosition);
    segmentRef.current = 0;
    tRef.current = 0;
  }, [initialPosition]);

  const stopTracking = useCallback(() => {
    setIsTracking(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (!isTracking) return;

    intervalRef.current = setInterval(() => {
      tRef.current += 0.05;

      if (tRef.current >= 1) {
        tRef.current = 0;
        segmentRef.current += 1;
        if (segmentRef.current >= pathRef.current.length - 1) {
          segmentRef.current = 0;
        }
      }

      const path = pathRef.current;
      const seg = segmentRef.current;
      const newPos = interpolate(path[seg], path[seg + 1], tRef.current);
      setPosition(newPos);

      const totalSegments = path.length - 1;
      const overallProgress = ((seg + tRef.current) / totalSegments) * 100;
      setProgress(Math.min(overallProgress, 100));
    }, 200);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isTracking]);

  return { position, isTracking, progress, startTracking, stopTracking };
}
