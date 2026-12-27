import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';

const INDIA_VIEW = {
  center: { lat: 22.9734, lng: 78.6569 },
  zoom: 4,
};

const RESTAURANT_QUERY = 'RPS More, Bailey Road, Patna, Bihar, India';
const MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=RPS+More+Bailey+Road+Patna+Bihar+India';

function triggerQuotaWarning() {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
}

function isQuotaError(err) {
  const msg = String(err?.message || err || '');
  return (
    err?.status === 429 ||
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('OverQuotaMapError')
  );
}

function MapController({ targetView, place, onSelectView }) {
  const map = useMap();
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    if (!map) return;
    if (targetView === 'india') {
      map.panTo(INDIA_VIEW.center);
      map.setZoom(INDIA_VIEW.zoom);
    } else if (place?.location) {
      map.panTo(place.location);
      map.setZoom(15);
    }
  }, [map, targetView, place?.location?.lat, place?.location?.lng]);

  if (!place?.location) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title="Batido's — Near RPS More, Patna"
        onClick={() => {
          setInfoOpen(true);
          onSelectView('patna');
        }}
      >
        <Pin
          background="#a83300"
          borderColor="#ffffff"
          glyphColor="#ffffff"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={230}>
          <div className="p-1 space-y-1 text-on-surface font-sans">
            <p className="text-sm font-bold text-primary leading-tight">
              Batido&apos;s
            </p>
            <p className="text-xs text-on-surface-variant leading-snug">
              Near {place.displayName || 'RPS More'}, {place.formattedAddress || 'Patna, Bihar, India'}
            </p>
            <a
              href={MAPS_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline pt-0.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function PlacesResolver({ onResolved, onError }) {
  const placesLib = useMapsLibrary('places');
  const inFlightRef = useRef({ key: '', promise: null });
  const lastFetchedKeyRef = useRef('');
  const onResolvedRef = useRef(onResolved);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onResolvedRef.current = onResolved;
    onErrorRef.current = onError;
  }, [onResolved, onError]);

  useEffect(() => {
    if (!placesLib?.Place) return;
    if (lastFetchedKeyRef.current === RESTAURANT_QUERY) return;

    let cancelled = false;

    const runSearch = async () => {
      try {
        let promise = inFlightRef.current.promise;
        if (!promise || inFlightRef.current.key !== RESTAURANT_QUERY) {
          promise = placesLib.Place.searchByText({
            textQuery: RESTAURANT_QUERY,
            fields: ['displayName', 'formattedAddress', 'location'],
            region: 'IN',
            language: 'en',
            maxResultCount: 1,
          });
          inFlightRef.current = { key: RESTAURANT_QUERY, promise };
        }

        const response = await promise;
        if (cancelled) return;

        lastFetchedKeyRef.current = RESTAURANT_QUERY;
        const found = response?.places?.[0];
        if (!found?.location) {
          onErrorRef.current?.('Unable to locate RPS More, Patna right now.');
          return;
        }

        const lat =
          typeof found.location.lat === 'function'
            ? found.location.lat()
            : found.location.lat;
        const lng =
          typeof found.location.lng === 'function'
            ? found.location.lng()
            : found.location.lng;

        onResolvedRef.current?.({
          displayName: found.displayName || 'RPS More',
          formattedAddress: found.formattedAddress || 'Patna, Bihar, India',
          location: { lat, lng },
        });
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = RESTAURANT_QUERY;
        if (isQuotaError(err)) {
          triggerQuotaWarning();
        }
        onErrorRef.current?.('Map location lookup failed. Open directions in Google Maps.');
      }
    };

    runSearch();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  return null;
}

export function RestaurantMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const apiStatus = useApiLoadingStatus();
  const [place, setPlace] = useState(null);
  const [mapView, setMapView] = useState('patna');
  const [lookupError, setLookupError] = useState(null);

  if (
    !apiKey ||
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-72 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col items-center justify-center p-6 text-center space-y-3">
        <MapPin className="w-8 h-8 text-primary" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-on-surface">
            Near RPS More, Bailey Road, Patna
          </p>
          <p className="text-xs text-on-surface-variant">
            Bihar, India · Interactive map unavailable right now
          </p>
        </div>
        <a
          href={MAPS_SEARCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors"
        >
          <span>Open Patna Location in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* View Switcher */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container-low border border-surface-container">
          <button
            type="button"
            onClick={() => setMapView('patna')}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
              mapView === 'patna'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            RPS More, Patna
          </button>
          <button
            type="button"
            onClick={() => setMapView('india')}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
              mapView === 'india'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            India Overview
          </button>
        </div>

        <a
          href={MAPS_SEARCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary-container transition-colors whitespace-nowrap"
        >
          <span>Directions</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Interactive Google Map */}
      <div className="w-full h-72 rounded-2xl overflow-hidden shadow-inner border border-surface-container bg-surface-container relative">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={INDIA_VIEW.center}
          defaultZoom={INDIA_VIEW.zoom}
          gestureHandling="greedy"
          streetViewControl={false}
          mapTypeControl={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <PlacesResolver onResolved={setPlace} onError={setLookupError} />
          <MapController
            targetView={mapView}
            place={place}
            onSelectView={setMapView}
          />
        </GoogleMap>
      </div>

      <p className="text-xs text-on-surface-variant">
        {lookupError
          ? lookupError
          : place?.formattedAddress
            ? `Pinned near ${place.displayName} · ${place.formattedAddress}`
            : 'Locating RPS More, Patna, Bihar on the map of India...'}
      </p>
    </div>
  );
}
